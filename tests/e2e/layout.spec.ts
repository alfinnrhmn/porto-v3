import { expect, test } from '@playwright/test';
import { detailPaths } from './pages';

// E2E-08 (PRD): no horizontal scroll from 320 to 1920 px.
const widths = [320, 390, 768, 1024, 1199, 1200, 1440, 1920];

for (const path of ['/', '/works', '/about', '/contact', '/no-such-page', ...detailPaths]) {
  test(`no horizontal scroll on ${path} at all widths`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'width sweep runs once');
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} @${width}`).toBeLessThanOrEqual(0);
    }
  });
}

test('page uses self-hosted fonts only (no third-party font requests)', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => {
    const host = new URL(r.url()).hostname;
    if (host !== '127.0.0.1') external.push(r.url());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  expect(external).toEqual([]);
  const loaded = await page.evaluate(() =>
    ['Bricolage Grotesque Variable', 'Inter Tight Variable', 'Instrument Serif'].map((f) =>
      document.fonts.check(`16px "${f}"`),
    ),
  );
  expect(loaded).toEqual([true, true, true]);
});

test('images are responsive WebP with explicit size', async ({ page }) => {
  await page.goto('/');
  const img = page.locator('figure img').first();
  await img.scrollIntoViewIfNeeded();
  await expect(img).toHaveAttribute('width', /\d+/);
  await expect(img).toHaveAttribute('height', /\d+/);
  await expect(img).toHaveAttribute('srcset', /\.webp/);
  await expect(img).toHaveAttribute('alt', /.+/);
  expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(
    true,
  );
});
