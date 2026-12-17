import { expect, test } from '@playwright/test';

// /case-studies/af-consulting: first of four case studies, Next goes to Kayra.

test.describe('Case study: AF Consulting', () => {
  test('has one h1 with the story title and a title tag', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    await expect(page).toHaveTitle(/AF Consulting/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('The day before the deadline.');
  });

  test('the back link goes to /works and the label shows the position', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    const hero = page.locator('[data-doop-id="cs1-hero"]');
    await expect(hero.getByRole('link', { name: /All works/ })).toHaveAttribute('href', '/works');
    await expect(hero).toContainText('Case study 1 of 4');
    await expect(hero.getByRole('link', { name: /Get in touch/ })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  test('tells the story in order: prologue, three chapters, epilogue', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    const headings = page.locator('main h2');
    await expect(headings).toHaveText([
      'People arrive here with a problem, not with curiosity.',
      'It looked the part.',
      'A building cannot answer a question.',
      'You may know the problem without knowing its name.',
      'A date and a face did more than a skyline.',
    ]);
    await expect(page.locator('[data-doop-id="cs1-brief"] dl dt')).toHaveText([
      'Role',
      'Type',
      'Audience',
      'Tools',
    ]);
  });

  test('the before/after table is a real table with five rows', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    const table = page.locator('[data-doop-id="cs1-versions"] table');
    await expect(table.locator('tbody tr')).toHaveCount(5);
    await expect(table.locator('thead th')).toHaveText(['Line by line', 'Before', 'After']);
  });

  test('has four service cards and four tags', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    await expect(page.locator('[data-doop-id="cs1-services"] h3')).toHaveCount(4);
    await expect(page.locator('[data-doop-id="cs1-takeaway"] .tag')).toHaveCount(4);
  });

  test('the Next band links to Kayra and names it', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    const next = page.locator('[data-doop-id="next"]');
    await expect(next).toHaveAttribute('href', '/case-studies/kayra');
    await expect(next).toContainText('Next story · 2 of 4 · Kayra Furniture');
    await expect(next).toContainText('Let the chair do the talking.');
  });

  test('the hero image has alt text, every image has size and alt', async ({ page }) => {
    await page.goto('/case-studies/af-consulting');
    await expect(page.locator('[data-doop-id="cs1-hero"] img')).toHaveAttribute(
      'alt',
      'AF Consulting website on a laptop held by two hands',
    );
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(8);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toHaveAttribute('width', /\d+/);
      await expect(img).toHaveAttribute('height', /\d+/);
      await expect(img).toHaveAttribute('alt', /.*/);
    }
    // the old hero must not be shown as a picture anywhere
    await expect(page.locator('main img[alt*="Kepastian pajak"]')).toHaveCount(0);
  });

  test('does not scroll sideways at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/case-studies/af-consulting');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
