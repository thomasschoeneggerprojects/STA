// FitTA product page: draws the hero athlete with the same body shapes as the app (flat vector skin on a
// skeleton, side view) and keeps the workout card (reps, set, time, progress) in step with the squat.
// The SVG document clock drives both, so the counters never drift from the animation.
(() => {
  'use strict';

  const REP_SECONDS = 2.8;
  const REPS_PER_SET = 12;
  const SETS = 3;
  const DEG = Math.PI / 180;
  const KAPPA = 0.5522847498;

  // Palette of the app skin (fitta-athlete.skin.json).
  const PAL = {
    body: '#2196F3', bodyShade: '#1976D2', highlight: '#42A5F5', overlap: '#1565C0',
    musclePrimary: '#FF9845', muscleSecondary: '#E67E22', shoe: '#B8DCFA',
  };

  // Skeleton (side view, cm): parent and rest offset [forward, up].
  const BONES = {
    Pelvis: [null, 0, 0], SpineLower: ['Pelvis', 0, 9], SpineUpper: ['SpineLower', 0, 20], Neck: ['SpineUpper', 0, 24], Head: ['Neck', 0, 11],
    Shoulder: ['SpineUpper', 0, 19], Elbow: ['Shoulder', 0, -29], Wrist: ['Elbow', 0, -25],
    Hip: ['Pelvis', 0, -5], Knee: ['Hip', 0, -45], Ankle: ['Knee', 0, -42], Foot: ['Ankle', 14, -7],
  };
  const ORDER = Object.keys(BONES);
  const CHILD = { Pelvis: 'SpineLower', SpineLower: 'SpineUpper', SpineUpper: 'Neck', Neck: 'Head', Shoulder: 'Elbow', Elbow: 'Wrist', Hip: 'Knee', Knee: 'Ankle', Ankle: 'Foot' };
  const restDir = j => Math.atan2(BONES[j][2], BONES[j][1]);

  // Squat key poses (app motion 'squat'): local screen rotations in degrees, counter-clockwise, figure faces right.
  const STAND = { Pelvis: 0, SpineLower: 0, SpineUpper: 0, Neck: 0, Head: 0, Shoulder: 0, Elbow: 5, Wrist: 0, Hip: 0, Knee: 0 };
  const BOTTOM = { Pelvis: -32, SpineLower: -4, SpineUpper: -4, Neck: 22, Head: 0, Shoulder: 118, Elbow: 8, Wrist: 0, Hip: 117, Knee: -115 };

  // Side view parts of the app skin. Profiles: [t, ccwHalfWidth, cwHalfWidth]; shapes: points in the joint frame.
  const ARM = [[0, 6.0, 6.0], [0.15, 5.9, 5.9], [0.35, 5.0, 5.3], [0.55, 4.9, 4.8], [0.8, 4.0, 3.9], [1, 3.6, 3.6]];
  const FOREARM = [[0, 3.6, 3.6], [0.18, 4.2, 4.0], [0.45, 3.6, 3.4], [0.8, 2.7, 2.6], [1, 2.4, 2.4]];
  const HAND = [[-1.0, 2.2], [1.5, 3.0], [3.6, 3.4], [5.4, 4.2], [6.6, 3.8], [6.4, 2.8], [8.6, 2.6], [10.6, 1.8], [11.2, 0.4], [10.6, -1.0], [8.4, -2.0], [4.6, -2.4], [1.0, -2.3], [-1.0, -1.6]];
  const THIGH = [[0, 8.6, 8.6], [0.15, 9.2, 9.0], [0.4, 8.6, 8.0], [0.7, 7.2, 6.6], [0.9, 6.0, 5.6], [1, 5.4, 5.4]];
  const SHANK = [[0, 5.4, 5.4], [0.12, 4.8, 5.8], [0.3, 4.4, 6.8], [0.5, 4.0, 5.8], [0.75, 3.2, 3.9], [0.92, 3.0, 3.1], [1, 3.0, 3.0]];
  const SHOE = [[-4.6, 2.2], [-6.0, -0.8], [-6.4, -4.4], [-5.6, -6.8], [-2.0, -7.4], [4.0, -7.4], [10.0, -7.3], [14.6, -6.6], [16.4, -5.0], [15.4, -3.0], [12.0, -1.8], [7.0, -0.2], [3.0, 2.2], [-1.2, 3.4]];
  const SOLE = [[-6.2, -5.4], [-5.6, -7.4], [-3.0, -8.4], [2.0, -8.6], [10.0, -8.4], [14.6, -7.7], [16.9, -5.8], [16.4, -5.1], [14.6, -6.5], [10.0, -7.1], [2.0, -7.3], [-3.2, -7.1], [-5.2, -6.2]];
  const HEAD = [[11.6, 0.0], [11.0, -3.6], [9.2, -6.6], [6.6, -8.6], [4.2, -9.5], [2.6, -9.4], [1.2, -10.0], [0.0, -11.2], [-0.9, -10.3], [-1.8, -9.9], [-3.2, -10.1], [-5.0, -9.6], [-6.6, -8.3], [-7.4, -6.4], [-6.6, -3.2], [-5.4, -0.4], [-4.8, 3.0], [-3.4, 6.6], [-0.2, 9.0], [3.8, 9.6], [7.8, 8.0], [10.4, 4.8]];
  const SHOE_ANGLE = 26.565;

  const limb = (from, to, profile) => ({ type: 'limb', from, to, profile });
  const shape = (joint, points, extra) => Object.assign({ type: 'shape', joint, points, frameAngle: 0 }, extra);

  // Layers back to front: far leg, far arm (overlap tone), body (body tone), near arm (highlight tone).
  const LAYERS = [
    { tone: 'overlap', parts: {
      LeftThigh: limb('Hip', 'Knee', THIGH), LeftShank: limb('Knee', 'Ankle', SHANK),
      LeftShoe: shape('Ankle', SHOE, { frameAngle: SHOE_ANGLE }), LeftSole: shape('Ankle', SOLE, { frameAngle: SHOE_ANGLE, fill: 'shoe', opacity: 0.55 }) } },
    { tone: 'overlap', parts: {
      LeftUpperArm: limb('Shoulder', 'Elbow', ARM), LeftForearm: limb('Elbow', 'Wrist', FOREARM), LeftHand: shape('Wrist', HAND) } },
    { tone: 'body', parts: {
      RightThigh: limb('Hip', 'Knee', THIGH), RightShank: limb('Knee', 'Ankle', SHANK),
      Torso: { type: 'chain', joints: ['Pelvis', 'SpineLower', 'SpineUpper', 'Neck'],
        profile: [[-0.9, 7.2, 7.2], [-0.62, 9.8, 9.0], [-0.25, 11.2, 9.6], [0.15, 11.0, 10.2], [0.6, 9.6, 10.4], [1.1, 9.0, 10.0], [1.55, 9.6, 10.8], [1.95, 10.8, 12.6], [2.3, 11.6, 13.8], [2.6, 11.4, 12.6], [2.82, 10.0, 9.8], [2.97, 7.8, 7.2], [3.1, 5.6, 5.6]] },
      Neck: limb('Neck', 'Head', [[0, 6.2, 6.2], [0.35, 5.3, 5.0], [0.75, 4.9, 4.8], [1, 4.6, 4.6]]),
      Head: shape('Head', HEAD),
      RightShoe: shape('Ankle', SHOE, { frameAngle: SHOE_ANGLE, fill: 'highlight' }), RightSole: shape('Ankle', SOLE, { frameAngle: SHOE_ANGLE, fill: 'shoe' }) } },
    { tone: 'highlight', parts: {
      RightUpperArm: limb('Shoulder', 'Elbow', ARM), RightForearm: limb('Elbow', 'Wrist', FOREARM), RightHand: shape('Wrist', HAND) } },
  ];

  // Flat anatomical surfaces and the squat's muscle focus (app muscle map, side view).
  const SURFACES = [
    { part: 'Torso', range: [0.25, 2.78], band: [0.12, 0.98], hug: 'hi', fill: 'bodyShade' },
    { part: 'Torso', range: [-0.7, 0.3], band: [0.2, 0.97], hug: 'hi', fill: 'highlight' },
    { part: 'RightThigh', range: [0.1, 0.93], band: [-0.98, -0.28], hug: 'lo', fill: 'bodyShade' },
    { part: 'RightShank', range: [0.06, 0.72], band: [-0.98, -0.18], hug: 'lo', fill: 'bodyShade' },
    { part: 'RightUpperArm', range: [0.3, 0.95], band: [-0.98, -0.2], hug: 'lo', fill: 'body' },
    { part: 'RightForearm', range: [0.1, 0.9], band: [-0.98, -0.3], hug: 'lo', fill: 'body' },
  ];
  // Squat: primary quadriceps + glutes; secondary hamstrings, adductors, lower back. Secondary first, so primary wins.
  const MUSCLES = [
    { part: 'Torso', range: [0.45, 1.62], band: [0.42, 0.97], hug: 'hi', fill: 'muscleSecondary' },
    { part: 'LeftThigh', range: [0.08, 0.72], band: [-0.55, 0.55], fill: 'muscleSecondary' },
    { part: 'LeftThigh', range: [0.15, 0.88], band: [-0.97, -0.08], hug: 'lo', fill: 'muscleSecondary' },
    { part: 'RightThigh', range: [0.15, 0.88], band: [-0.97, -0.08], hug: 'lo', fill: 'muscleSecondary' },
    { part: 'Torso', range: [-0.88, 0.38], band: [0.28, 0.98], hug: 'hi', fill: 'musclePrimary' },
    { part: 'LeftThigh', range: [0.12, 0.9], band: [0.04, 0.97], hug: 'hi', fill: 'musclePrimary' },
    { part: 'RightThigh', range: [0.12, 0.9], band: [0.04, 0.97], hug: 'hi', fill: 'musclePrimary' },
  ];

  // ---------------------------------------------------------------- pose

  const ease = x => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));

  /** Squat depth 0..1 at time t (s): down 40 %, hold 10 %, up 40 %, stand 10 %. */
  function depthAt(t) {
    const p = (((t % REP_SECONDS) + REP_SECONDS) % REP_SECONDS) / REP_SECONDS;
    if (p < 0.4) return ease(p / 0.4);
    if (p < 0.5) return 1;
    if (p < 0.9) return 1 - ease((p - 0.5) / 0.4);
    return 0;
  }

  /** Joint positions (cm, y up) and global angles; feet stay flat with the ankle fixed above the floor. */
  function pose(k) {
    const x = {}, y = {}, g = {};
    for (const j of ORDER) {
      const [parent, ox, oy] = BONES[j];
      let local = j in STAND ? (STAND[j] + (BOTTOM[j] - STAND[j]) * k) * DEG : 0;
      if (j === 'Ankle') local = -g.Knee;
      if (parent === null) { x[j] = 0; y[j] = 0; g[j] = local; continue; }
      const c = Math.cos(g[parent]), s = Math.sin(g[parent]);
      x[j] = x[parent] + ox * c - oy * s;
      y[j] = y[parent] + ox * s + oy * c;
      g[j] = g[parent] + local;
    }
    const dx = -x.Ankle, dy = 8.5 - y.Ankle;
    for (const j of ORDER) { x[j] += dx; y[j] += dy; }
    return { x, y, g };
  }

  // ---------------------------------------------------------------- geometry (as in the app renderer)

  const f1 = v => (Math.round(v * 10) / 10).toString();

  function prepare(part) {
    if (part.profile) {
      part.t = part.profile.map(e => e[0]); part.a = part.profile.map(e => e[1]); part.b = part.profile.map(e => e[2]);
    }
    return part;
  }

  /** Point on a chain's axis at t (bones) with the blended counter-clockwise normal: [cx, cy, nx, ny]. */
  function chainPoint(part, t) {
    const bones = part.joints.length - 1;
    const k = Math.min(Math.max(Math.floor(t), 0), bones - 1);
    const frac = t - k;
    const cx = part.jx[k] + part.ux[k] * frac * part.len[k], cy = part.jy[k] + part.uy[k] * frac * part.len[k];
    let ux = part.ux[k], uy = part.uy[k];
    if (frac < 0.5 && frac >= 0 && k > 0) {
      const w = 0.5 - frac; ux = ux * (1 - w) + part.ux[k - 1] * w; uy = uy * (1 - w) + part.uy[k - 1] * w;
    } else if (frac > 0.5 && frac <= 1 && k < bones - 1) {
      const w = frac - 0.5; ux = ux * (1 - w) + part.ux[k + 1] * w; uy = uy * (1 - w) + part.uy[k + 1] * w;
    }
    const l = Math.hypot(ux, uy) || 1;
    return [cx, cy, -uy / l, ux / l];
  }

  /** Centre, counter-clockwise normal and both half widths of a limb or chain part at profile position t. */
  function axisAt(part, t) {
    const out = part.type === 'limb'
      ? [part.ax + part.ux * t * part.length, part.ay + part.uy * t * part.length, -part.uy, part.ux]
      : chainPoint(part, t);
    const ts = part.t, n = ts.length;
    if (t <= ts[0]) return out.concat(part.a[0], part.b[0]);
    if (t >= ts[n - 1]) return out.concat(part.a[n - 1], part.b[n - 1]);
    let i = 1;
    while (i < n - 1 && ts[i] < t) i++;
    const q = (t - ts[i - 1]) / (ts[i] - ts[i - 1]);
    return out.concat(part.a[i - 1] + (part.a[i] - part.a[i - 1]) * q, part.b[i - 1] + (part.b[i] - part.b[i - 1]) * q);
  }

  function layoutLimb(part, P) {
    const ax = P.x[part.from], ay = P.y[part.from];
    let ux = P.x[part.to] - ax, uy = P.y[part.to] - ay;
    const len = Math.hypot(ux, uy) || 1e-6;
    ux /= len; uy /= len;
    Object.assign(part, { ax, ay, ux, uy, length: len });
    const n = part.t.length;
    part.lx = []; part.ly = []; part.rx = []; part.ry = [];
    for (let i = 0; i < n; i++) {
      const cx = ax + ux * part.t[i] * len, cy = ay + uy * part.t[i] * len;
      part.lx[i] = cx - uy * part.a[i]; part.ly[i] = cy + ux * part.a[i];
      part.rx[i] = cx + uy * part.b[i]; part.ry[i] = cy - ux * part.b[i];
    }
    part.e0 = [ax + ux * part.t[0] * len, ay + uy * part.t[0] * len];
    part.e1 = [ax + ux * part.t[n - 1] * len, ay + uy * part.t[n - 1] * len];
    part.u0 = part.u1 = [ux, uy];
  }

  function layoutChain(part, P) {
    const js = part.joints, bones = js.length - 1;
    part.jx = js.map(j => P.x[j]); part.jy = js.map(j => P.y[j]);
    part.ux = []; part.uy = []; part.len = [];
    for (let k = 0; k < bones; k++) {
      const ux = part.jx[k + 1] - part.jx[k], uy = part.jy[k + 1] - part.jy[k];
      const len = Math.hypot(ux, uy) || 1e-6;
      part.ux[k] = ux / len; part.uy[k] = uy / len; part.len[k] = len;
    }
    const n = part.t.length;
    part.lx = []; part.ly = []; part.rx = []; part.ry = [];
    for (let i = 0; i < n; i++) {
      const [cx, cy, nx, ny] = chainPoint(part, part.t[i]);
      part.lx[i] = cx + nx * part.a[i]; part.ly[i] = cy + ny * part.a[i];
      part.rx[i] = cx - nx * part.b[i]; part.ry[i] = cy - ny * part.b[i];
    }
    const k1 = bones - 1, t0 = part.t[0], t1 = part.t[n - 1] - k1;
    part.e0 = [part.jx[0] + part.ux[0] * t0 * part.len[0], part.jy[0] + part.uy[0] * t0 * part.len[0]];
    part.e1 = [part.jx[k1] + part.ux[k1] * t1 * part.len[k1], part.jy[k1] + part.uy[k1] * t1 * part.len[k1]];
    part.u0 = [part.ux[0], part.uy[0]]; part.u1 = [part.ux[k1], part.uy[k1]];
  }

  /** Catmull-Rom through points (world coords) -> cubic Bézier segments in SVG coords (y flipped). */
  function openSpline(xs, ys, t0, t1) {
    const n = xs.length;
    let d = '';
    for (let i = 0; i < n - 1; i++) {
      const x0 = xs[i], y0 = ys[i], x1 = xs[i + 1], y1 = ys[i + 1];
      const seg = Math.hypot(x1 - x0, y1 - y0);
      const [mx0, my0] = i > 0 ? [(x1 - xs[i - 1]) / 2, (y1 - ys[i - 1]) / 2] : [t0[0] * seg, t0[1] * seg];
      const [mx1, my1] = i < n - 2 ? [(xs[i + 2] - x0) / 2, (ys[i + 2] - y0) / 2] : [t1[0] * seg, t1[1] * seg];
      d += `C${f1(x0 + mx0 / 3)} ${f1(-(y0 + my0 / 3))} ${f1(x1 - mx1 / 3)} ${f1(-(y1 - my1 / 3))} ${f1(x1)} ${f1(-y1)}`;
    }
    return d;
  }

  function closedSpline(xs, ys) {
    const n = xs.length;
    let d = `M${f1(xs[0])} ${f1(-ys[0])}`;
    for (let i = 0; i < n; i++) {
      const i0 = (i - 1 + n) % n, i2 = (i + 1) % n, i3 = (i + 2) % n;
      d += `C${f1(xs[i] + (xs[i2] - xs[i0]) / 6)} ${f1(-(ys[i] + (ys[i2] - ys[i0]) / 6))} ` +
        `${f1(xs[i2] - (xs[i3] - xs[i]) / 6)} ${f1(-(ys[i2] - (ys[i3] - ys[i]) / 6))} ${f1(xs[i2])} ${f1(-ys[i2])}`;
    }
    return d + 'Z';
  }

  function arcCap(ax, ay, tx, ty, bx, by, ux, uy, nx, ny, r) {
    const k = KAPPA * r;
    return `C${f1(ax + ux * k)} ${f1(-(ay + uy * k))} ${f1(tx + nx * k)} ${f1(-(ty + ny * k))} ${f1(tx)} ${f1(-ty)}` +
      `C${f1(tx - nx * k)} ${f1(-(ty - ny * k))} ${f1(bx + ux * k)} ${f1(-(by + uy * k))} ${f1(bx)} ${f1(-by)}`;
  }

  /** Closed capsule: left contour, round end cap, right contour reversed, round start cap. */
  function capsulePath(part) {
    const n = part.t.length, [u0x, u0y] = part.u0, [u1x, u1y] = part.u1, [e0x, e0y] = part.e0, [e1x, e1y] = part.e1;
    const r0 = part.a[0], r1 = part.a[n - 1];
    let d = `M${f1(part.lx[0])} ${f1(-part.ly[0])}`;
    d += openSpline(part.lx, part.ly, part.u0, part.u1);
    d += arcCap(part.lx[n - 1], part.ly[n - 1], e1x + u1x * r1, e1y + u1y * r1, part.rx[n - 1], part.ry[n - 1], u1x, u1y, -u1y, u1x, r1);
    d += openSpline(part.rx.slice().reverse(), part.ry.slice().reverse(), [-u1x, -u1y], [-u0x, -u0y]);
    d += arcCap(part.rx[0], part.ry[0], e0x - u0x * r0, e0y - u0y * r0, part.lx[0], part.ly[0], -u0x, -u0y, u0y, -u0x, r0);
    return d + 'Z';
  }

  /** Closed outline of a shape in the frame of its joint (segment direction rotated by frameAngle). */
  function shapePath(part, P) {
    const j = part.joint;
    const a = P.g[j] + restDir(CHILD[j] || j) + part.frameAngle * DEG;
    const c = Math.cos(a), s = Math.sin(a), ox = P.x[j], oy = P.y[j];
    return closedSpline(part.points.map(p => ox + p[0] * c - p[1] * s), part.points.map(p => oy + p[0] * s + p[1] * c));
  }

  /** Spindle overlay on a limb or chain part (anatomical surface or muscle). */
  function bandPath(part, def) {
    const n = 7, xs = [], ys = [];
    const [t0, t1] = def.range, [blo, bhi] = def.band;
    for (let i = 0; i < n; i++) {
      const sN = i / (n - 1), taper = Math.pow(Math.sin(Math.PI * sN), 0.6);
      let hi, lo;
      if (def.hug === 'hi') { hi = bhi; lo = bhi + (blo - bhi) * taper; }
      else if (def.hug === 'lo') { lo = blo; hi = blo + (bhi - blo) * taper; }
      else { const mid = (blo + bhi) / 2, half = (bhi - blo) / 2 * taper; lo = mid - half; hi = mid + half; }
      const [cx, cy, nx, ny, wa, wb] = axisAt(part, t0 + (t1 - t0) * sN);
      const oh = hi >= 0 ? hi * wa : hi * wb, ol = lo >= 0 ? lo * wa : lo * wb;
      xs[i] = cx + nx * oh; ys[i] = cy + ny * oh;
      if (i > 0 && i < n - 1) { xs[2 * n - 2 - i] = cx + nx * ol; ys[2 * n - 2 - i] = cy + ny * ol; }
    }
    return closedSpline(xs, ys);
  }

  // ---------------------------------------------------------------- scene

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function buildFigure(host) {
    while (host.firstChild) host.removeChild(host.firstChild);
    const nodes = [];
    const parts = {};
    for (const layer of LAYERS) {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('fill', PAL[layer.tone]);
      host.appendChild(g);
      for (const [name, def] of Object.entries(layer.parts)) {
        const part = prepare(Object.assign({ name, far: layer.tone === 'overlap' }, def));
        const node = document.createElementNS(SVG_NS, 'path');
        if (def.fill) node.setAttribute('fill', PAL[def.fill]);
        if (def.opacity) node.setAttribute('opacity', String(def.opacity));
        g.appendChild(node);
        part.last = node;
        parts[name] = part;
        nodes.push({ part, node, kind: 'part' });
      }
    }
    // Overlays sit right after their part, so they share its layer and occlusion.
    const addBand = (def, cls) => {
      const part = parts[def.part];
      const node = document.createElementNS(SVG_NS, 'path');
      node.setAttribute('fill', PAL[def.fill]);
      if (cls) node.setAttribute('class', cls);
      if (part.far && cls) node.setAttribute('opacity', '0.78');
      part.last.parentNode.insertBefore(node, part.last.nextSibling);
      part.last = node;
      nodes.push({ part, node, def, kind: 'band' });
    };
    SURFACES.forEach(def => addBand(def));
    MUSCLES.forEach(def => addBand(def, 'fitta-muscle'));
    return { parts: Object.values(parts), nodes };
  }

  function drawFigure(scene, k) {
    const P = pose(k);
    for (const part of scene.parts) {
      if (part.type === 'limb') layoutLimb(part, P);
      else if (part.type === 'chain') layoutChain(part, P);
    }
    for (const { part, node, def, kind } of scene.nodes) {
      node.setAttribute('d', kind === 'band' ? bandPath(part, def) : part.type === 'shape' ? shapePath(part, P) : capsulePath(part));
    }
  }

  // ---------------------------------------------------------------- page

  document.addEventListener('DOMContentLoaded', () => {
    const svg = document.getElementById('fitta-athlete');
    const host = svg && svg.querySelector('[data-fit-figure]');
    if (!svg || !host || typeof svg.getCurrentTime !== 'function') return;

    const scene = buildFigure(host);

    const repsEl = document.querySelector('[data-fit-reps]');
    const setEl = document.querySelector('[data-fit-set]');
    const timeEl = document.querySelector('[data-fit-time]');
    const progressEl = document.querySelector('[data-fit-progress]');

    const renderCounters = seconds => {
      const completedReps = Math.floor(seconds / REP_SECONDS) % (REPS_PER_SET * SETS);
      const set = Math.floor(completedReps / REPS_PER_SET) + 1;
      const rep = (completedReps % REPS_PER_SET) + 1;
      const total = Math.floor(seconds % (REP_SECONDS * REPS_PER_SET * SETS));

      if (repsEl) repsEl.textContent = String(rep);
      if (setEl) setEl.textContent = String(set);
      if (timeEl) timeEl.textContent = `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
      if (progressEl) progressEl.style.width = `${(rep / REPS_PER_SET) * 100}%`;
    };

    const render = () => {
      const seconds = svg.getCurrentTime();
      const k = depthAt(seconds);
      drawFigure(scene, k);
      host.style.setProperty('--fitta-muscle-opacity', String(0.75 + 0.25 * k)); // muscle focus glows with depth
      renderCounters(seconds);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = true;

    const loop = () => { render(); frame = window.requestAnimationFrame(loop); };

    const update = () => {
      const shouldRun = visible && !reducedMotion.matches && !document.hidden;
      if (shouldRun) {
        svg.unpauseAnimations();
        if (!frame) frame = window.requestAnimationFrame(loop);
      } else {
        svg.pauseAnimations();
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      render();
    };

    if (reducedMotion.matches) svg.setCurrentTime(REP_SECONDS * .45); // show the deep squat as a still pose
    reducedMotion.addEventListener?.('change', update);
    document.addEventListener('visibilitychange', update);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        visible = entries.some(entry => entry.isIntersecting);
        update();
      }).observe(svg);
    }

    update();
  });
})();
