(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  const root = document.documentElement;
  $('#theme-toggle').addEventListener('click', () => {
    const current = root.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-toggle');
  const nav = $('#primary-nav');
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Rotating role text ---------- */
  const roles = ['scalable', 'reliable', 'cloud-ready', 'maintainable'];
  const roleEl = $('#role');
  if (!reducedMotion) {
    let i = 0;
    setInterval(() => {
      i = (i + 1) % roles.length;
      roleEl.textContent = roles[i];
    }, 2200);
  }

  /* ---------- Active nav link on scroll ---------- */
  const links = $$('.nav a');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = $$('.card, .facts li');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }

  /* ---------- Contact form ---------- */
  // No backend exists, so a valid submission opens the visitor's mail client.
  // To use a real service (Formspree, Netlify Forms, your API), replace
  // the mailto block in `onSubmit` with a fetch() POST.
  const CONTACT_EMAIL = 'shanka.sd7@gmail.com';
  const form = $('#contact-form');
  const status = $('#form-status');

  const messages = {
    name: 'Please enter your name.',
    email: 'Please enter a valid email address.',
    message: 'Please write at least 10 characters.',
  };

  const validateField = (input) => {
    const err = $(`#${input.id}-error`);
    const valid = input.checkValidity() && input.value.trim() !== '';
    input.setAttribute('aria-invalid', String(!valid));
    if (valid) input.removeAttribute('aria-describedby');
    else input.setAttribute('aria-describedby', err.id);
    err.textContent = valid ? '' : messages[input.id];
    return valid;
  };

  $$('input, textarea', form).forEach((el) => el.addEventListener('blur', () => validateField(el)));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = $$('input, textarea', form);
    const results = fields.map(validateField);
    if (results.includes(false)) {
      fields[results.indexOf(false)].focus();
      status.textContent = '';
      return;
    }
    const data = new FormData(form);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email app… if nothing happens, email me directly at ' + CONTACT_EMAIL + '.';
    form.reset();
  });

  /* ---------- Years of experience (auto-updating) ---------- */
  // Set this ONE value to the month your professional career started.
  // The number on the page recalculates itself every time it is loaded.
  const CAREER_START = new Date('2020-06-01');
  const expEl = $('#experience-years');
  if (expEl) {
    const now = new Date();
    let years = now.getFullYear() - CAREER_START.getFullYear();
    const hadAnniversary = now.getMonth() > CAREER_START.getMonth() ||
      (now.getMonth() === CAREER_START.getMonth() && now.getDate() >= CAREER_START.getDate());
    if (!hadAnniversary) years -= 1;
    expEl.textContent = `${Math.max(years, 1)}+`;
  }

  /* ---------- Footer year ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
