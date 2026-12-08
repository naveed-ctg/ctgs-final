# ctgs-final

Website for CTrustGlobal Canada (ctgs.ca): React + Vite, pre-rendered to static files and served from a Cloudflare Worker (static assets).

## Commands

```bash
npm install
npm run dev        # local dev server on port 3000
npm run build      # Vite build, then scripts/prerender.mjs writes one HTML file per route
npm run deploy     # build, then wrangler deploy (needs a Cloudflare login)
```

## How it is built

- `scripts/prerender.mjs` reads the route list from `src/seoConfig.ts` and `src/data/companyData.ts`. For each route it writes `dist/<route>/index.html` with that page's own title, description, canonical and Open Graph tags, and writes `dist/sitemap.xml`.
- Canonical URLs use the trailing-slash form, because the Worker redirects `/about` to `/about/`.
- The app mounts in the browser and renders the page body as before.

## Deployment

- `wrangler.jsonc` deploys the Worker `ctgs-final` to its `workers.dev` address only. No custom domain is attached.
- Before pointing ctgs.ca at Cloudflare, add the custom domain in `wrangler.jsonc` (as `routes` with `custom_domain: true`) and check the canonicals and sitemap point at ctgs.ca.

## Known limits

- Page body text is rendered in the browser, so crawlers that do not run JavaScript see only each page's metadata. Full pre-rendering of body text is the next step.
- Unknown paths return the home page with a 200 status (the app's routing does this). A real 404 needs a route check in the Worker.
- The preview URL is public. Ask for `noindex` on the preview before it is shared widely.
