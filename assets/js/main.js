// Static GitHub Pages website. Configure a company email to activate the email link.
const STA_CONFIG = { contactEmail: "" };

document.addEventListener('DOMContentLoaded', () => {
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
