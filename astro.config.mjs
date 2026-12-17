// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Hybrid: content pages are prerendered at build time; routes that export
// `prerender = false` (health checks, contact action) run on the Node server.
export default defineConfig({
  // One CSS file per page would block rendering; the pages are few and the CSS is small once gzipped.
  build: { inlineStylesheets: 'always' },
  site: 'https://example.com', // TODO(OQ-04): replace with the real domain
  adapter: node({ mode: 'standalone', staticHeaders: true }),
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
      // style="" attributes are set by the components and the motion script
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false },
});
