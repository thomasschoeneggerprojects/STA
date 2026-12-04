// Static GitHub Pages website. Configure a company email to activate the email link.
const STA_CONFIG = {
  contactEmail: "",
  downloads: {
    dartta: {
      googlePlay: "",
      windows: "",
      appStore: ""
    },
    biketa: {
      googlePlay: "",
      windows: "",
      appStore: ""
    },
    fitta: {
      googlePlay: "",
      windows: "",
      appStore: ""
    }
  }
};

const STA_I18N = {
  "STA Startseite": "STA home page",
  "Menü öffnen": "Open menu",
  "Hauptnavigation": "Main navigation",
  "Über uns": "About us",
  "Kontakt": "Contact",
  "Unterstützen": "Support",
  "STA unterstützen": "Support STA",
  "Datenschutz": "Privacy",
  "Datenschutzerklärung von STA Software gemäß DSGVO und TKG 2021.": "STA Software privacy policy under the GDPR and Austrian TKG 2021.",
  "Datenschutz | STA Software": "Privacy | STA Software",
  "Unterstütze die unabhängige Entwicklung von STA Software – von Serverkosten bis zu neuen Plattformen.": "Support the independent development of STA Software—from server costs to new platforms.",
  "STA unterstützen | STA Software": "Support STA | STA Software",
  "Wir entwickeln Software, die mehr kann als funktionieren. Durchdachte Technologie, starkes Design und digitale Erlebnisse mit Energie.": "We develop software that does more than simply work. Thoughtful technology, strong design and energetic digital experiences.",
  "Games entdecken": "Discover games",
  "Mehr über STA": "More about STA",
  "Jede Anwendung verfolgt eine Idee: präzise Technik, intuitive Bedienung und ein Spielerlebnis mit eigenem Charakter.": "Every application follows one idea: precise technology, intuitive interaction and a gaming experience with a character of its own.",
  "Training trifft Technologie. Eine digitale Plattform für motivierende Bike-Erlebnisse.": "Training meets technology. A digital platform for motivating cycling experiences.",
  "Darts neu gedacht: verschiedene Spielmodi, klare Statistiken und ein modernes Spielerlebnis.": "Darts reimagined: multiple game modes, clear statistics and a modern gaming experience.",
  "Dein digitaler Trainingsbegleiter mit Übungen und visuellen Bewegungsabläufen.": "Your digital training companion with exercises and visual movement sequences.",
  "Dynamisches 2.5D-Radfahren mit virtuellen Strecken und einem immersiven Fahrgefühl.": "Dynamic 2.5D cycling with virtual routes and an immersive riding experience.",
  "STA verbindet Software Engineering mit kreativer Produktentwicklung. Unser Fokus liegt auf Qualität, Performance und Interfaces, die einfach Freude machen.": "STA combines software engineering with creative product development. We focus on quality, performance and interfaces that are simply enjoyable to use.",
  "Technologie mit": "Technology with",
  "Anspruch.": "ambition.",
  "STA entwickelt moderne Softwareprodukte mit dem Fokus auf Qualität, Performance und einer klaren User Experience.": "STA develops modern software products focused on quality, performance and a clear user experience.",
  "Software, die begeistert.": "Software that inspires.",
  "Wir glauben an Anwendungen, die technisch sauber umgesetzt und gleichzeitig intuitiv bedienbar sind. Bei STA treffen Software Engineering, Design und Produktdenken aufeinander.": "We believe in applications that are technically sound and intuitive to use. At STA, software engineering, design and product thinking come together.",
  "Unser Portfolio umfasst Business-Software und Games. Auf dieser Website stellen wir vorerst unsere Games und interaktiven Anwendungen in den Mittelpunkt. Informationen zum Business-Bereich folgen.": "Our portfolio includes business software and games. For now, this website focuses on our games and interactive applications. Information about our business solutions will follow.",
  "Fragen zu unseren Anwendungen, Ideen oder Interesse an einer Zusammenarbeit? Wir freuen uns über deine Nachricht.": "Questions about our applications, ideas or interested in working together? We look forward to hearing from you.",
  "Kontakt aufnehmen.": "Get in touch.",
  "Die Kontakt-E-Mail wird hier angezeigt, sobald sie in": "Configure the contact email in",
  "hinterlegt ist.": "to display it here.",
  "Hinweis: Für GitHub Pages wird bewusst kein serverseitiges Kontaktformular verwendet.": "Note: This GitHub Pages site intentionally does not use a server-side contact form.",
  "Unsere Anwendungen.": "Our applications.",
  "Entdecke unsere aktuellen Games und digitalen Erlebnisse.": "Discover our current games and digital experiences.",
  "Zu den Games →": "View games →",
  "← Alle Games": "← All games",
  "Entdecke die Idee hinter BikeTA. Diese eigenständige Produktseite ist als Einstiegspunkt für weitere Inhalte, Screenshots und Funktionen vorgesehen.": "Discover the idea behind BikeTA. This dedicated product page is designed as a starting point for more content, screenshots and features.",
  "Entdecke die Idee hinter BikXR. Diese eigenständige Produktseite ist als Einstiegspunkt für weitere Inhalte, Screenshots und Funktionen vorgesehen.": "Discover the idea behind BikXR. This dedicated product page is designed as a starting point for more content, screenshots and features.",
  "Entdecke die Idee hinter DartTA. Diese eigenständige Produktseite ist als Einstiegspunkt für weitere Inhalte, Screenshots und Funktionen vorgesehen.": "Discover the idea behind DartTA. This dedicated product page is designed as a starting point for more content, screenshots and features.",
  "Entdecke die Idee hinter FitTA. Diese eigenständige Produktseite ist als Einstiegspunkt für weitere Inhalte, Screenshots und Funktionen vorgesehen.": "Discover the idea behind FitTA. This dedicated product page is designed as a starting point for more content, screenshots and features.",
  "Digitale Fahrrad- und Trainingserlebnisse": "Digital cycling and training experiences",
  "Fokus auf Aktivität und Motivation": "Focus on activity and motivation",
  "Moderne, klare Bedienoberfläche": "Modern, clear user interface",
  "Virtuelle Strecken und Höhenprofile": "Virtual routes and elevation profiles",
  "Dynamische 2.5D-Perspektive": "Dynamic 2.5D perspective",
  "Sportliches, immersives Fahrgefühl": "Sporty, immersive riding experience",
  "Verschiedene Darts-Spielmodi": "Multiple darts game modes",
  "Spielergebnisse und Statistiken": "Scores and statistics",
  "Offline-orientiertes Spielerlebnis": "Offline-focused gaming experience",
  "Fitness- und Kraftübungen": "Fitness and strength exercises",
  "Visuelle Bewegungsabläufe": "Visual movement sequences",
  "Übersichtliches Trainingserlebnis": "Clear and focused training experience",
  "Produktinformationen und Verfügbarkeit können später ergänzt werden.": "Product information and availability can be added later.",
  "Hier kannst du später eine eigenständige Spiel-Website verlinken oder diese Unterseite um Screenshots, Downloads, Featurelisten und Dokumentation erweitern.": "You can later link a dedicated game website here or expand this page with screenshots, downloads, feature lists and documentation.",
  "Symbol für BikeTA": "BikeTA symbol",
  "Symbol für BikXR": "BikXR symbol",
  "Symbol für DartTA": "DartTA symbol",
  "Symbol für FitTA": "FitTA symbol",
  "STA entwickelt hochwertige Software-Anwendungen und Games.": "STA develops high-quality software applications and games.",
  "Über uns | STA Software": "About us | STA Software",
  "Kontakt | STA Software": "Contact | STA Software",
  "DartTA ist der schnelle Offline-Darts-Zähler für X01, Cricket, Shanghai, Training und mehr.": "DartTA is the fast offline darts scorer for X01, Cricket, Shanghai, training and more.",
  "DartTA – Darts Zähler & Bot | STA Software": "DartTA – Darts Scorer & Bot | STA Software",
  "Datenschutzerklärung für die DartTA App.": "Privacy policy for the DartTA app.",
  "DartTA – Datenschutzerklärung | STA Software": "DartTA – Privacy Policy | STA Software",
  "DartTA App-Icon": "DartTA app icon",
  "Produktmerkmale": "Product features",
  "DartTA Spielmodi": "DartTA game modes",
  "BikeTA ist die Indoor-Cycling-App für Smart-Trainer: Rennen, Training und Workouts auf virtuellen Strecken in 3D.": "BikeTA is the indoor cycling app for smart trainers: races, training and workouts on virtual 3D routes.",
  "BikeTA – Indoor Cycling | STA Software": "BikeTA – Indoor Cycling | STA Software",
  "BikeTA App-Icon": "BikeTA app icon",
  "Canyon-Strecke bei Sonnenuntergang": "Canyon route at sunset",
  "Trainingsstrecke": "Training route",
  "Neon-Stadt bei Nacht": "Neon city at night",
  "Strecke mit Statistik": "Route with statistics",
  "Strecken-Editor": "Route editor",
  "FitTA ist dein Trainingsbegleiter mit animierten Übungen, fertigen Trainingsplänen und Fortschritt – offline, ohne Konto und ohne Werbung.": "FitTA is your training companion with animated exercises, ready-made training plans and progress tracking – offline, without an account and without ads.",
  "FitTA – Animierte Übungen & Trainingspläne | STA Software": "FitTA – Animated Exercises & Training Plans | STA Software",
  "FitTA App-Icon": "FitTA app icon",
  "FitTA Übungskategorien": "FitTA exercise categories",
  "Animierte Figur zeigt eine Kniebeuge": "Animated figure demonstrating a squat"
};

const STA_I18N_REVERSE = Object.fromEntries(
  Object.entries(STA_I18N).map(([de, en]) => [en, de])
);

function getInitialLanguage() {
  const forcedLanguage = document.documentElement.dataset.forceLanguage;
  if (forcedLanguage === 'de' || forcedLanguage === 'en') return forcedLanguage;

  const savedLanguage = localStorage.getItem('sta-language');
  if (savedLanguage === 'de' || savedLanguage === 'en') return savedLanguage;

  const systemLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const preferredLanguage = systemLanguages.find(language => /^(de|en)(-|$)/i.test(language));
  return preferredLanguage?.toLowerCase().startsWith('de') ? 'de' : 'en';
}

function translateTextNodes(language) {
  const translations = language === 'en' ? STA_I18N : STA_I18N_REVERSE;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement?.closest('script, style')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT;
    }
  });

  let node;
  while ((node = walker.nextNode())) {
    const text = node.nodeValue;
    const trimmedText = text.trim();
    if (!translations[trimmedText]) continue;
    node.nodeValue = text.replace(trimmedText, translations[trimmedText]);
  }
}

function translateAttributes(language) {
  const translations = language === 'en' ? STA_I18N : STA_I18N_REVERSE;
  document.querySelectorAll('[aria-label], img[alt]').forEach(element => {
    for (const attribute of ['aria-label', 'alt']) {
      const value = element.getAttribute(attribute);
      if (value && translations[value]) element.setAttribute(attribute, translations[value]);
    }
  });

  const description = document.querySelector('meta[name="description"]');
  if (description && translations[description.content]) description.content = translations[description.content];
  if (translations[document.title]) document.title = translations[document.title];
}

function setLanguage(language, persist = false) {
  translateTextNodes(language);
  translateAttributes(language);
  document.documentElement.lang = language;
  if (persist) localStorage.setItem('sta-language', language);

  document.querySelectorAll('[data-lang]').forEach(element => {
    element.hidden = element.dataset.lang !== language;
  });
  document.querySelectorAll('[data-src-de][data-src-en]').forEach(image => {
    image.src = language === 'de' ? image.dataset.srcDe : image.dataset.srcEn;
    const alt = language === 'de' ? image.dataset.altDe : image.dataset.altEn;
    if (alt) image.alt = alt;
  });

  document.querySelectorAll('.language-option').forEach(button => {
    const isActive = button.dataset.language === language;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  const switcher = document.querySelector('.language-switch');
  switcher?.setAttribute('aria-label', language === 'de' ? 'Sprache wählen' : 'Choose language');
  window.dispatchEvent(new CustomEvent('sta:languagechange', { detail: { language } }));
}

function createLanguageSwitch() {
  if (document.documentElement.dataset.forceLanguage) return;

  const header = document.querySelector('.header-inner');
  const menuToggle = header?.querySelector('.menu-toggle');
  if (!header || !menuToggle) return;

  const style = document.createElement('style');
  style.textContent = `
    .language-switch {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-left: auto;
      color: #557189;
      font-size: 11px;
      font-weight: 850;
      letter-spacing: .08em;
    }
    .language-option {
      padding: 5px 2px;
      border: 0;
      background: transparent;
      color: #7e96ad;
      font-size: inherit;
      font-weight: inherit;
      letter-spacing: inherit;
      transition: color .2s;
    }
    .language-option:hover,
    .language-option.active {
      color: #51dcf8;
    }
    .language-option:focus-visible {
      outline: 2px solid #51dcf8;
      outline-offset: 3px;
      border-radius: 2px;
    }
    @media (max-width: 800px) {
      .language-switch { margin-left: auto; }
      .header-inner { gap: 14px; }
    }
  `;
  document.head.appendChild(style);

  const switcher = document.createElement('div');
  switcher.className = 'language-switch';
  switcher.setAttribute('role', 'group');
  switcher.innerHTML = `
    <button class="language-option" type="button" data-language="de" aria-pressed="false">DE</button>
    <span aria-hidden="true">/</span>
    <button class="language-option" type="button" data-language="en" aria-pressed="false">EN</button>
  `;
  switcher.querySelectorAll('.language-option').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language, true));
  });
  header.insertBefore(switcher, menuToggle);
}

function initializeSupportLinks() {
  const script = document.querySelector('script[src$="assets/js/main.js"]');
  if (!script) return;

  const supportUrl = new URL('../../support.html', script.src).href;
  const addSupportLink = (container, className = '') => {
    if (!container || [...container.querySelectorAll('a')].some(link => link.href === supportUrl)) return;

    const link = document.createElement('a');
    link.href = supportUrl;
    link.textContent = 'Unterstützen';
    if (className) link.className = className;

    const contactLink = [...container.querySelectorAll('a')].find(item => /contact\.html(?:$|#)/.test(item.href));
    container.insertBefore(link, contactLink ?? null);
  };

  addSupportLink(document.querySelector('.main-nav'), location.pathname.endsWith('/support.html') ? 'active' : '');
  addSupportLink(document.querySelector('.footer-links'));
}

function initializeLegalLinks() {
  const script = document.querySelector('script[src$="assets/js/main.js"]');
  const footerLinks = document.querySelector('.footer-links');
  if (!script || !footerLinks) return;

  const privacyUrl = new URL('../../privacy.html', script.src).href;
  if ([...footerLinks.querySelectorAll('a')].some(link => link.href === privacyUrl)) return;

  const link = document.createElement('a');
  link.href = privacyUrl;
  link.textContent = 'Datenschutz';
  const contactLink = [...footerLinks.querySelectorAll('a')].find(item => /contact\.html(?:$|#)/.test(item.href));
  footerLinks.insertBefore(link, contactLink ?? null);
}

const CONSENT_STORAGE_KEY = 'sta-consent';
const CONSENT_VERSION = 1;

function getSiteUrl(relativePath) {
  const script = document.querySelector('script[src$="assets/js/main.js"]');
  return script ? new URL(`../../${relativePath}`, script.src).href : relativePath;
}

function hasCurrentConsent() {
  try {
    const storedConsent = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY));
    return storedConsent?.version === CONSENT_VERSION && storedConsent?.choice === 'all';
  } catch {
    return false;
  }
}

function showConsentBanner() {
  if (document.getElementById('cookie-consent')) return;

  const language = document.documentElement.lang === 'en' ? 'en' : 'de';
  const banner = document.createElement('section');
  banner.id = 'cookie-consent';
  banner.className = 'cookie-consent';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-modal', 'false');
  banner.setAttribute('aria-labelledby', 'cookie-consent-title');
  banner.setAttribute('aria-describedby', 'cookie-consent-description');
  banner.innerHTML = `
    <div class="cookie-consent-head">
      <span class="cookie-consent-icon" aria-hidden="true">✓</span>
      <h2 id="cookie-consent-title"><span data-lang="de">Cookies & Datenschutz</span><span data-lang="en" hidden>Cookies & privacy</span></h2>
    </div>
    <p id="cookie-consent-description">
      <span data-lang="de">Wir speichern nur deine Sprachwahl und diese Einwilligung im Browser. Es gibt keine Analyse-, Marketing- oder Werbe-Cookies. „Alle akzeptieren“ aktiviert kein Tracking.</span>
      <span data-lang="en" hidden>We only store your language choice and this consent in your browser. There are no analytics, marketing or advertising cookies. “Accept all” does not activate tracking.</span>
    </p>
    <div class="cookie-consent-actions">
      <a class="cookie-consent-link" href="${getSiteUrl('privacy.html')}"><span data-lang="de">Datenschutz lesen</span><span data-lang="en" hidden>Read privacy policy</span></a>
      <button class="btn btn-primary" type="button" data-consent-accept><span data-lang="de">Alle akzeptieren</span><span data-lang="en" hidden>Accept all</span></button>
    </div>`;

  banner.querySelectorAll('[data-lang]').forEach(element => {
    element.hidden = element.dataset.lang !== language;
  });
  document.body.appendChild(banner);

  banner.querySelector('[data-consent-accept]').addEventListener('click', () => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({
        version: CONSENT_VERSION,
        choice: 'all',
        acceptedAt: new Date().toISOString()
      }));
    } catch {
      // The banner can still be dismissed when browser storage is unavailable.
    }
    banner.classList.add('is-leaving');
    window.setTimeout(() => banner.remove(), 220);
  });
}

function initializeConsentBanner() {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = getSiteUrl('assets/css/consent.css');
  document.head.appendChild(stylesheet);

  if (!hasCurrentConsent()) showConsentBanner();

  document.querySelectorAll('[data-cookie-settings]').forEach(button => {
    button.addEventListener('click', () => {
      try {
        localStorage.removeItem(CONSENT_STORAGE_KEY);
      } catch {
        // Continue by showing the banner when storage is unavailable.
      }
      showConsentBanner();
      document.querySelector('[data-consent-accept]')?.focus();
    });
  });
}

function initializeDownloadLinks() {
  document.querySelectorAll('[data-download-platform]').forEach(link => {
    const downloads = STA_CONFIG.downloads?.[link.dataset.downloadApp ?? 'dartta'] ?? {};
    const url = downloads[link.dataset.downloadPlatform];
    if (!url) {
      link.removeAttribute('href');
      link.setAttribute('aria-disabled', 'true');
      link.classList.add('is-disabled');
      return;
    }

    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-disabled', 'false');
    link.classList.remove('is-disabled');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  createLanguageSwitch();
  initializeSupportLinks();
  initializeLegalLinks();
  setLanguage(getInitialLanguage());
  initializeConsentBanner();
  initializeDownloadLinks();

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const expanded = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
  const contact = document.getElementById('contact-email');
  if (contact && STA_CONFIG.contactEmail) {
    const anchor = document.createElement('a');
    anchor.className = 'contact-link';
    anchor.href = `mailto:${STA_CONFIG.contactEmail}`;
    anchor.textContent = STA_CONFIG.contactEmail;
    contact.replaceChildren(anchor);
  }
});
