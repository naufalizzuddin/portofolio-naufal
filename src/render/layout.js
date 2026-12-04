import { html, raw, t } from './html.js';
import { icon } from './icons.js';
import { SITE_URL, person, paths, ui } from '../content/site.js';

const OG_LOCALE = { id: 'id_ID', en: 'en_US' };
const abs = (path) => SITE_URL.replace(/\/$/, '') + path;

// Runs before first paint so the stored theme never flashes.
const THEME_SCRIPT = "try{document.documentElement.classList.toggle('light',localStorage.getItem('portfolio-theme')==='light')}catch(e){}";

function head({ lang, alt, title, description, ogType, jsonLd }) {
  return html`<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="author" content="${person.name}">
<meta name="theme-color" content="#0e0e0f">
<link rel="canonical" href="${abs(alt[lang])}">
<link rel="alternate" hreflang="id" href="${abs(alt.id)}">
<link rel="alternate" hreflang="en" href="${abs(alt.en)}">
<link rel="alternate" hreflang="x-default" href="${abs(alt.id)}">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${person.name}">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:locale:alternate" content="${OG_LOCALE[lang === 'id' ? 'en' : 'id']}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${abs(alt[lang])}">
<meta property="og:image" content="${abs('/og-image.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${person.name} · Security-minded Fullstack Developer">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${abs('/og-image.png')}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script>${raw(THEME_SCRIPT)}</script>
${jsonLd ? html`<script type="application/ld+json">${raw(JSON.stringify(jsonLd).replace(/</g, '\\u003c'))}</script>` : ''}`;
}

function langSwitch(lang, alt) {
  return html`<nav class="lang-switch" aria-label="${t(ui.langLabel, lang)}">${['id', 'en'].map((code) => html`<a href="${alt[code]}" hreflang="${code}" lang="${code}" data-lang-link${code === lang ? raw(' aria-current="true"') : ''}><span class="sr-only">${code === 'id' ? 'Bahasa Indonesia' : 'English'}</span><span aria-hidden="true">${code.toUpperCase()}</span></a>`)}</nav>`;
}

function header({ lang, alt, onHome }) {
  const home = paths.home[lang];
  const link = (id) => (onHome ? `#${id}` : `${home}#${id}`);
  const items = ui.nav.map(([id, label]) => html`<a href="${link(id)}" data-section="${id}">${t(label, lang)}</a>`);
  return html`<header class="site-header">
  <div class="site-header-inner">
    <a class="brand" href="${onHome ? '#top' : home}"><span class="brand-mark" aria-hidden="true">&gt;_</span><span class="brand-name">${person.name}</span></a>
    <nav class="desktop-nav" aria-label="${t(ui.navLabel, lang)}">${items}</nav>
    <div class="header-actions">
      ${langSwitch(lang, alt)}
      <button id="theme-toggle" type="button" class="icon-button" aria-pressed="false" aria-label="${t(ui.toLight, lang)}" data-label-light="${t(ui.toLight, lang)}" data-label-dark="${t(ui.toDark, lang)}">${icon('moon', 'icon theme-icon-moon')}${icon('sun', 'icon theme-icon-sun')}</button>
      <button id="menu-toggle" type="button" class="icon-button menu-toggle" aria-label="${t(ui.openMenu, lang)}" aria-expanded="false" aria-controls="mobile-nav" data-label-open="${t(ui.openMenu, lang)}" data-label-close="${t(ui.closeMenu, lang)}"><span class="menu-lines" aria-hidden="true"></span></button>
    </div>
  </div>
  <nav id="mobile-nav" class="mobile-nav" aria-label="${t(ui.mobileNavLabel, lang)}" hidden>${items}</nav>
</header>`;
}

function footer(lang) {
  return html`<footer class="site-footer">
  <div class="site-footer-inner">
    <div>
      <p class="brand-line"><span class="text-accent font-mono">&gt;_</span> ${person.name}</p>
      <p class="footer-note">© ${new Date().getFullYear()} ${person.name} · ${t(ui.footerNote, lang)}</p>
    </div>
    <div class="footer-links">
      <a href="${person.github}" target="_blank" rel="noopener noreferrer">${icon('github', 'icon-sm')}GitHub</a>
      <a href="${person.linkedin}" target="_blank" rel="noopener noreferrer">${icon('linkedin', 'icon-sm')}LinkedIn</a>
      <a href="mailto:${person.email}">${icon('mail', 'icon-sm')}Email</a>
    </div>
  </div>
</footer>`;
}

function lightbox(lang) {
  const l = ui.lightbox;
  return html`<dialog class="lightbox" id="lightbox" aria-labelledby="lightbox-caption" data-of="${t(l.of, lang)}">
  <div class="lightbox-bar"><span class="lightbox-count" id="lightbox-count"></span><button type="button" class="icon-button" data-lightbox-close aria-label="${t(l.close, lang)}">${icon('x')}</button></div>
  <figure class="lightbox-figure"><img id="lightbox-image" alt=""><figcaption id="lightbox-caption"></figcaption></figure>
  <button type="button" class="lightbox-nav prev" data-lightbox-prev aria-label="${t(l.prev, lang)}">${icon('chevronLeft')}</button>
  <button type="button" class="lightbox-nav next" data-lightbox-next aria-label="${t(l.next, lang)}">${icon('chevronRight')}</button>
</dialog>`;
}

/**
 * Full HTML document. `alt` holds the URL path of this page in each language.
 */
export function document({ lang, alt, title, description, ogType = 'website', jsonLd, onHome = false, withLightbox = false, body }) {
  return `<!doctype html>
<!-- Generated by scripts/build-pages.mjs from src/content and src/render. Do not edit by hand. -->
<html lang="${lang}">
<head>
${head({ lang, alt, title, description, ogType, jsonLd })}
</head>
<body>
<a class="skip-link" href="#main-content">${t(ui.skip, lang)}</a>
${header({ lang, alt, onHome })}
<main id="main-content">
${body}
</main>
${footer(lang)}
${withLightbox ? lightbox(lang) : ''}
<script type="module" src="/src/main.js"></script>
</body>
</html>
`;
}
