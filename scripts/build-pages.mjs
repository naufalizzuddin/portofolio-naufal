// Generates the static HTML pages (both languages) plus sitemap.xml and
// robots.txt from src/content and src/render. Vite runs this automatically
// (see vite.config.js); run it by hand with `node scripts/build-pages.mjs`.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPages, sitemap, robots } from '../src/render/pages.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// Generated folders are recreated from scratch so removed pages disappear.
for (const dir of ['en', 'proyek']) rmSync(join(root, dir), { recursive: true, force: true });

const pages = allPages();
for (const page of pages) {
  const file = join(root, page.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page.html);
}
writeFileSync(join(root, 'public', 'sitemap.xml'), sitemap(pages));
writeFileSync(join(root, 'public', 'robots.txt'), robots());
console.log(`build-pages: ${pages.length} pages generated`);
