import { expect, test } from '@playwright/test';

// /projects/kosu: the hero, the three roles' screens, the landing page slices and the Next band.

test.describe('Kosu project page', () => {
  test('has one h1 with the title, the back link and the hero anchors', async ({ page }) => {
    await page.goto('/projects/kosu');
    await expect(page).toHaveTitle('Kosu — Project — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('One house, three keys.');
    await expect(page.getByRole('link', { name: 'All works' })).toHaveAttribute('href', '/works');
    await expect(page.getByRole('link', { name: 'Explore the app' })).toHaveAttribute(
      'href',
      '#app',
    );
    await expect(page.getByRole('link', { name: 'See the landing page' })).toHaveAttribute(
      'href',
      '#landing',
    );
    await expect(page.locator('#app')).toHaveCount(1);
    await expect(page.locator('#landing')).toHaveCount(1);
  });

  test('shows the facts and the three phones of the hero with alt text', async ({ page }) => {
    await page.goto('/projects/kosu');
    await expect(page.locator('[data-doop-id="p2-band"] dt')).toHaveText([
      'UI/UX designer',
      'Year',
      'Platform',
      'Tools',
    ]);
    const hero = page.locator('[data-doop-id="p2-hero"]');
    await expect(hero.locator('.phones img')).toHaveCount(3);
    for (const img of await hero.locator('.phones img').all()) {
      await expect(img).toHaveAttribute('alt', /\S/);
    }
    await expect(page.getByAltText('Kosu app on two phones')).toHaveCount(1);
  });

  test('has an h2 per chapter and the three roles show four screens each', async ({ page }) => {
    await page.goto('/projects/kosu');
    await expect(page.locator('main h2')).toHaveText([
      'Which door is yours?',
      '“Who has paid, and who is late?”',
      'Five things before noon.',
      'One transfer, three screens.',
      'Next bill, no guessing.',
      'A front door for new owners.',
      'Rent day no longer needs a detective.',
      'Stokpa',
    ]);
    for (const id of ['owner', 'caretaker', 'resident']) {
      await expect(page.locator(`#${id} figure`), id).toHaveCount(4);
    }
  });

  test('every image has dimensions and the landing page slices have alt text', async ({ page }) => {
    await page.goto('/projects/kosu');
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('main img')]
        .filter((i) => !i.getAttribute('width') || !i.getAttribute('height'))
        .map((i) => i.getAttribute('src')),
    );
    expect(missing).toEqual([]);
    await expect(page.locator('#landing img[alt=""]')).toHaveCount(0);
  });

  test('the Next band leads to Stokpa', async ({ page }) => {
    await page.goto('/projects/kosu');
    const band = page.locator('[data-doop-id="p2-next"]');
    await expect(band).toContainText('Next story · 05 — 05');
    await expect(band.getByRole('link', { name: /View project Stokpa/i })).toHaveAttribute(
      'href',
      '/projects/stokpa',
    );
    await expect(band.getByRole('link', { name: 'Stokpa', exact: true })).toHaveAttribute(
      'href',
      '/projects/stokpa',
    );
  });

  test('does not scroll horizontally at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/projects/kosu');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
