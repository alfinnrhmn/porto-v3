import { expect, test } from '@playwright/test';
import { caseStudyPages, detailPages, projectPages } from './pages';

// E2E-05: the "next" chains. Case studies AF → Kayra → Tripova → Kopi Sorean → AF,
// projects Eye-Sky → Outsole.yk → Arunika → Kosu → Stokpa → Eye-Sky.
// The next link is the first link to a detail page in main that is not the page itself: Eye-Sky lists
// its next project first among the "More stories" cards, the others close with a band.
const nextLink = (page: import('@playwright/test').Page) =>
  page.locator('main a[href^="/case-studies/"], main a[href^="/projects/"]').first();

for (const [name, list] of [
  ['case studies', caseStudyPages],
  ['projects', projectPages],
] as const) {
  test(`E2E-05 the ${name} chain loops through every page and back`, async ({ page }) => {
    await page.goto(list[0].path);
    for (let i = 0; i < list.length; i++) {
      const here = list[i]!;
      const expected = list[(i + 1) % list.length]!;
      expect(new URL(page.url()).pathname).toBe(here.path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(nextLink(page)).toHaveAttribute('href', expected.path);
      await Promise.all([page.waitForURL(`**${expected.path}`), nextLink(page).click()]);
    }
    expect(new URL(page.url()).pathname).toBe(list[0].path);
  });
}

test('E2E-01 Home carousel → a project page → Next', async ({ page }) => {
  await page.goto('/');
  const open = page.locator('[data-works-carousel] .wk-panel.is-active a.wk-btn');
  await open.scrollIntoViewIfNeeded();
  await Promise.all([page.waitForURL('**/projects/**'), open.click()]);
  await expect(page.locator('h1')).toHaveCount(1);
  const here = new URL(page.url()).pathname;
  const expected = projectPages[(projectPages.findIndex((p) => p.path === here) + 1) % 5]!;
  await expect(nextLink(page)).toHaveAttribute('href', expected.path);
});

test.describe('every detail page', () => {
  for (const { path, h1 } of detailPages) {
    test(`${path}: one h1, All works → /works, Works is the current nav item`, async ({
      page,
      isMobile,
    }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      expect((await page.locator('h1').innerText()).replace(/\s+/g, ' ').trim()).toBe(h1);
      await expect(page.getByRole('link', { name: /All works/ }).first()).toHaveAttribute(
        'href',
        '/works',
      );
      if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
      const nav = page.getByRole('navigation', { name: isMobile ? 'Menu' : 'Main' });
      await expect(nav.getByRole('link', { name: 'Works' })).toHaveAttribute(
        'aria-current',
        'page',
      );
    });
  }
});

test.describe('reduced motion (E2E-06)', () => {
  test.use({ reducedMotion: 'reduce' });
  for (const { path } of detailPages) {
    test(`${path}: nothing is hidden`, async ({ page }) => {
      await page.addInitScript(
        () => ((window as unknown as { __rvForce: boolean }).__rvForce = true),
      );
      await page.goto(path);
      await expect(page.locator('html.rv')).toHaveCount(0);
      await expect(page.locator('[data-rv]')).toHaveCount(0);
      await expect(page.locator('h1')).toBeVisible();
    });
  }
});

test.describe('without JavaScript (E2E-07)', () => {
  test.use({ javaScriptEnabled: false });
  for (const path of ['/case-studies/kayra', '/projects/stokpa', '/projects/arunika']) {
    test(`${path} reads in full`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      const hidden = await page.evaluate(
        () =>
          [...document.querySelectorAll('main h2')].filter((h) => !(h as HTMLElement).offsetHeight)
            .length,
      );
      expect(hidden).toBe(0);
      await expect(nextLink(page)).toBeAttached();
      await expect(page.locator('footer')).toContainText('halofinnrm@gmail.com');
    });
  }
});
