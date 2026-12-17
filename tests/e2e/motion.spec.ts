import { expect, test } from '@playwright/test';

test('reduced motion: nothing is hidden or animated (FE-07)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => ((window as unknown as { __rvForce: boolean }).__rvForce = true));
  await page.goto('/');
  await expect(page.locator('html.rv')).toHaveCount(0);
  await expect(page.locator('[data-rv]')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('content is fully visible (FE-07/FE-16 baseline)', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Works' }).first()).toBeVisible();
    await expect(page.locator('footer')).toContainText('halofinnrm@gmail.com');
  });
});

test('motion forced on: reveals run and everything ends up visible', async ({ page }) => {
  await page.addInitScript(() => ((window as unknown as { __rvForce: boolean }).__rvForce = true));
  await page.goto('/');
  await expect(page.locator('html.rv')).toHaveCount(1);
  expect(await page.locator('[data-rv]').count()).toBeGreaterThan(0);
  // jump straight to the bottom: everything passed must be revealed (scroll catch-up)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.locator('[data-rv]:not(.rv-in)')).toHaveCount(0, { timeout: 8_000 });
  await expect(page.locator('h1')).toBeVisible();
});

test('first load: the preloader leaves and the card fan spreads to its angles', async ({
  page,
}) => {
  await page.addInitScript(() => ((window as unknown as { __rvForce: boolean }).__rvForce = true));
  await page.goto('/');
  // the headline is split into letters that rise as the preloader lifts
  await expect(page.locator('h1 .rv-c')).not.toHaveCount(0);
  await expect(page.locator('[data-preloader]')).toBeHidden({ timeout: 8_000 });
  const cards = page.locator('[data-fan-card]');
  await expect(cards).toHaveCount(4);
  await page.locator('[data-fan]').scrollIntoViewIfNeeded();
  for (const [index, angle] of ['-8deg', '-2.5deg', '2.5deg', '8deg'].entries()) {
    await expect(cards.nth(index)).toHaveCSS('opacity', '1', { timeout: 8_000 });
    await expect(cards.nth(index)).toHaveCSS('rotate', angle, { timeout: 8_000 });
  }
});

test('about slider: runs by itself, without a pause button, also after a manual move', async ({
  page,
}) => {
  await page.goto('/');
  const cards = page.locator('[data-pos]');
  const positions = () => cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-pos')));
  await cards.first().scrollIntoViewIfNeeded();
  const start = await positions();
  await expect.poll(positions, { timeout: 8_000 }).not.toEqual(start);
  await expect(
    page.locator('[data-carousel]').getByRole('button', { name: /pause|start/i }),
  ).toHaveCount(0);
  await page.locator('[data-slide][data-pos="right"]').dispatchEvent('click');
  const picked = await positions();
  await expect.poll(positions, { timeout: 8_000 }).not.toEqual(picked);
});

test('a late script leaves the headline alone once the preloader has lifted', async ({ page }) => {
  await page.addInitScript(() => ((window as unknown as { __rvForce: boolean }).__rvForce = true));
  await page.route('**/*.js', async (route) => {
    await new Promise((r) => setTimeout(r, 2500));
    await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('html.rv')).toHaveCount(1, { timeout: 10_000 });
  await expect(page.locator('h1 .rv-c')).toHaveCount(0);
  await expect(page.locator('h1')).toBeVisible();
});
