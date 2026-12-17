import { expect, test } from '@playwright/test';

// /case-studies/kopi-sorean (Doop frames j6_4oslygX / fvdcNSNWT6 / ceqrmtHoe0).

test.describe('Case study: Kopi Sorean', () => {
  test('has one h1 with the story title and the back link goes to /works', async ({ page }) => {
    await page.goto('/case-studies/kopi-sorean');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(/One tent,\s*two kinds of customer\./);
    await expect(page.getByRole('link', { name: '← All works' })).toHaveAttribute('href', '/works');
    await expect(page.locator('[data-doop-id="cs4-hero"]')).toContainText('Case study 4 of 4');
  });

  test('tells the story in the design order', async ({ page }) => {
    await page.goto('/case-studies/kopi-sorean');
    for (const id of [
      'cs4-hero',
      'cs4-brief',
      'cs4-home',
      'cs4-paths',
      'cs4-page',
      'cs4-takeaway',
    ]) {
      await expect(page.locator(`[data-doop-id="${id}"]`), id).toHaveCount(1);
    }
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(5);
    await expect(page.locator('[data-doop-id="cs4-paths"] ol.steps')).toHaveCount(2);
  });

  test('every note sits in the list of the design slice it explains', async ({ page }) => {
    await page.goto('/case-studies/kopi-sorean');
    await expect(page.locator('.annot-first .note')).toHaveCount(4);
    // desktop page: three slices, notes 01-04, 05-07, 08-10
    await expect(page.locator('.annot-page .notes[data-part="0"] .note')).toHaveCount(4);
    await expect(page.locator('.annot-page .notes[data-part="1"] .note')).toHaveCount(3);
    await expect(page.locator('.annot-page .notes[data-part="2"] .note')).toHaveCount(3);
    await expect(page.locator('.annot-phones .note')).toHaveCount(10);
  });

  test('desktop notes stay level with their part and beside the design', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/case-studies/kopi-sorean');
    const piece = await page.locator('.annot-page .piece[data-part="1"]').boundingBox();
    const notes = page.locator('.annot-page .notes[data-part="1"] .note');
    expect(piece).not.toBeNull();
    for (let i = 0; i < 3; i++) {
      const box = await notes.nth(i).boundingBox();
      expect(box, `note ${i}`).not.toBeNull();
      expect(box!.y).toBeGreaterThanOrEqual(piece!.y);
      expect(box!.y).toBeLessThanOrEqual(piece!.y + piece!.height);
      const beside = box!.x + box!.width <= piece!.x || box!.x >= piece!.x + piece!.width;
      expect(beside, `note ${i} is beside the design`).toBe(true);
    }
  });

  test('the Next band links back to the first story', async ({ page }) => {
    await page.goto('/case-studies/kopi-sorean');
    const next = page.locator('[data-doop-id="next"]');
    await expect(next).toHaveAttribute('href', '/case-studies/af-consulting');
    await expect(next).toContainText('Back to the first story · 1 of 4 · AF Consulting');
  });

  test('images have alt text and explicit size', async ({ page }) => {
    await page.goto('/case-studies/kopi-sorean');
    await expect(page.getByRole('img', { name: 'Kopi Sorean mobile screens' })).toBeVisible();
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(8);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img, `img ${i} width`).toHaveAttribute('width', /\d+/);
      await expect(img, `img ${i} height`).toHaveAttribute('height', /\d+/);
    }
  });

  for (const width of [390, 768]) {
    test(`has no horizontal scroll at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/case-studies/kopi-sorean');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});
