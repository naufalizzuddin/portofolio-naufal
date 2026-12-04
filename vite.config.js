import { defineConfig } from 'vite';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { join, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const sources = [resolve(root, 'src/content'), resolve(root, 'src/render')];

// Runs in a child process so every run sees fresh content modules.
const generate = () => execFileSync(process.execPath, [resolve(root, 'scripts/build-pages.mjs')], { stdio: 'inherit' });

function htmlEntries() {
  const entries = { index: resolve(root, 'index.html') };
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'index.html') entries[full.slice(root.length + 1).replaceAll(sep, '/').replace(/\/index\.html$/, '')] = full;
    }
  };
  for (const dir of ['en', 'proyek']) walk(resolve(root, dir));
  return entries;
}

function pages() {
  return {
    name: 'portfolio-pages',
    config() {
      generate();
      return { build: { rollupOptions: { input: htmlEntries() } } };
    },
    configureServer(server) {
      server.watcher.add(sources);
      server.watcher.on('change', (file) => {
        if (!sources.some((dir) => file.startsWith(dir))) return;
        try { generate(); } catch (error) { server.config.logger.error(String(error)); return; }
        server.ws.send({ type: 'full-reload' });
      });
    },
  };
}

export default defineConfig({
  plugins: [pages()],
  build: { outDir: 'dist' },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
});
