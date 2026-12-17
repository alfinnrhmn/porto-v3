import { expect, test } from '@playwright/test';

// /projects/arunika: hero that stays while a glass sheet slides over it, six chapters of real
// website captures, a swipe strip on mobile, and the Next band (Kosu).

const route = '/projects/arunika';

test.describe('Arunika project page', () => {
  test('has one h1 with the headline and links back to all works', async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText(/^One photo,\s*“shall we go\?”$/);
    await expect(page.getByRole('link', { name: /All works/ })).toHaveAttribute('href', '/works');
    await expect(page.getByText('Arunika · Project 3 of 5')).toBeVisible();
  });

  test('hero buttons jump to the website and booking chapters', async ({ page }) => {
    await page.goto(route);
    await expect(page.getByRole('link', { name: /Explore the website/ })).toHaveAttribute(
      'href',
      '#website',
    );
    await expect(page.getByRole('link', { name: 'See the booking flow' })).toHaveAttribute(
      'href',
      '#booking',
    );
    await expect(page.locator('#website')).toHaveCount(1);
    await expect(page.locator('#booking')).toHaveCount(1);
  });

  test('tells the story in order: prologue, six chapters, epilogue', async ({ page }) => {
    await page.goto(route);
    const h2 = page.locator('main h2');
    const titles = (await h2.allTextContents()).map((t) => t.replace(/\s+/g, ' ').trim());
    expect(titles).toEqual([
      'The place comes first.',
      'A feeling, before a date.',
      'Now the numbers, nothing hidden.',
      'What a traveller can count on.',
      'A bed, and the neighbours.',
      'Four steps to a seat.',
      'Or a trip nobody else joins.',
      'The whole page, top to bottom.',
      'Close the tab, and you are already halfway.',
      'Kosu',
    ]);
    await expect(page.locator('[data-doop-id="p3-story"]')).toContainText(
      'A photo of Bromo lands in the chat',
    );
    await expect(page.locator('[data-doop-id="p3-facts"] dt')).toHaveText([
      'UI/UX designer',
      'Year',
      'Platform',
      'Tools',
    ]);
  });

  test('every image has dimensions and the screens have a description', async ({ page }) => {
    await page.goto(route);
    const bad = await page.evaluate(() =>
      [...document.images]
        .filter((img) => !img.hasAttribute('width') || !img.hasAttribute('height'))
        .map((img) => img.currentSrc),
    );
    expect(bad).toEqual([]);
    await expect(page.locator('.mockup')).toHaveAttribute('alt', /laptop held up against the sky/);
    // screens of the real site: 14 captures + three/four homepage slices, all described (the
    // Kosu preview in the Next band is decorative: its link names the project)
    const screens = page.locator('main figure img');
    expect(await screens.count()).toBeGreaterThanOrEqual(14 + 3);
    for (const img of await screens.all()) {
      await expect(img).toHaveAttribute('alt', /\S/);
    }
  });

  test('Next band points at Kosu', async ({ page }) => {
    await page.goto(route);
    const next = page.locator('[data-doop-id="p3-next"]');
    await expect(next).toContainText('Next story · 04 — 05');
    await expect(next).toContainText('One house, three keys.');
    const link = next.getByRole('link', { name: /VIEW PROJECT/ });
    await expect(link).toHaveAttribute('href', '/projects/kosu');
    await expect(link).toContainText('Kosu');
  });

  test('the hero stays put while the glass sheet covers it (desktop)', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile || (page.viewportSize()?.width ?? 0) < 1200, 'desktop frame only');
    await page.goto(route);
    const hero = page.locator('[data-doop-id="p3-hero"]');
    const glass = page.locator('.glass');
    await expect(hero).toHaveCSS('position', 'sticky');
    const heroBox = await hero.boundingBox();
    expect(heroBox?.height).toBeGreaterThanOrEqual(820);
    // the hero is one screen tall at 1440x900
    expect(Math.abs((heroBox?.height ?? 0) - 900)).toBeLessThanOrEqual(2);
    // the glass overlaps the bottom 100 px of the photo
    const before = await glass.boundingBox();
    expect(before!.y).toBeLessThan(heroBox!.height - 90);
    await page.evaluate(() => window.scrollTo(0, 500));
    await expect.poll(async () => (await hero.boundingBox())!.y).toBe(0);
    const after = await glass.boundingBox();
    expect(after!.y).toBeLessThan(before!.y);
  });

  test('without motion the hero is a plain section', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(route);
    await expect(page.locator('[data-doop-id="p3-hero"]')).toHaveCSS('position', 'relative');
  });

  test('mobile: booking steps are a swipe strip that follows the scroll', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'mobile frame only');
    await page.goto(route);
    const strip = page.getByRole('group', { name: 'Booking in four steps' });
    await strip.scrollIntoViewIfNeeded();
    await expect(strip.locator('figure')).toHaveCount(4);
    const status = page.locator('[data-swipe][data-unit="Step"]');
    await expect(status).toHaveText('Swipe · Step 1 of 4');
    await strip.evaluate((el) => el.scrollTo({ left: el.scrollWidth, behavior: 'instant' }));
    await expect(status).toHaveText('Swipe · Step 4 of 4');
  });

  test('does not scroll horizontally at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
