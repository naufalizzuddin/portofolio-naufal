import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/space-grotesk';
import './style.css';

// Page text lives in the generated HTML (both languages); this script only adds
// behavior and reads any language-specific strings from data attributes.
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Theme ---------- */
const themeButton = $('#theme-toggle');
function syncThemeButton() {
  const light = document.documentElement.classList.contains('light');
  themeButton.setAttribute('aria-pressed', String(light));
  themeButton.setAttribute('aria-label', light ? themeButton.dataset.labelDark : themeButton.dataset.labelLight);
  $('meta[name="theme-color"]').content = light ? '#ffffff' : '#0e0e0f';
}
themeButton.addEventListener('click', () => {
  const light = document.documentElement.classList.toggle('light');
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch { /* storage may be disabled */ }
  syncThemeButton();
});
syncThemeButton();

/* ---------- Language switch keeps the current section ---------- */
for (const link of $$('[data-lang-link]')) {
  link.addEventListener('click', () => {
    if (location.hash && !link.hash) link.hash = location.hash;
  });
}

/* ---------- Mobile navigation ---------- */
const menuButton = $('#menu-toggle');
const mobileNav = $('#mobile-nav');
function setMenu(open, returnFocus = false) {
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen);
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('click', (event) => { if (!event.target.closest('.site-header')) setMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !mobileNav.hidden) setMenu(false, true); });
window.matchMedia('(min-width: 1280px)').addEventListener('change', (event) => { if (event.matches) setMenu(false); });

/* ---------- Active section in the navigation (home page) ---------- */
const sectionLinks = $$('header nav a[data-section]');
const sections = $$('main section[id]').filter((s) => sectionLinks.some((a) => a.dataset.section === s.id));
if (sections.length) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of sectionLinks) {
        if (link.dataset.section === entry.target.id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-20% 0px -60% 0px' });
  sections.forEach((section) => observer.observe(section));
}

/* ---------- Hero typing animations ---------- */
const heroData = $('#hero-data');
if (heroData) {
  const { roles, greetings, initialRole } = JSON.parse(heroData.textContent);
  const prefix = $('#role-prefix');
  const typed = $('#typewriter-text');
  const command = $('#terminal-cmd-display');
  const output = $('#terminal-live-output');
  const badge = $('#terminal-badge-lang');
  let roleTimer;
  let terminalTimer;

  const animate = () => {
    clearTimeout(roleTimer);
    clearTimeout(terminalTimer);
    if (reducedMotion.matches) {
      // The generated HTML already shows a complete, static state.
      prefix.textContent = `${roles[initialRole].prefix}:`;
      typed.textContent = roles[initialRole].role;
      [badge.textContent, , , output.textContent] = greetings[0];
      command.textContent = `${greetings[0][1]} ${greetings[0][2]}`;
      return;
    }
    let roleIndex = initialRole;
    let position = roles[roleIndex].role.length;
    let deleting = true;
    const typeRole = () => {
      const { role } = roles[roleIndex];
      position += deleting ? -1 : 1;
      typed.textContent = role.slice(0, position);
      let delay = deleting ? 38 : 80;
      if (!deleting && position === role.length) { deleting = true; delay = 2100; }
      else if (deleting && position === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        prefix.textContent = `${roles[roleIndex].prefix}:`;
        delay = 350;
      }
      roleTimer = setTimeout(typeRole, delay);
    };
    roleTimer = setTimeout(typeRole, 2100);

    let greetingIndex = 1;
    const runGreeting = () => {
      const [language, runner, file, message] = greetings[greetingIndex];
      const line = `${runner} ${file}`;
      badge.textContent = language;
      output.textContent = '';
      let index = 0;
      const typeCommand = () => {
        command.textContent = line.slice(0, index++);
        if (index <= line.length) terminalTimer = setTimeout(typeCommand, 42);
        else terminalTimer = setTimeout(() => {
          output.textContent = message;
          greetingIndex = (greetingIndex + 1) % greetings.length;
          terminalTimer = setTimeout(runGreeting, 2300);
        }, 220);
      };
      typeCommand();
    };
    terminalTimer = setTimeout(runGreeting, 2300);
  };
  animate();
  reducedMotion.addEventListener('change', animate);
}

/* ---------- Certificate filter and search ---------- */
const certs = $('#certs-container');
if (certs) {
  const cards = $$('.certificate-card', certs);
  const filters = $('#cert-filters');
  const search = $('#cert-search');
  const toggle = $('#toggle-certs-btn');
  const normalize = (value) => value.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const haystacks = new Map(cards.map((card) => [card, normalize(card.dataset.search)]));
  const COLLAPSED = 4;
  let category = 'all';
  let expanded = false;

  const render = () => {
    const query = normalize(search.value.trim());
    const matches = cards.filter((card) => (category === 'all' || card.dataset.category === category) && haystacks.get(card).includes(query));
    const showAll = expanded || category !== 'all' || Boolean(query);
    const visible = new Set(showAll ? matches : matches.slice(0, COLLAPSED));
    for (const card of cards) card.hidden = !visible.has(card);
    $('#cert-empty').hidden = matches.length > 0;
    $('#cert-results').textContent = certs.dataset.resultsTemplate.replace('{v}', visible.size).replace('{m}', matches.length);
    toggle.hidden = category !== 'all' || Boolean(query) || matches.length <= COLLAPSED;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? `${certs.dataset.showLess} ↑` : `${certs.dataset.showAll} (${cards.length}) ↓`;
    for (const button of $$('button', filters)) button.setAttribute('aria-pressed', String(button.dataset.category === category));
  };
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-category]');
    if (!button) return;
    category = button.dataset.category;
    expanded = false;
    render();
  });
  search.addEventListener('input', () => { expanded = false; render(); });
  toggle.addEventListener('click', () => {
    const collapsing = expanded;
    expanded = !expanded;
    render();
    if (collapsing) certs.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
  });
  render();
}

/* ---------- Contact ---------- */
const copyButton = $('#copy-email');
if (copyButton) {
  const label = $('span', copyButton);
  const original = label.textContent;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      label.textContent = copyButton.dataset.copied;
    } catch {
      label.textContent = copyButton.dataset.email;
    }
    setTimeout(() => { label.textContent = original; }, 2500);
  });
}

const form = $('#contact-form');
if (form) {
  const feedback = $('#form-feedback');
  const nameInput = $('#full-name');
  const messageInput = $('#message-content');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    nameInput.setCustomValidity(name ? '' : form.dataset.nameError);
    messageInput.setCustomValidity(message ? '' : form.dataset.messageError);
    if (!form.reportValidity()) return;
    const email = $('#email-address').value.trim();
    const subject = `${form.dataset.subject} ${name}`;
    const body = `${form.dataset.bodyName}: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.hidden = false;
  });
  for (const input of $$('input, textarea', form)) {
    input.addEventListener('input', () => { input.setCustomValidity(''); feedback.hidden = true; });
  }
}

/* ---------- Screenshot lightbox (case study pages) ---------- */
const lightbox = $('#lightbox');
if (lightbox) {
  const links = $$('a[data-lightbox]');
  const image = $('#lightbox-image');
  const caption = $('#lightbox-caption');
  const count = $('#lightbox-count');
  let current = 0;
  let opener = null;

  const show = (index) => {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    image.width = Number(link.dataset.width) || 1440;
    image.height = Number(link.dataset.height) || 900;
    image.alt = $('img', link)?.alt ?? '';
    caption.textContent = link.dataset.caption;
    count.textContent = `${current + 1} ${lightbox.dataset.of} ${links.length}`;
    // Warm the cache for the neighbors.
    for (const step of [1, -1]) new Image().src = links[(current + step + links.length) % links.length].href;
  };
  const open = (event, index) => {
    if (index < 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    opener = event.currentTarget;
    show(index);
    lightbox.showModal();
  };
  links.forEach((link, index) => link.addEventListener('click', (event) => open(event, index)));
  // The cover repeats one of the tour screenshots; open that one instead of adding a duplicate.
  for (const cover of $$('a[data-lightbox-cover]')) {
    cover.addEventListener('click', (event) => open(event, links.findIndex((link) => link.href === cover.href)));
  }
  $('[data-lightbox-prev]', lightbox).addEventListener('click', () => show(current - 1));
  $('[data-lightbox-next]', lightbox).addEventListener('click', () => show(current + 1));
  $('[data-lightbox-close]', lightbox).addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox || event.target.classList.contains('lightbox-figure')) lightbox.close(); });
  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  lightbox.addEventListener('close', () => { image.removeAttribute('src'); opener?.focus(); });

  // Swipe on touch screens.
  let startX = null;
  lightbox.addEventListener('touchstart', (event) => { startX = event.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener('touchend', (event) => {
    if (startX === null) return;
    const dx = event.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
}
