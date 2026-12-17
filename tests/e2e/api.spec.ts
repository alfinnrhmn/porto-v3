import { request as httpRequest } from 'node:http';
import { expect, test } from '@playwright/test';

// Server-side checks through the real built server: PRD API-14, BE-05/07/10 and the method allowlist.
// They do not depend on the viewport, so they run once.
test.beforeEach(({ baseURL: _baseURL }, info) =>
  test.skip(info.project.name !== 'desktop', 'API checks run once'),
);

test.describe('health', () => {
  test('/healthz answers', async ({ request }) => {
    const health = await request.get('/healthz');
    expect(health.status()).toBe(200);
    expect(await health.json()).toEqual({ status: 'ok' });
  });
});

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
  for (const path of ['/', '/no-such-page', '/healthz']) {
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

test.describe('request methods', () => {
  test('the contact endpoint is gone: nothing accepts messages on the server', async ({
    request,
  }) => {
    expect((await request.post('/api/contact', { data: {} })).status()).toBe(405);
    expect((await request.get('/api/contact')).status()).toBe(404);
  });

  test('methods other than GET/HEAD/OPTIONS get 405 and the server survives TRACE', async ({
    request,
    baseURL,
  }) => {
    const url = new URL(baseURL!);
    // TRACE cannot be sent with fetch(): use a raw HTTP request (it used to crash the process)
    const status = await new Promise<number>((resolve, reject) => {
      const req = httpRequest(
        { host: url.hostname, port: url.port, method: 'TRACE', path: '/' },
        (res) => {
          res.resume();
          resolve(res.statusCode ?? 0);
        },
      );
      req.on('error', reject);
      req.end();
    });
    expect(status).toBe(405);
    expect((await request.delete('/')).status()).toBe(405);
    expect((await request.put('/')).status()).toBe(405);
    expect((await request.get('/healthz')).status()).toBe(200); // still alive
  });
});
