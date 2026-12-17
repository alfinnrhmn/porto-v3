import { expect, test } from '@playwright/test';

// /projects/eye-sky: poster hero, story, "More stories" cards and the Share button.

test.describe('Eye-Sky project page', () => {
  test('has one h1 with the title, a title tag and the All works link', async ({ page }) => {
    await page.goto('/projects/eye-sky');
    await expect(page).toHaveTitle('Eye-Sky — Project — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Is it okay to walk today?');
    await expect(page.getByRole('link', { name: 'All works' }).first()).toHaveAttribute(
      'href',
      '/works',
    );
  });

  test('the hero phones are described and every image has its size', async ({ page }) => {
    await page.goto('/projects/eye-sky');
    const hero = page.locator('[data-doop-id="eye-hero"]');
    await expect(hero.getByRole('img', { name: /Eye-Sky home screen/ })).toBeVisible();
    await expect(hero.getByRole('img', { name: /Eye-Sky air quality map/ })).toBeVisible();
    const missing = await page.evaluate(
      () =>
        [...document.images].filter(
          (img) =>
            !img.hasAttribute('alt') || !img.getAttribute('width') || !img.getAttribute('height'),
        ).length,
    );
    expect(missing).toBe(0);
  });

  test('tells the story in order: facts, prologue, doorstep, turn, drafts, epilogue', async ({
    page,
  }) => {
    await page.goto('/projects/eye-sky');
    const ids = await page
      .locator('main > section[data-doop-id]')
      .evaluateAll((sections) => sections.map((s) => s.getAttribute('data-doop-id')));
    expect(ids).toEqual([
      'eye-hero',
      'eye-facts',
      'eye-overview',
      'eye-story',
      'eye-decisions',
      'eye-process',
      'eye-outcome',
      'eye-more',
      'eye-cta',
    ]);
    await expect(page.locator('[data-doop-id="eye-facts"] dt')).toHaveText([
      'Role',
      'Timeline',
      'Context',
      'Tools',
    ]);
    await expect(page.locator('[data-doop-id="eye-decisions"] h3')).toHaveText([
      'See the day at a glance',
      'Turn numbers into advice',
      'Ask the neighbors',
    ]);
    await expect(page.getByRole('heading', { level: 2, name: 'The Drafts' })).toBeVisible();
  });

  test('"More stories" starts with the next project and links to the others', async ({ page }) => {
    await page.goto('/projects/eye-sky');
    const cards = page.locator('[data-doop-id="eye-more"] a.card');
    await expect(cards).toHaveCount(4);
    await expect(cards.first()).toHaveAttribute('href', '/projects/outsole-yk');
    await expect(cards.first()).toContainText('Outsole.yk');
    await expect(cards.nth(1)).toHaveAttribute('href', '/projects/arunika');
    await expect(cards.nth(2)).toHaveAttribute('href', '/projects/kosu');
    await expect(cards.nth(3)).toHaveAttribute('href', '/projects/stokpa');
    await expect(page.getByRole('link', { name: /View all works/ })).toHaveAttribute(
      'href',
      '/works',
    );
  });

  test('has no Like button and the contact banner links to /contact', async ({ page }) => {
    await page.goto('/projects/eye-sky');
    await expect(page.getByRole('button', { name: /like/i })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Start a Project/ })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  test('Share copies the link when the Web Share API is missing', async ({ context, page }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => undefined);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
    });
    await page.goto('/projects/eye-sky');
    const share = page.getByRole('button', { name: 'Share this project' });
    await expect(share).toBeVisible();
    await share.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-share-note]')).toHaveText('Link copied');
  });

  test('Share uses the Web Share API when the browser has it', async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __shared: unknown }).__shared = null;
      Object.defineProperty(navigator, 'share', {
        value: async (data: unknown) => {
          (window as unknown as { __shared: unknown }).__shared = data;
        },
        configurable: true,
      });
    });
    await page.goto('/projects/eye-sky');
    await page.getByRole('button', { name: 'Share this project' }).click();
    const shared = await page.evaluate(
      () => (window as unknown as { __shared: { url: string } }).__shared,
    );
    expect(shared.url).toContain('/projects/eye-sky');
  });

  test('does not scroll horizontally at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/projects/eye-sky');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
