import { expect, test } from '@playwright/test';

// /projects/outsole-yk: laptop hero, three chapters with order tickets and screens, Fig. 04 phones
// and the Arunika band.

test.describe('Outsole.yk project page', () => {
  test('has one h1 with the question, a title tag and the All works link', async ({ page }) => {
    await page.goto('/projects/outsole-yk');
    await expect(page).toHaveTitle('Outsole.yk — Project — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('“Are my shoes done yet?”');
    await expect(page.getByRole('link', { name: 'All works' })).toHaveAttribute('href', '/works');
  });

  test('the laptop and the Fig. 04 phones are described and every image has its size', async ({
    page,
  }) => {
    await page.goto('/projects/outsole-yk');
    await expect(
      page.locator('[data-doop-id="p1-hero"]').getByRole('img', { name: /website on a laptop/ }),
    ).toBeVisible();
    const phones = page.locator('[data-doop-id="p1-mobile"] img');
    await expect(phones).toHaveCount(3);
    await expect(phones.nth(0)).toHaveAttribute('alt', /tracking/);
    await expect(phones.nth(1)).toHaveAttribute('alt', /landing page/);
    await expect(phones.nth(2)).toHaveAttribute('alt', /e-receipt/);
    const missing = await page.evaluate(
      () =>
        [...document.images].filter(
          (img) =>
            !img.hasAttribute('alt') || !img.getAttribute('width') || !img.getAttribute('height'),
        ).length,
    );
    expect(missing).toBe(0);
  });

  test('tells the story in order with one order ticket and two screens per chapter', async ({
    page,
  }) => {
    await page.goto('/projects/outsole-yk');
    const ids = await page
      .locator('main > section[data-doop-id]')
      .evaluateAll((sections) => sections.map((s) => s.getAttribute('data-doop-id')));
    expect(ids).toEqual([
      'p1-hero',
      'p1-meta',
      'p1-prologue',
      'p1-bento',
      'p1-roles',
      'p1-quote',
      'p1-journey',
      'p1-mobile',
      'p1-outcome',
      'p1-next',
    ]);
    await expect(page.locator('[data-doop-id="p1-meta"] dt')).toHaveText([
      'Role',
      'Year',
      'Scope',
      'Tools',
    ]);
    for (const id of ['p1-bento', 'p1-roles', 'p1-journey']) {
      const chapter = page.locator(`[data-doop-id="${id}"]`);
      await expect(chapter.locator('h2')).toHaveCount(1);
      await expect(chapter.locator('.ticket li[aria-current="step"]')).toHaveCount(1);
      await expect(chapter.locator('.stage img')).toHaveCount(2);
      await expect(chapter.locator('figcaption')).toHaveText(/^Fig\. 0[1-3] — /);
    }
    await expect(page.getByText('Order #OYK-8K2L9M-Z1')).toHaveCount(3);
    await expect(page.locator('[data-doop-id="p1-quote"]')).toContainText('Just the answer.');
  });

  test('the band at the end links to Arunika', async ({ page }) => {
    await page.goto('/projects/outsole-yk');
    const link = page.locator('[data-doop-id="p1-next"]').getByRole('link', { name: /Arunika/ });
    await expect(link).toHaveAttribute('href', '/projects/arunika');
    await expect(page.locator('[data-doop-id="p1-next"] h2')).toHaveText('Arunika');
  });

  test('does not scroll sideways at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/projects/outsole-yk');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
