import { expect, test } from '@playwright/test';

// Checks on the built site through the local preview (scripts/serve.mjs applies vercel.json like Vercel):
// security headers, caching, canonical/robots/sitemap, clean URLs. They do not depend on the viewport.
test.beforeEach(({ baseURL: _baseURL }, info) =>
  test.skip(info.project.name !== 'desktop', 'API checks run once'),
);

test.describe('CV download (FE-14)', () => {
  test('/cv.pdf is the real PDF, served with the right type', async ({ request }) => {
    const res = await request.get('/cv.pdf');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('application/pdf');
    const body = await res.body();
    expect(body.subarray(0, 5).toString()).toBe('%PDF-');
    expect(body.length).toBeGreaterThan(50_000);
  });
});

test.describe('API-14 response headers', () => {
  for (const path of ['/', '/about', '/no-such-page']) {
    test(`${path} has the security headers and does not leak the stack`, async ({ request }) => {
      const res = await request.get(path);
      const h = res.headers();
      expect(h['x-content-type-options']).toBe('nosniff');
      expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
      expect(h['permissions-policy']).toContain('camera=()');
      expect(h['x-frame-options']).toBe('DENY');
      expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
      expect(h['x-powered-by']).toBeUndefined();
      expect(h['server'] ?? '').not.toMatch(/\d/); // no version numbers
    });
  }

  test('pages: no unsafe-inline for scripts, HTML is revalidated, hashed assets are cached for a year', async ({
    request,
  }) => {
    const page = await request.get('/');
    const html = await page.text();
    const csp = [
      page.headers()['content-security-policy'] ?? '',
      html.match(/http-equiv="content-security-policy" content="([^"]*)"/i)?.[1] ?? '',
    ].join('; ');
    const scriptSrc = csp
      .split(';')
      .map((d) => d.trim())
      .filter((d) => d.startsWith('script-src'));
    expect(scriptSrc.length).toBeGreaterThan(0);
    for (const d of scriptSrc) expect(d).not.toContain("'unsafe-inline'");
    expect(page.headers()['cache-control']).toMatch(/max-age=0|no-cache|must-revalidate/);

    const asset = html.match(/(?:src|href)="(\/_astro\/[^"]+\.(?:js|css|woff2))"/)?.[1];
    expect(asset, 'a hashed asset is referenced').toBeTruthy();
    const res = await request.get(asset!);
    expect(res.headers()['cache-control']).toMatch(/max-age=31536000/);
  });
});

test.describe('canonical, robots and sitemap', () => {
  test('every page has one canonical on the configured site, with no trailing slash', async ({
    request,
  }) => {
    for (const path of ['/', '/about', '/works', '/contact', '/projects/arunika']) {
      const html = await (await request.get(path)).text();
      const href = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      expect(href, path).toBeTruthy();
      const url = new URL(href!);
      expect(url.pathname, path).toBe(path);
      expect(url.search + url.hash).toBe('');
      expect(url.protocol).toMatch(/^https?:$/);
    }
  });

  test('pages carry social-preview tags with an absolute image that exists', async ({
    request,
  }) => {
    for (const path of ['/', '/about', '/projects/arunika']) {
      const html = await (await request.get(path)).text();
      const meta = (name: string) =>
        html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1];
      expect(meta('og:title'), path).toBeTruthy();
      expect(meta('twitter:card')).toBe('summary_large_image');
      expect(meta('theme-color')).toBeTruthy();
      expect(new URL(meta('og:url')!).pathname).toBe(path);
      const image = new URL(meta('og:image')!);
      expect(image.pathname).toBe('/og.png');
      const res = await request.get(image.pathname);
      expect(res.status()).toBe(200);
      expect(res.headers()['content-type']).toContain('image/png');
    }
  });

  test('links that open a new tab say so for screen readers', async ({ request }) => {
    const html = await (await request.get('/contact')).text();
    const anchors = [...html.matchAll(/<a [^>]*target="_blank"[^>]*>[\s\S]*?<\/a>/g)].map(
      (m) => m[0],
    );
    expect(anchors.length).toBeGreaterThan(0);
    for (const a of anchors) expect(a).toContain('opens in a new tab');
  });

  test('the 404 page is noindex and answers 404', async ({ request }) => {
    const res = await request.get('/no-such-page');
    expect(res.status()).toBe(404);
    expect(await res.text()).toContain('<meta name="robots" content="noindex"');
  });

  test('robots.txt points at the sitemap and the sitemap lists all 13 pages on the same site', async ({
    request,
  }) => {
    const robots = await (await request.get('/robots.txt')).text();
    const sitemapUrl = robots.match(/^Sitemap: (.+)$/m)?.[1];
    expect(sitemapUrl).toMatch(/\/sitemap\.xml$/);
    const xml = await (await request.get('/sitemap.xml')).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
    expect(locs).toHaveLength(13);
    const origin = new URL(sitemapUrl!).origin;
    for (const loc of locs) expect(new URL(loc).origin).toBe(origin);
    expect(locs.some((l) => l.includes('404'))).toBe(false);
  });

  test('clean URLs: a trailing slash or .html redirects to the one address', async ({
    request,
  }) => {
    for (const path of ['/about/', '/about.html']) {
      const res = await request.get(path, { maxRedirects: 0 });
      expect(res.status(), path).toBe(308);
      expect(res.headers()['location']).toBe('/about');
    }
  });

  test('path traversal never leaves dist/', async ({ request }) => {
    for (const path of ['/..%2f..%2fpackage.json', '/%2e%2e/package.json', '/.env']) {
      const res = await request.get(path);
      expect([403, 404], path).toContain(res.status());
      expect(await res.text()).not.toContain('"name": "portfolio');
    }
  });
});
