import { expect, test } from '@playwright/test';

// /projects/stokpa: last of five projects, Next goes back to Eye-Sky.

test.describe('Project: Stokpa', () => {
  test('has one h1 with the story title and a title tag', async ({ page }) => {
    await page.goto('/projects/stokpa');
    await expect(page).toHaveTitle(/Stokpa/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Six in line, one cashier, low on milk.');
  });

  test('the back link goes to /works and the counter shows 5 of 5', async ({ page }) => {
    await page.goto('/projects/stokpa');
    const hero = page.locator('[data-doop-id="p4-hero"]');
    await expect(hero.getByRole('link', { name: /All works/ })).toHaveAttribute('href', '/works');
    await expect(hero).toContainText('Project 5 of 5');
    await expect(page.locator('[data-doop-id="p4-specs"] dt')).toHaveText([
      'Role',
      'Year',
      'Products',
      'Tools',
    ]);
  });

  test('tells the story in order: POS chapters, the interlude, ERP chapters, epilogue', async ({
    page,
  }) => {
    await page.goto('/projects/stokpa');
    await expect(page.locator('main h2')).toHaveText([
      'Before the first “hello”.',
      '“One latte, please.”',
      'Every latte drinks from the same milk.',
      '“Here or to go?” Then, pay.',
      'The register is only half of Stokpa.',
      'The cup leaves a trace.',
      'The office knows why.',
      'And the queue moves.',
    ]);
  });

  test('shows seven whole screens, each with a caption and three notes', async ({ page }) => {
    await page.goto('/projects/stokpa');
    const figures = page.locator('main figure.sk-screen');
    await expect(figures).toHaveCount(7);
    await expect(figures.locator('figcaption')).toHaveText([
      'Fig. 01 — The cashier screen as the shift opens',
      'Fig. 02 — Three items in the order, Rp 87.000',
      'Fig. 03 — The Cafe Latte recipe in the ERP',
      'Fig. 04 — Payment for the same order',
      'Fig. 05 — Stock movements, newest first',
      'Fig. 06 — One sale, opened from the sales list',
      'Fig. 07 — All eight ingredients and their balance',
    ]);
    await expect(page.locator('main ol.sk-notes')).toHaveCount(7);
    await expect(page.locator('main ol.sk-notes li')).toHaveCount(21);
  });

  test('chapter three shows the sum behind the estimate', async ({ page }) => {
    await page.goto('/projects/stokpa');
    const sum = page.locator('[data-doop-id="p4-stock"]');
    await expect(sum).toContainText('1.620 ml');
    await expect(sum).toContainText('180 ml');
    await expect(sum).toContainText('Estimasi 9 unit');
  });

  test('the epilogue has three stats and four tags', async ({ page }) => {
    await page.goto('/projects/stokpa');
    const outcome = page.locator('[data-doop-id="p4-outcome"]');
    await expect(outcome.locator('.sk-stats li')).toHaveCount(3);
    await expect(outcome.locator('.sk-tags li')).toHaveText([
      'Point of sale',
      'Mini ERP',
      'Recipes and stock',
      'Figma',
    ]);
  });

  test('the Next band links back to Eye-Sky and names it', async ({ page }) => {
    await page.goto('/projects/stokpa');
    const next = page.locator('[data-doop-id="p4-next"]');
    await expect(next).toHaveAttribute('href', '/projects/eye-sky');
    await expect(next).toContainText('Back to the start · 01 — 05');
    await expect(next).toContainText('Eye-Sky');
    await expect(next).toContainText('VIEW PROJECT');
  });

  test('the hero image has alt text, every image has size and alt', async ({ page }) => {
    await page.goto('/projects/stokpa');
    await expect(page.locator('[data-doop-id="p4-hero"] .sk-stage img')).toHaveAttribute(
      'alt',
      'Stokpa cashier app on a laptop',
    );
    for (const figure of await page.locator('main figure.sk-screen img').all()) {
      await expect(figure).not.toHaveAttribute('alt', '');
    }
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(15);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toHaveAttribute('width', /\d+/);
      await expect(img).toHaveAttribute('height', /\d+/);
      await expect(img).toHaveAttribute('alt', /.*/);
    }
  });

  test('zoomed details are for small screens only', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/projects/stokpa');
    await expect(page.locator('.sk-detail').first()).toBeVisible();
    await expect(page.locator('.sk-note-n').first()).toBeVisible();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('.sk-detail').first()).toBeHidden();
    await expect(page.locator('.sk-note-n').first()).toBeHidden();
  });

  test('does not scroll sideways at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/projects/stokpa');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
