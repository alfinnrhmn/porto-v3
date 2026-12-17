import { expect, test } from '@playwright/test';

test('desktop/tablet show the pill nav, mobile shows the menu button', async ({ page }, info) => {
  await page.goto('/');
  const pill = page.getByRole('navigation', { name: 'Main' });
  const button = page.getByRole('button', { name: 'Open menu' });
  if (info.project.name === 'mobile') {
    await expect(pill).toBeHidden();
    await expect(button).toBeVisible();
    const box = await button.boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
  } else {
    await expect(pill).toBeVisible();
    await expect(button).toBeHidden();
    await expect(pill.getByRole('link')).toHaveText(['Works', 'About', 'Skills', 'Contact']);
  }
});

test.describe('mobile menu', () => {
  test.beforeEach(({ isMobile }) => test.skip(!isMobile, 'mobile only'));

  test('opens, focuses the first link and closes with Escape (focus returns)', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Open menu' });
    await button.click();
    await expect(page.getByRole('button', { name: 'Close menu' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    const menu = page.getByRole('navigation', { name: 'Menu' });
    await expect(menu).toBeVisible();
    await expect(menu.getByRole('link', { name: 'Works' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  });

  test('traps Tab inside the open menu', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('navigation', { name: 'Menu' });
    for (let i = 0; i < 3; i++) await page.keyboard.press('Tab');
    await expect(menu.getByRole('link', { name: 'Contact' })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(menu.getByRole('link', { name: 'Contact' })).toBeFocused();
  });

  test('closes on outside tap', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.mouse.click(40, 500);
    await expect(page.getByRole('navigation', { name: 'Menu' })).toBeHidden();
  });
});

test('skip link jumps to main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await skip.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('404 page links back Home', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await page.getByRole('link', { name: /Back to Home/ }).click();
  await expect(page).toHaveURL(/\/$/);
});
