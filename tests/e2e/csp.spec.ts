import { expect, test } from '@playwright/test';
import { detailPaths } from './pages';

// BE-07: the Content Security Policy must not break any page. A blocked script or style shows up as a
// `securitypolicyviolation` event; the real pages, with their scripts running, must produce none.
const pages = ['/', '/works', '/about', '/contact', '/no-such-page', ...detailPaths];

for (const path of pages) {
  test(`no CSP violations on ${path}`, async ({ page }, info) => {
    test.skip(info.project.name === 'tablet', 'covered by desktop and mobile');
    const violations: string[] = [];
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', (e) =>
        ((window as unknown as { __csp: string[] }).__csp ??= []).push(
          `${e.violatedDirective} ${e.blockedURI}`,
        ),
      );
    });
    page.on(
      'console',
      (m) => /content security policy/i.test(m.text()) && violations.push(m.text()),
    );
    await page.goto(path);
    // scroll through so lazy, motion and carousel code all run
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 700) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
    const events = await page.evaluate(
      () => (window as unknown as { __csp?: string[] }).__csp ?? [],
    );
    expect([...violations, ...events]).toEqual([]);
  });
}
