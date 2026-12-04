import { html, raw, t, rich } from './html.js';
import { icon } from './icons.js';
import { picture } from './image.js';
import { person, paths } from '../content/site.js';
import { hero, about, skills, projectsSection, experience, education, contact } from '../content/profile.js';
import { projects } from '../content/projects.js';
import certificates from '../content/certificates.json' with { type: 'json' };

const sectionHead = (lang, s, extra = '') => html`<div class="section-head">
  <span class="eyebrow">${t(s.eyebrow, lang)}</span>
  <h2 class="section-title">${t(s.title, lang)}</h2>
  ${s.lead ? html`<p class="section-lead">${t(s.lead, lang)}</p>` : ''}${extra}
</div>`;

function heroSection(lang) {
  // Each page starts the terminal loop in its own language.
  const start = lang === 'en' ? 1 : 0;
  const greetings = [...hero.greetings.slice(start), ...hero.greetings.slice(0, start)];
  const [first] = greetings;
  const initial = hero.roles[1];
  const data = JSON.stringify({ roles: hero.roles, greetings, initialRole: 1 }).replace(/</g, '\\u003c');
  return html`<section id="top" class="hero">
  <div class="hero-dots" aria-hidden="true"></div>
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="container-page hero-grid">
    <div class="hero-copy">
      <div>
        <p class="hero-greeting">${t(hero.greeting, lang)}</p>
        <h1 class="hero-name">${person.name}<span class="text-accent">.</span></h1>
      </div>
      <p class="hero-role"><span id="role-prefix">${initial.prefix}:</span> <span class="hero-role-typed"><span id="typewriter-text">${initial.role}</span><span class="cursor-blink" aria-hidden="true">|</span></span></p>
      <p class="hero-bio">${t(hero.bio, lang)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">${t(hero.ctaProjects, lang)} ${icon('arrowUpRight', 'icon-sm')}</a>
        <a class="btn btn-outline" href="${person.cv}" download>${icon('download', 'icon-sm text-accent')} ${t(hero.ctaCv, lang)}</a>
        <div class="hero-social">
          <a class="icon-link" href="${person.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${icon('github')}</a>
          <a class="icon-link" href="${person.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${icon('linkedin')}</a>
          <a class="icon-link" href="mailto:${person.email}" aria-label="Email">${icon('mail')}</a>
        </div>
      </div>
    </div>
    <div class="hero-visual" aria-hidden="true">
      <div class="terminal-badge anim-float-badge"><span class="dot"></span><span id="terminal-badge-lang">${first[0]}</span></div>
      <div class="terminal anim-float-card">
        <div class="terminal-bar"><span class="lights"><i></i><i></i><i></i></span><span class="terminal-title">naufal@portfolio: ~/hello</span><span class="terminal-status"><i></i>active</span></div>
        <div class="terminal-body">
          <div><span class="prompt">$</span> <span id="terminal-cmd-display">${first[1]} ${first[2]}</span><span class="cursor-block cursor-blink">█</span></div>
          <div id="terminal-live-output" class="terminal-output">${first[3]}</div>
        </div>
      </div>
    </div>
  </div>
  <div class="hero-foot"><div class="container-page"><a class="scroll-cue scroll-bounce" href="#about" aria-label="${t(hero.scrollLabel, lang)}">${t(hero.scroll, lang)} ${icon('chevronDown', 'icon-sm')}</a></div></div>
  <script type="application/json" id="hero-data">${raw(data)}</script>
</section>`;
}

function aboutSection(lang) {
  return html`<section id="about" class="section">
  ${sectionHead(lang, about)}
  <div class="card profile-card">
    <div class="profile-main">
      <div class="profile-photo">
        <img src="${person.photo}" alt="${t(about.photoAlt, lang)}" width="340" height="425" loading="lazy" decoding="async">
      </div>
      <div class="profile-text">
        <h3 class="text-2xl sm:text-[28px] font-display font-bold tracking-tight">${person.name}</h3>
        <p class="text-muted">${about.role}</p>
        <div class="flex flex-wrap gap-2 pt-2">
          <span class="pill">${t(person.university, lang)}</span>
          <span class="pill">${t(person.location, lang)}</span>
          <span class="pill pill-accent"><span class="pulse-dot"></span>${t(about.open, lang)}</span>
        </div>
      </div>
    </div>
    <a class="btn btn-ghost-accent" href="${person.cv}" download>${icon('download', 'icon-sm')} ${t(hero.ctaCv, lang)}</a>
  </div>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
    <p class="lg:col-span-5 quote">${t(about.quote, lang)}</p>
    <p class="lg:col-span-7 text-muted text-base sm:text-lg leading-relaxed rich">${rich(t(about.paragraph, lang))}</p>
  </div>
  <div class="flex flex-col gap-4">
    <span class="eyebrow">${t(about.workLabel, lang)}</span>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${about.softSkills.map(([ic, title, text]) => html`<div class="card card-hover p-5 flex flex-col gap-2.5">
        <h3 class="flex items-center gap-2 font-display font-semibold">${icon(ic, 'icon text-accent text-[22px]')}${t(title, lang)}</h3>
        <p class="text-sm text-muted leading-relaxed">${t(text, lang)}</p>
      </div>`)}
    </div>
  </div>
</section>`;
}

function skillsSection(lang) {
  return html`<section id="skills" class="section">
  ${sectionHead(lang, skills)}
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    ${skills.groups.map(([ic, title, items]) => html`<div class="card card-hover p-6 flex flex-col gap-4">
      <h3 class="flex items-center gap-2.5 font-display font-semibold text-lg">${icon(ic, 'icon text-accent')}${t(title, lang)}</h3>
      <ul class="flex flex-wrap gap-2" role="list">${items.map((item) => html`<li class="chip">${t(item, lang)}</li>`)}</ul>
    </div>`)}
  </div>
</section>`;
}

function projectCard(lang, p, i) {
  const href = paths.project(p.slug)[lang];
  const shots = p.gallery.reduce((n, g) => n + g.shots.length, 0);
  return html`<article class="card project-card${i % 2 ? ' project-card-flip' : ''}">
  <a class="project-cover" href="${href}" tabindex="-1" aria-hidden="true">
    ${picture(p.slug, p.cover, '', { sizes: '(min-width: 1024px) 620px, 100vw', loading: i === 0 ? 'eager' : 'lazy' })}
    <span class="project-cover-badge">${icon('image', 'icon-sm')} ${shots} ${t(projectsSection.screens, lang)}</span>
  </a>
  <div class="project-body">
    <div class="flex flex-wrap items-center gap-2">
      <span class="tag tag-accent">${t(p.kicker, lang)}</span>
      <span class="tag">${t(p.period, lang)}</span>
    </div>
    <div>
      <h3 class="project-title"><a href="${href}">${t(p.title, lang)}</a></h3>
      <p class="project-role">${t(p.role, lang)}</p>
    </div>
    <p class="text-muted leading-relaxed">${t(p.summary, lang)}</p>
    <ul class="flex flex-wrap gap-2" role="list">${p.stack.slice(0, 6).map((s) => html`<li class="chip chip-sm">${s}</li>`)}${p.stack.length > 6 ? html`<li class="chip chip-sm">+${p.stack.length - 6}</li>` : ''}</ul>
    <div class="flex flex-wrap gap-3 pt-1">
      <a class="btn btn-primary" href="${href}">${t(projectsSection.caseStudy, lang)} ${icon('arrowRight', 'icon-sm')}</a>
      <a class="btn btn-outline" href="${p.links[0].href}" target="_blank" rel="noopener noreferrer">${icon('github', 'icon-sm')} ${t(p.links[0].label, lang)}</a>
    </div>
  </div>
</article>`;
}

function projectsSectionHtml(lang) {
  return html`<section id="projects" class="section">
  ${sectionHead(lang, projectsSection)}
  <div class="flex flex-col gap-8">${projects.map((p, i) => projectCard(lang, p, i))}</div>
</section>`;
}

function experienceSection(lang) {
  return html`<section id="experience" class="section">
  ${sectionHead(lang, experience)}
  <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
    ${experience.items.map((x) => html`<div class="card card-hover p-6 flex flex-col justify-between gap-5">
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <span class="icon-tile">${icon(x.icon)}</span>
          <div><h3 class="font-display font-semibold text-lg leading-snug">${t(x.title, lang)}</h3><p class="font-mono text-xs text-accent mt-1">${t(x.meta, lang)}</p></div>
        </div>
        <ul class="bullets">${x.points.map((pt) => html`<li>${t(pt, lang)}</li>`)}</ul>
      </div>
      <div class="card-foot"><span>${t(x.tag, lang)}</span><span>${t(x.place, lang)}</span></div>
    </div>`)}
  </div>
</section>`;
}

function certificateCards(lang) {
  const c = education.certs;
  const categories = Object.fromEntries(c.categories.map(([id, title, glyph]) => [id, { title: t(title, lang), glyph }]));
  const fmt = new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  return certificates.map((cert) => {
    const cat = categories[cert.category];
    const title = t(cert.title, lang);
    const kind = t(c.kinds[cert.kind], lang);
    const note = t(cert.note, lang);
    const search = [title, cert.issuer, kind, note, cat.title].join(' ');
    return html`<article class="certificate-card" data-category="${cert.category}" data-search="${search}">
  <div class="certificate-top"><span class="certificate-icon" aria-hidden="true">${cat.glyph}</span><span class="certificate-category">${cat.title}</span></div>
  <div class="certificate-body">
    <time datetime="${cert.date}">${fmt.format(new Date(`${cert.date}T00:00:00Z`))}</time>
    <h4>${title}</h4>
    <p class="certificate-issuer">${cert.issuer}</p>
    <span class="certificate-kind">${kind}</span>
    ${note ? html`<p class="certificate-note">${note}</p>` : ''}
  </div>
  <div class="certificate-links">
    <a href="${cert.file}" target="_blank" rel="noopener noreferrer">${t(c.view, lang)} <span aria-hidden="true">↗</span></a>
    ${cert.attachments.map((a) => html`<a class="attachment-link" href="${a.file}" target="_blank" rel="noopener noreferrer">${t(a.label, lang)} <span aria-hidden="true">↗</span></a>`)}
  </div>
</article>`;
  });
}

function educationSection(lang) {
  const e = education;
  const c = e.certs;
  const docs = certificates.reduce((n, cert) => n + 1 + cert.attachments.length, 0);
  const counts = (id) => (id === 'all' ? certificates.length : certificates.filter((cert) => cert.category === id).length);
  const toefl = certificates.find((cert) => cert.id === 'toefl-itp');
  return html`<section id="education" class="section">
  ${sectionHead(lang, e)}
  <div class="card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div class="flex items-center gap-4">
      <span class="icon-tile icon-tile-lg">${icon('cap', 'icon text-[30px]')}</span>
      <div><h3 class="font-display font-semibold text-xl sm:text-2xl">${t(e.degree, lang)}</h3><p class="text-muted">${t(e.school, lang)}</p></div>
    </div>
    <p class="flex items-baseline gap-1"><span class="font-display text-2xl font-bold text-accent">${t(e.gpa, lang)}</span><span class="text-muted">/ 4.00</span></p>
  </div>
  <div class="language-banner">
    <div><span class="eyebrow">${t(e.toefl.eyebrow, lang)}</span><h3>TOEFL ITP <strong>573</strong></h3><p>${t(e.toefl.date, lang)}</p></div>
    <div><span class="language-detail">${e.toefl.detail}</span><a href="${toefl.file}" target="_blank" rel="noopener noreferrer" class="text-link">${t(e.toefl.link, lang)} <span aria-hidden="true">↗</span></a></div>
  </div>
  <div id="certs-container" class="flex flex-col gap-6" data-results-template="${t(c.results, lang)}" data-show-all="${t(c.showAll, lang)}" data-show-less="${t(c.showLess, lang)}">
    <div class="cert-heading">
      <div><span class="eyebrow">${t(c.eyebrow, lang)}</span><h3>${t(c.title, lang)}</h3><p>${t(c.lead, lang)}</p></div>
      <span class="cert-total">${t(c.total, lang)(certificates.length, docs)}</span>
    </div>
    <div class="cert-toolbar">
      <div id="cert-filters" role="group" aria-label="${t(c.filterLabel, lang)}">
        ${c.categories.map(([id, title]) => html`<button type="button" class="cert-filter" data-category="${id}" aria-pressed="${id === 'all'}">${t(title, lang)} <span>${counts(id)}</span></button>`)}
      </div>
      <label class="cert-search"><span class="sr-only">${t(c.searchLabel, lang)}</span><input id="cert-search" type="search" placeholder="${t(c.searchPlaceholder, lang)}" autocomplete="off"></label>
    </div>
    <p id="cert-results" class="sr-only" aria-live="polite"></p>
    <div id="cert-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${certificateCards(lang)}</div>
    <p id="cert-empty" class="empty-state" hidden>${t(c.empty, lang)}</p>
    <div class="flex justify-center"><button id="toggle-certs-btn" class="btn btn-outline" type="button" aria-expanded="true" aria-controls="cert-grid" hidden></button></div>
    <p class="cert-footnote">${t(c.footnote, lang)}</p>
  </div>
</section>`;
}

function contactSection(lang) {
  const c = contact;
  const f = c.form;
  const channel = (href, ic, label, value, external) => html`<a class="card card-hover contact-channel" href="${href}"${external ? raw(' target="_blank" rel="noopener noreferrer"') : ''}>
    <span class="flex items-center gap-4 min-w-0"><span class="icon-tile">${icon(ic)}</span><span class="flex flex-col min-w-0"><span class="contact-label">${label}</span><span class="contact-value">${value}</span></span></span>
    ${icon('arrowUpRight', 'icon text-subtle shrink-0')}
  </a>`;
  return html`<section id="contact" class="section">
  ${sectionHead(lang, c)}
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
    <div class="lg:col-span-5 flex flex-col gap-5">
      <div class="flex flex-col gap-3">
        ${channel(`mailto:${person.email}`, 'mail', t(c.channels.email, lang), person.email, false)}
        <button type="button" class="btn btn-outline self-start" id="copy-email" data-email="${person.email}" data-copied="${t(c.copied, lang)}">${icon('copy', 'icon-sm')} <span>${t(c.copy, lang)}</span></button>
        ${channel(person.github, 'github', t(c.channels.github, lang), 'github.com/naufalizzuddin', true)}
        ${channel(person.linkedin, 'linkedin', t(c.channels.linkedin, lang), person.name, true)}
      </div>
      <p class="flex items-center gap-2 text-sm text-muted">${icon('pin', 'icon-sm text-accent')} ${t(c.timezone, lang)}</p>
    </div>
    <div class="lg:col-span-7 card p-6 sm:p-8">
      <p class="text-sm text-muted leading-relaxed mb-6">${t(f.note, lang)}</p>
      <form id="contact-form" class="flex flex-col gap-5" action="mailto:${person.email}" method="get" data-email="${person.email}" data-subject="${t(f.subject, lang)}" data-body-name="${t(f.bodyName, lang)}" data-name-error="${t(f.nameErr, lang)}" data-message-error="${t(f.messageErr, lang)}">
        <div class="field"><label for="full-name">${t(f.name, lang)}</label><div class="input-wrap"><span aria-hidden="true">&gt;</span><input id="full-name" name="name" type="text" autocomplete="name" maxlength="120" placeholder="${t(f.namePh, lang)}" required></div></div>
        <div class="field"><label for="email-address">${t(f.email, lang)}</label><div class="input-wrap"><span aria-hidden="true">&gt;</span><input id="email-address" name="email" type="email" autocomplete="email" maxlength="254" placeholder="${t(f.emailPh, lang)}" required></div></div>
        <div class="field"><label for="message-content">${t(f.message, lang)}</label><div class="input-wrap items-start"><span aria-hidden="true" class="mt-3">&gt;</span><textarea id="message-content" name="message" rows="5" maxlength="5000" placeholder="${t(f.messagePh, lang)}" required></textarea></div></div>
        <button type="submit" class="btn btn-primary justify-center py-3.5">${icon('mail', 'icon-sm')} ${t(f.submit, lang)}</button>
        <p id="form-feedback" class="form-feedback" role="status" hidden>${icon('checkCircle', 'icon-sm shrink-0')} <span>${t(f.done, lang)}</span></p>
      </form>
    </div>
  </div>
</section>`;
}

export function homeBody(lang) {
  return html`${heroSection(lang)}
<div class="container-page content-sections">
${aboutSection(lang)}
${skillsSection(lang)}
${projectsSectionHtml(lang)}
${experienceSection(lang)}
${educationSection(lang)}
${contactSection(lang)}
</div>`;
}
