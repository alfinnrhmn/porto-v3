import { expect, test } from '@playwright/test';

// /case-studies/kayra: second of four case studies, Next goes to Tripova.

test.describe('Case study: Kayra Furniture', () => {
  test('has one h1 with the story title and a title tag', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    await expect(page).toHaveTitle(/Kayra Furniture/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Let the chair do the talking.');
  });

  test('the back link goes to /works and the label shows the position', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    const hero = page.locator('[data-doop-id="cs2-hero"]');
    await expect(hero.getByRole('link', { name: /All works/ })).toHaveAttribute('href', '/works');
    await expect(hero).toContainText('Case study 2 of 4');
    await expect(hero.getByRole('link', { name: /Get in touch/ })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  test('tells the story in order: prologue, four chapters, epilogue', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    await expect(page.locator('main h2')).toHaveText([
      'Furniture is bought with the eyes first.',
      'The first screen gives the chairs almost all of the space.',
      'Four quiet details hold the room together.',
      'The colours were borrowed from the furniture.',
      'After the first look, a short walk through.',
      'What stayed off the screen matters most.',
    ]);
  });

  test('lists the four close-up notes, the four swatches and the six pages', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    await expect(page.locator('[data-doop-id="cs2-anatomy"] .note h3')).toHaveText([
      'A calm entrance',
      'A headline cut into the photograph',
      'A colour picker made of real chairs',
      'A closing line',
    ]);
    await expect(page.locator('[data-doop-id="cs2-style"] .swatches li')).toHaveCount(4);
    const stops = page.locator('[data-doop-id="cs2-map"] ol > li');
    await expect(stops).toHaveCount(6);
    await expect(stops.first()).toContainText('Home');
    await expect(stops.last()).toContainText('Cart');
  });

  test('the Next band links to Tripova and names it', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    const next = page.locator('[data-doop-id="next"]');
    await expect(next).toHaveAttribute('href', '/case-studies/tripova');
    await expect(next).toContainText('Next story · 3 of 4 · Tripova');
    await expect(next).toContainText('Start with the story, not the map.');
  });

  test('the hero image has alt text, every image has size and alt', async ({ page }) => {
    await page.goto('/case-studies/kayra');
    await expect(page.locator('[data-doop-id="cs2-shot"] img')).toHaveAttribute(
      'alt',
      'Kayra website on a laptop in a living room',
    );
    const images = page.locator('main img');
    const count = await images.count();
    expect(count).toBeGreaterThan(10);
    for (let i = 0; i < count; i++) {
      const img = images.nth(i);
      await expect(img).toHaveAttribute('width', /\d+/);
      await expect(img).toHaveAttribute('height', /\d+/);
      await expect(img).toHaveAttribute('alt', /.*/);
    }
  });

  test('shows the layout that matches the viewport (desktop two columns, mobile parts)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/case-studies/kayra');
    await expect(page.locator('[data-doop-id="cs2-fullpage"] .ky-d img').first()).toBeVisible();
    await expect(page.locator('[data-doop-id="cs2-fullpage"] .ky-m img').first()).toBeHidden();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('[data-doop-id="cs2-fullpage"] .ky-m img').first()).toBeVisible();
    await expect(page.locator('[data-doop-id="cs2-fullpage"] .ky-d img').first()).toBeHidden();
  });

  test('does not scroll sideways at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/case-studies/kayra');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
