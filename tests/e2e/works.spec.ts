import { expect, test } from '@playwright/test';

// /works: 4 case studies + 5 projects, each linking to its detail route.

const caseStudies = [
  { href: '/case-studies/af-consulting', title: 'AF Consulting' },
  { href: '/case-studies/kayra', title: 'Kayra Furniture' },
  { href: '/case-studies/tripova', title: 'Tripova' },
  { href: '/case-studies/kopi-sorean', title: 'Kopi Sorean' },
];
const projects = [
  { href: '/projects/eye-sky', title: 'Eye-Sky' },
  { href: '/projects/outsole-yk', title: 'Outsole.yk' },
  { href: '/projects/arunika', title: 'Arunika' },
  { href: '/projects/kosu', title: 'Kosu' },
  { href: '/projects/stokpa', title: 'Stokpa' },
];

test.describe('Works', () => {
  test('has one h1, a title and the current nav item', async ({ page, isMobile }) => {
    await page.goto('/works');
    // on mobile the links live in the menu panel, which starts closed
    if (isMobile) await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page).toHaveTitle('Works — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Works');
    await expect(
      page
        .getByRole('navigation', { name: isMobile ? 'Menu' : 'Main' })
        .getByRole('link', { name: 'Works' }),
    ).toHaveAttribute('aria-current', 'page');
  });

  test('lists 4 case studies and 5 projects that link to the right routes', async ({ page }) => {
    await page.goto('/works');
    const cases = page.locator('[data-doop-id="case-studies"] a');
    await expect(cases).toHaveCount(4);
    for (const [i, c] of caseStudies.entries()) {
      await expect(cases.nth(i)).toHaveAttribute('href', c.href);
      await expect(cases.nth(i)).toContainText(c.title);
    }
    for (const p of projects) {
      const row = page.locator(`[data-doop-id="project-${p.href.split('/').pop()}"]`);
      await expect(row.getByRole('heading', { level: 3, name: p.title })).toBeVisible();
      await expect(row.getByRole('link', { name: /VIEW PROJECT/ })).toHaveAttribute('href', p.href);
    }
    await expect(page.locator('[data-doop-id^="project-"]')).toHaveCount(5);
  });

  test('the closing band links to the contact page', async ({ page }) => {
    await page.goto('/works');
    await expect(page.getByRole('link', { name: /Start a Project/ })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  test('a case study card is keyboard focusable', async ({ page }) => {
    await page.goto('/works');
    const first = page.locator('[data-doop-id="case-studies"] a').first();
    await first.focus();
    await expect(first).toBeFocused();
  });

  test('does not scroll horizontally at 390 px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/works');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
