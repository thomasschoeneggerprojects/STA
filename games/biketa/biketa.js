// Standalone BikeTA pages (legal pages and the Spanish page): menu toggle and footer year.
// The language of these pages is fixed by their folder (en/, de/, es/), so the site-wide language switch is not used.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    const expanded = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  document.querySelectorAll('[data-year]').forEach(element => {
    element.textContent = String(new Date().getFullYear());
  });
});
