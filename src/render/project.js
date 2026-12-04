import { html, t } from './html.js';
import { icon } from './icons.js';
import { imageInfo } from './image.js';
import { paths } from '../content/site.js';
import { projects, caseStudyUi as ui } from '../content/projects.js';

function shot(lang, p, [name, title, caption], n) {
  const img = imageInfo(p.slug, name);
  const label = `${t(title, lang)} — ${t(caption, lang)}`;
  return html`<figure class="shot${img.portrait ? ' shot-portrait' : ''}">
  <a class="shot-link" href="${img.full}" data-lightbox data-caption="${label}" data-width="${img.w}" data-height="${img.h}">
    <img src="${img.thumb}" width="${img.tw}" height="${img.th}" alt="${t(title, lang)}" loading="lazy" decoding="async">
    <span class="shot-zoom">${icon('arrowUpRight', 'icon-sm')}<span class="sr-only">${t(ui.enlarge, lang)}</span></span>
  </a>
  <figcaption><h4><span class="shot-num">${String(n).padStart(2, '0')}</span>${t(title, lang)}</h4><p>${t(caption, lang)}</p></figcaption>
</figure>`;
}

function architecture(lang, p) {
  if (!p.architecture) return '';
  return html`<section class="case-section" aria-labelledby="arch-title">
  <h2 id="arch-title" class="case-h2">${icon('layers', 'icon text-accent')} ${t(ui.architecture, lang)}</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    ${p.architecture.map((a) => html`<div class="card p-6 flex flex-col gap-4">
      <h3 class="font-display font-semibold text-lg">${a.title}</h3>
      <p class="text-sm text-muted leading-relaxed">${t(a.text, lang)}</p>
      <ol class="arch-stack">${a.nodes.map((node) => html`<li>${t(node, lang)}</li>`)}</ol>
    </div>`)}
  </div>
</section>`;
}

function caseBody(lang, p) {
  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const cover = imageInfo(p.slug, p.cover);
  const coverShot = p.gallery.flatMap((g) => g.shots).find(([name]) => name === p.cover);
  let n = 0;
  return html`<article class="case">
  <header class="case-hero">
    <div class="container-page flex flex-col gap-6">
      <a class="back-link" href="${paths.home[lang]}#projects">${icon('arrowLeft', 'icon-sm')} ${t(ui.back, lang)}</a>
      <div class="flex flex-wrap items-center gap-2">
        <span class="tag tag-accent">${t(p.kicker, lang)}</span>
        <span class="tag">${t(p.period, lang)}</span>
        ${p.status ? html`<span class="tag"><span class="pulse-dot"></span>${t(p.status, lang)}</span>` : ''}
      </div>
      <h1 class="case-title">${t(p.title, lang)}</h1>
      <p class="case-summary">${t(p.summary, lang)}</p>
      <dl class="case-meta">
        <div><dt>${t(ui.role, lang)}</dt><dd>${t(p.role, lang)}</dd></div>
        <div><dt>${t(ui.period, lang)}</dt><dd>${t(p.period, lang)}</dd></div>
        <div><dt>${t(ui.context, lang)}</dt><dd>${t(p.context, lang)}</dd></div>
      </dl>
      <div class="flex flex-col gap-3">
        <span class="eyebrow">${t(ui.stack, lang)}</span>
        <ul class="flex flex-wrap gap-2" role="list">${p.stack.map((s) => html`<li class="chip">${s}</li>`)}</ul>
      </div>
      <div class="flex flex-wrap gap-3">${p.links.map((l) => html`<a class="btn btn-outline" href="${l.href}" target="_blank" rel="noopener noreferrer">${icon('github', 'icon-sm')} ${t(l.label, lang)}</a>`)}</div>
    </div>
  </header>

  <div class="container-page case-content">
    <figure class="case-cover">
      <a href="${cover.full}" data-lightbox-cover>
        <img src="${cover.full}" width="${cover.w}" height="${cover.h}" alt="${coverShot ? t(coverShot[1], lang) : ''}" fetchpriority="high" decoding="async">
      </a>
    </figure>

    <section class="case-section" aria-labelledby="built-title">
      <h2 id="built-title" class="case-h2">${icon('code', 'icon text-accent')} ${t(ui.contribution, lang)}</h2>
      <ul class="check-list">${p.contribution.map((c) => html`<li>${t(c, lang)}</li>`)}</ul>
      ${p.teamNote ? html`<div class="callout"><p>${t(p.teamNote, lang)}</p><ul class="flex flex-wrap gap-2" role="list">${p.frontendStack.map((s) => html`<li class="chip chip-sm">${s}</li>`)}</ul></div>` : ''}
    </section>

    ${architecture(lang, p)}

    <section class="case-section" aria-labelledby="tour-title">
      <div class="flex flex-col gap-2">
        <h2 id="tour-title" class="case-h2">${icon('image', 'icon text-accent')} ${t(ui.tour, lang)}</h2>
        <p class="text-muted text-sm">${t(ui.tourLead, lang)}</p>
      </div>
      ${p.gallery.length > 1 ? html`<nav class="tour-nav" aria-label="${t(ui.jumpTo, lang)}">${p.gallery.map((g) => html`<a class="chip chip-link" href="#tour-${g.id}">${t(g.title, lang)} <span>${g.shots.length}</span></a>`)}</nav>` : ''}
      ${p.gallery.map((g) => html`<div class="tour-group" id="tour-${g.id}">
        <h3 class="tour-group-title">${t(g.title, lang)}</h3>
        <div class="shot-grid">${g.shots.map((s) => shot(lang, p, s, ++n))}</div>
      </div>`)}
    </section>

    <section class="case-section" aria-labelledby="flow-title">
      <h2 id="flow-title" class="case-h2">${icon('arrowRight', 'icon text-accent')} ${t(ui.flow, lang)}</h2>
      <ol class="flow-list">${p.flow.map((step) => html`<li>${t(step, lang)}</li>`)}</ol>
    </section>

    <a class="card card-hover next-project" href="${paths.project(next.slug)[lang]}">
      <span class="flex flex-col gap-1"><span class="eyebrow">${t(ui.next, lang)}</span><span class="font-display text-xl sm:text-2xl font-semibold">${t(next.title, lang)}</span><span class="text-sm text-muted">${t(next.role, lang)}</span></span>
      ${icon('arrowRight', 'icon text-accent text-2xl shrink-0')}
    </a>
  </div>
</article>`;
}

export function projectPage(lang, p) {
  return caseBody(lang, p);
}
