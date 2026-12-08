// Writes one static HTML file per public route after `vite build`.
// Each file carries the route's own <title>, description, canonical and Open Graph tags,
// so crawlers and link previews see the right metadata without running JavaScript.
// The React app then mounts as before and renders the page body.
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://ctgs.ca';

const escapeAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const server = await createServer({
  root: ROOT,
  appType: 'custom',
  logLevel: 'error',
  // Only the route data is loaded here, so skip dependency scanning for this throwaway server.
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
});

try {
  const { PAGE_SEO } = await server.ssrLoadModule('/src/seoConfig.ts');
  const { INSIGHTS, CEO_BOOKS } = await server.ssrLoadModule('/src/data/companyData.ts');

  // Build the full route list: every PAGE_SEO entry, plus any insight or book without one.
  const routes = new Map();
  for (const seo of Object.values(PAGE_SEO)) {
    routes.set(seo.path, seo);
  }
  for (const insight of INSIGHTS) {
    const p = `/insights/${insight.id}`;
    if (!routes.has(p)) {
      routes.set(p, {
        path: p,
        title: `${insight.title} | CTrustGlobal Insights`,
        description: insight.summary,
      });
    }
  }
  for (const book of CEO_BOOKS) {
    const p = `/ceo/${book.id}/`;
    if (!routes.has(p)) {
      routes.set(p, { path: p, title: `${book.title} | CTrustGlobal`, description: book.summary ?? book.title });
    }
  }

  const shell = await readFile(path.join(DIST, 'index.html'), 'utf8');

  // Served URLs always end with a slash (Workers redirects /about to /about/),
  // so canonicals and the sitemap use the same form.
  const canon = (p) => (p === '/' ? '/' : p.endsWith('/') ? p : `${p}/`);

  const withMeta = (html, seo) => {
    const url = SITE + canon(seo.path);
    const desc = escapeAttr(seo.description);
    const title = escapeAttr(seo.title);
    let out = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
    const tags = [
      `<meta name="description" content="${desc}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${desc}" />`,
      `<meta property="og:url" content="${url}" />`,
    ].join('\n    ');
    // Drop the shell's generic description/og tags so each page has exactly one of each.
    out = out
      .replace(/<meta name="description"[^>]*>\s*/, '')
      .replace(/<meta property="og:(title|description|url)"[^>]*>\s*/g, '');
    return out.replace('</head>', `    ${tags}\n  </head>`);
  };

  for (const seo of routes.values()) {
    const rel = seo.path === '/' ? 'index.html' : path.join(seo.path.replace(/^\/|\/$/g, ''), 'index.html');
    const file = path.join(DIST, rel);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, withMeta(shell, seo), 'utf8');
  }

  const sitemapUrls = [...routes.keys()]
    .map((p) => `  <url><loc>${SITE}${canon(p)}</loc></url>`)
    .join('\n');
  await writeFile(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
    'utf8',
  );

  console.log(`Prerendered ${routes.size} routes:`);
  for (const p of routes.keys()) console.log(`  ${p}`);
} finally {
  await server.close();
}
