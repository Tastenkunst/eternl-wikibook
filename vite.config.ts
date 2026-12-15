import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import 'vite-ssg';

import { SITE_URL } from './src/lib/site';

const outDir = path.resolve(__dirname, 'dist');

/** Writes dist/sitemap.xml from the pages that were pre-rendered. */
function writeSitemap() {
  const pages: string[] = [];

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        // Build output and public files; no pages in there.
        if (full !== path.join(outDir, 'assets')) walk(full);
      } else if (entry.name.endsWith('.html') && entry.name !== '404.html') {
        const route = path.relative(outDir, full).replace(/\\/g, '/').replace(/\.html$/, '');
        pages.push(route === 'index' ? '/' : `/${route}`);
      }
    }
  };
  walk(outDir);

  const urls = pages
    .sort()
    .map((page) => `  <url><loc>${SITE_URL}${page}</loc></url>`)
    .join('\n');

  fs.writeFileSync(
    path.join(outDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
}

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    }
  },
  server: {
    host: '0.0.0.0',
    allowedHosts: [ ".eternl.art", "eternl.io", ".eternl.io", "localhost", ".localhost"],
    fs: {
      allow: [path.resolve(__dirname, '..')]
    }
  },
  // `npm run build` pre-renders every page in content/SUMMARY.md to its own
  // HTML file (dist/<route>.html), so each has real content, title and
  // description without running JavaScript. The list of pages comes from
  // `includedRoutes` in src/main.ts.
  ssgOptions: {
    // The page code uses browser APIs (document, DOMParser); provide them
    // while pre-rendering.
    mock: true,
    script: 'async',
    formatting: 'none',
    dirStyle: 'flat',
    // No critical-CSS inlining: the content security policy has no
    // allowance for the inline script it relies on.
    beastiesOptions: false,
    onFinished: writeSitemap,
  },
});
