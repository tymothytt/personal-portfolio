// Add your own public contact information here before publishing.
const contact = { email: '', linkedin: '', github: '' };

const menu = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav-links');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

const theme = document.querySelector('#theme-toggle');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.textContent = dark ? 'Light mode' : 'Dark mode';
  theme.setAttribute('aria-pressed', String(dark));
}
try { setTheme(localStorage.getItem('portfolio-theme') === 'dark'); } catch { setTheme(false); }
theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch { /* Storage unavailable */ }
});

// Keep the initials visible until a real local photo successfully loads.
const photo = document.querySelector('.profile-pic');
function showPhoto() { if (photo.naturalWidth > 0) photo.hidden = false; }
photo.addEventListener('load', showPhoto);
if (photo.complete) showPhoto();

const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  projects.forEach(project => { project.hidden = button.dataset.filter !== 'all' && project.dataset.category !== button.dataset.filter; });
}));

// Native print-to-PDF works offline without a third-party library.
let previouslyClosed = [];
function expandExperience() {
  previouslyClosed = [...document.querySelectorAll('.timeline details:not([open])')];
  previouslyClosed.forEach(item => { item.open = true; });
}
window.addEventListener('beforeprint', expandExperience);
window.addEventListener('afterprint', () => { previouslyClosed.forEach(item => { item.open = false; }); previouslyClosed = []; });
document.querySelector('#download-pdf').addEventListener('click', () => window.print());

const social = document.querySelector('#social-links');
for (const [label, url] of [['LinkedIn', contact.linkedin], ['GitHub', contact.github], ['Email', contact.email ? `mailto:${contact.email}` : '']]) {
  if (!url) continue;
  const link = document.createElement('a');
  link.textContent = label;
  link.href = url;
  if (label !== 'Email') { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  social.append(link);
}
if (!contact.email) document.querySelector('#contact-note').textContent = 'Contact details have not been added yet.';
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const errors = [];
  if (!name) errors.push('Enter your name.');
  if (!email || !form.elements.email.validity.valid) errors.push('Enter a valid email address.');
  if (message.length < 10) errors.push('Enter a message of at least 10 characters.');
  status.className = errors.length ? 'error' : 'success';
  if (errors.length) { status.textContent = errors.join(' '); return; }
  if (!contact.email) { status.textContent = 'Message validated. No recipient is configured, so nothing was sent.'; return; }
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
  status.textContent = 'Opening your email app. Review and send the message there.';
  window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
});
document.querySelector('#year').textContent = new Date().getFullYear();
