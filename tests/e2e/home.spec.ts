import { expect, test } from '@playwright/test';

// E2E-01 (PRD): Home → carousel → project detail link; plus the other interactive parts of Home.

const projects = [
  { href: '/projects/eye-sky', title: 'Eye-Sky' },
  { href: '/projects/outsole-yk', title: 'Outsole.yk' },
  { href: '/projects/arunika', title: 'Arunika' },
  { href: '/projects/kosu', title: 'Kosu' },
  { href: '/projects/stokpa', title: 'Stokpa' },
];

test.describe('Home', () => {
  test('has one h1 and the section anchors the nav links to', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Interfaces that');
    for (const id of ['hero', 'intro', 'works', 'skills', 'process', 'about-faq', 'cta']) {
      await expect(page.locator(`[data-doop-id="${id}"]`), id).toHaveCount(1);
    }
  });

  test('hero and CTA buttons point at real routes', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('link', { name: 'View Project', exact: true }).first(),
    ).toHaveAttribute('href', '/works');
    await expect(page.getByRole('link', { name: /Start a Project/ })).toHaveAttribute(
      'href',
      '/contact',
    );
    await expect(page.getByRole('link', { name: 'SEE MY PROCESS' })).toHaveAttribute(
      'href',
      '/#process',
    );
  });

  test('works carousel: dots, arrow keys and the detail link stay in sync', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' }); // no autoplay, instant rotation
    await page.goto('/');
    const carousel = page.locator('[data-works-carousel]');
    await carousel.scrollIntoViewIfNeeded();
    await expect(carousel).toHaveAttribute('aria-roledescription', 'carousel');
    await expect(carousel.locator('[data-wk-slide]')).toHaveCount(5);

    const dots = carousel.locator('[data-wk-dot]');
    await expect(dots.nth(0)).toHaveAttribute('aria-current', 'true');
    const activeLink = carousel.locator('.wk-panel.is-active a.wk-btn');
    await expect(activeLink).toHaveAttribute('href', projects[0].href);

    await dots.nth(2).click();
    await expect(dots.nth(2)).toHaveAttribute('aria-current', 'true');
    await expect(activeLink).toHaveAttribute('href', projects[2].href);
    await expect(carousel.locator('[data-wk-live]')).toContainText('Slide 3 of 5');

    await dots.nth(2).focus();
    await page.keyboard.press('ArrowRight');
    await expect(dots.nth(3)).toHaveAttribute('aria-current', 'true');
    await expect(activeLink).toHaveAttribute('href', projects[3].href);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(activeLink).toHaveAttribute('href', projects[1].href);

    // wrap around both ways
    await dots.nth(0).click();
    await dots.nth(0).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(activeLink).toHaveAttribute('href', projects[4].href);
  });

  test('works carousel runs by itself: no pause button, a picked dot does not stop it', async ({
    page,
  }) => {
    await page.goto('/');
    const carousel = page.locator('[data-works-carousel]');
    await carousel.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0); // keep the pointer off the carousel (hover pauses it)
    const dots = carousel.locator('[data-wk-dot]');
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true', { timeout: 10_000 });

    await expect(carousel.getByRole('button', { name: /pause|start/i })).toHaveCount(0);

    // after a manual pick it carries on once the pointer has left
    await dots.nth(3).click();
    await page.mouse.move(0, 0);
    await expect(dots.nth(4)).toHaveAttribute('aria-current', 'true', { timeout: 10_000 });

    // a keyboard user driving it is left alone
    await dots.nth(4).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(dots.nth(3)).toHaveAttribute('aria-current', 'true');
    await page.waitForTimeout(1_500);
    const before = await carousel.locator('.wk-panel.is-active a.wk-btn').getAttribute('href');
    await page.waitForTimeout(5_000);
    await expect(carousel.locator('.wk-panel.is-active a.wk-btn')).toHaveAttribute('href', before!);
  });

  test('FAQ: every question has an answer, the first one starts open', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('[data-doop-id="about-faq"] details');
    await expect(items).toHaveCount(6);
    await expect(items.first()).toHaveAttribute('open', '');
    await expect(items.first()).toContainText('Both. I design in Figma');
    for (const item of (await items.all()).slice(1)) {
      await expect(item).not.toHaveAttribute('open', '');
      await item.locator('summary').click();
      await expect(item.locator('.answer p').first()).toBeVisible();
      await expect(item.locator('.answer p').first()).not.toBeEmpty();
    }
    await expect(items.last().getByRole('link', { name: 'All works' })).toHaveAttribute(
      'href',
      '/works',
    );
  });

  test('footer shows the Home extras and the contact address', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toHaveAttribute('data-variant', 'home');
    await expect(footer.getByRole('link', { name: 'halofinnrm@gmail.com' })).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=halofinnrm%40gmail.com',
    );
  });
});

test.describe('Home without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('still readable: first project shown, all five projects linked', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const fallback = page.getByRole('navigation', { name: 'All projects' });
    await expect(fallback.getByRole('link')).toHaveCount(5);
    await expect(page.locator('.wk-panel').first()).toBeVisible();
  });
});
