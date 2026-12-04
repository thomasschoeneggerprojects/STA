// FitTA product page: keeps the hero workout card (reps, set, time, progress) in step with the animated athlete.
// The counters are derived from the SVG animation clock, so they never drift from the squat animation.
document.addEventListener('DOMContentLoaded', () => {
  const svg = document.getElementById('fitta-athlete');
  if (!svg || typeof svg.getCurrentTime !== 'function') return;

  const REP_SECONDS = 2.8;
  const REPS_PER_SET = 12;
  const SETS = 3;

  const repsEl = document.querySelector('[data-fit-reps]');
  const setEl = document.querySelector('[data-fit-set]');
  const timeEl = document.querySelector('[data-fit-time]');
  const progressEl = document.querySelector('[data-fit-progress]');

  const render = () => {
    const seconds = svg.getCurrentTime();
    const completedReps = Math.floor(seconds / REP_SECONDS) % (REPS_PER_SET * SETS);
    const set = Math.floor(completedReps / REPS_PER_SET) + 1;
    const rep = (completedReps % REPS_PER_SET) + 1;
    const total = Math.floor(seconds % (REP_SECONDS * REPS_PER_SET * SETS));

    if (repsEl) repsEl.textContent = String(rep);
    if (setEl) setEl.textContent = String(set);
    if (timeEl) timeEl.textContent = `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
    if (progressEl) progressEl.style.width = `${(rep / REPS_PER_SET) * 100}%`;
  };

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer = null;
  let visible = true;

  const update = () => {
    const shouldRun = visible && !reducedMotion.matches && !document.hidden;
    if (shouldRun) {
      svg.unpauseAnimations();
      timer ??= window.setInterval(render, 200);
    } else {
      svg.pauseAnimations();
      window.clearInterval(timer);
      timer = null;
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
