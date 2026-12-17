import { expect, test } from '@playwright/test';

// /case-studies/tripova (Doop frames KIDK7qEyV6 / 6zildMEHbW / nVnTIfUt_X).

test.describe('Case study: Tripova', () => {
  test('has one h1 with the story title and the back link goes to /works', async ({ page }) => {
    await page.goto('/case-studies/tripova');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(/Start with the story,\s*not the map\./);
    await expect(page.getByRole('link', { name: '← All works' })).toHaveAttribute('href', '/works');
    await expect(page.locator('[data-doop-id="cs3-hero"]')).toContainText('Case study 3 of 4');
  });

  test('tells the story in the design order', async ({ page }) => {
    await page.goto('/case-studies/tripova');
    for (const id of [
      'cs3-hero',
      'cs3-prologue',
      'cs3-fullpage',
      'cs3-who',
      'cs3-decisions',
      'cs3-path',
      'cs3-takeaway',
    ]) {
      await expect(page.locator(`[data-doop-id="${id}"]`), id).toHaveCount(1);
    }
    await expect(page.locator('[data-doop-id="cs3-who"] ol > li')).toHaveCount(5);
    await expect(page.locator('[data-doop-id="cs3-decisions"] ol > li')).toHaveCount(3);
    await expect(page.locator('[data-doop-id="cs3-path"] ol > li')).toHaveCount(5);
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(5);
    await expect(page.locator('[data-doop-id="cs3-path"] h2')).toHaveText(
      'From a question to a person.',
    );
  });

  test('the Next band links to Kopi Sorean', async ({ page }) => {
    await page.goto('/case-studies/tripova');
    const next = page.locator('[data-doop-id="next"]');
    await expect(next).toHaveAttribute('href', '/case-studies/kopi-sorean');
    await expect(next).toContainText('Next story · 4 of 4 · Kopi Sorean');
    await expect(next).toContainText('One tent, two kinds of customer.');
  });

  test('images have alt text and explicit size, and nothing scrolls sideways', async ({ page }) => {
    await page.goto('/case-studies/tripova');
    await expect(
      page.getByRole('img', { name: 'Tripova website on a laptop in soft window light' }),
    ).toBeVisible();
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(5);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img, `img ${i} width`).toHaveAttribute('width', /\d+/);
      await expect(img, `img ${i} height`).toHaveAttribute('height', /\d+/);
    }
    for (const name of [
      /Tripova home page, part 1/,
      /Tripova home page, part 2/,
      /Tripova package detail page/,
    ]) {
      await expect(page.getByRole('img', { name })).toHaveCount(1);
    }
  });

  test('has no horizontal scroll at 390', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/case-studies/tripova');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
