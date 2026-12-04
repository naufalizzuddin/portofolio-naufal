import { t } from './html.js';
import { document } from './layout.js';
import { homeBody } from './home.js';
import { projectPage } from './project.js';
import { SITE_URL, person, paths, meta, languages } from '../content/site.js';
import { projects } from '../content/projects.js';

const abs = (path) => SITE_URL.replace(/\/$/, '') + path;

function personLd(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    url: abs(paths.home[lang]),
    image: abs(person.photo),
    jobTitle: 'Security-minded Fullstack Developer',
    email: `mailto:${person.email}`,
    sameAs: [person.github, person.linkedin],
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Diponegoro' },
    address: { '@type': 'PostalAddress', addressLocality: 'Purwokerto', addressRegion: 'Jawa Tengah', addressCountry: 'ID' },
    knowsAbout: ['Django', 'PHP', 'PostgreSQL', 'REST API', 'Web Security', 'Docker'],
  };
}

function projectLd(lang, p) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: t(p.title, lang),
    description: t(p.summary, lang),
    url: abs(paths.project(p.slug)[lang]),
    codeRepository: p.links[0].href,
    image: abs(`/projects/${p.slug}/${p.cover}.webp`),
    inLanguage: lang,
    author: { '@type': 'Person', name: person.name, url: abs(paths.home[lang]) },
  };
}

/** Every page to generate: { file, path, lang, html }. */
export function allPages() {
  const pages = [];
  for (const lang of languages) {
    pages.push({
      path: paths.home[lang],
      html: document({
        lang,
        alt: paths.home,
        title: t(meta.home.title, lang),
        description: t(meta.home.description, lang),
        jsonLd: personLd(lang),
        onHome: true,
        body: homeBody(lang),
      }),
    });
    for (const p of projects) {
      const alt = paths.project(p.slug);
      pages.push({
        path: alt[lang],
        html: document({
          lang,
          alt,
          title: `${t(p.title, lang)} | ${person.name}`,
          description: t(p.summary, lang),
          ogType: 'article',
          jsonLd: projectLd(lang, p),
          withLightbox: true,
          body: projectPage(lang, p),
        }),
      });
    }
  }
  return pages;
}

export function sitemap(pages) {
  const urls = pages.map((page) => `  <url><loc>${abs(page.path)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export const robots = () => `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`;
