// @ts-check
import { defineConfig } from 'astro/config';

/**
 * A fully static site (hosted on Vercel): every page is built to HTML at build time.
 * The public address is needed for canonical links, og tags, robots.txt and sitemap.xml:
 *   1. SITE_URL (e.g. https://yourname.my.id) when set,
 *   2. otherwise the production domain Vercel exposes at build time (custom domain, else *.vercel.app),
 *   3. otherwise localhost, so local builds never point at a made-up domain.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = (
  process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : 'http://localhost:4321')
).replace(/\/+$/, '');

export default defineConfig({
  site,
  // /about is served from about.html: pairs with "cleanUrls" in vercel.json, one address per page.
  build: { format: 'file', inlineStylesheets: 'always' },
  trailingSlash: 'never',
  security: {
    // Hashes for the scripts and styles Astro emits; no 'unsafe-inline' for scripts (PRD BE-07).
    // Inline style="" attributes (set by the components and the motion script) need the attribute rule.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
      ],
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
});
