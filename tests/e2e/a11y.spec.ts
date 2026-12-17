import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { detailPaths } from './pages';

const pages = [
  '/',
  '/works',
  '/about',
  '/contact',
  '/contact?sent=1',
  '/contact?error=rate_limited&retry=120',
  '/no-such-page',
  ...detailPaths,
];

for (const path of pages) {
  test(`axe: ${path} has no WCAG 2.2 AA violations`, async ({ page }) => {
    // entrance animations fade text in: axe would measure a half-transparent colour mid-way
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    // content-visibility skips off-screen sections, and axe cannot measure what is not rendered
    await page.evaluate(() =>
      document
        .querySelectorAll<HTMLElement>('*')
        .forEach((el) => (el.style.contentVisibility = 'visible')),
    );
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

test('axe: mobile menu open has no violations', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'menu button is mobile-only');
  await page.emulateMedia({ reducedMotion: 'reduce' }); // no half-faded text while the panel opens
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
});
