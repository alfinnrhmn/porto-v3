import { expect, test } from '@playwright/test';

// About page: heading, Journey from the content collection, CV link and no overflow (PRD FE-02, FE-14).

const journey = [
  { title: 'UI/UX & Web Dev Intern', org: 'FOLKASTUDIO', dates: 'Aug 2026 — Feb 2027' },
  { title: 'UI/UX & Web Dev Intern', org: 'Vinix 7 Internship', dates: 'Feb — Jun 2026' },
  {
    title: 'UI/UX Designer (Freelance)',
    org: 'Produktif.dev',
    dates: 'Dec 2025 — Present',
  },
  { title: 'PESONA UTDI Committee', org: 'Publication division', dates: 'Sep 2025' },
  { title: 'UI/UX Mentor', org: 'Study Club, UKM IK', dates: '2025 — 2026' },
  { title: 'Informatics Student', org: 'UTDI University', dates: '2023 — Present' },
];

test.describe('About', () => {
  test('has one h1 and the section roots', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveTitle('About — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('About');
    for (const id of ['about-hero', 'journey', 'core-skills', 'contact-band']) {
      await expect(page.locator(`[data-doop-id="${id}"]`), id).toHaveCount(1);
    }
    // the desktop pill and the mobile menu both mark the current page
    await expect(page.locator('header.top a[aria-current="page"]')).toHaveText(['About', 'About']);
  });

  test('Journey lists the 6 entries newest first, FOLKASTUDIO first and current', async ({
    page,
  }) => {
    await page.goto('/about');
    const rows = page.locator('[data-doop-id="journey"] ol > li');
    await expect(rows).toHaveCount(6);
    for (const [i, entry] of journey.entries()) {
      const row = rows.nth(i);
      await expect(row.locator('h3')).toHaveText(entry.title);
      await expect(row).toContainText(entry.org);
      await expect(row).toContainText(entry.dates);
    }
    await expect(rows.first()).toContainText('FOLKASTUDIO');
    await expect(rows.first()).toHaveAttribute('aria-current', 'true');
    await expect(rows.first().locator('h3')).toHaveCSS('font-weight', '700');
    await expect(rows.nth(1)).not.toHaveAttribute('aria-current', /.*/);
  });

  test('CV and contact links point at real targets', async ({ page }) => {
    await page.goto('/about');
    const cv = page.getByRole('link', { name: /Download CV/i });
    // The desktop frame drops the header-row link and keeps the button.
    const desktop = (page.viewportSize()?.width ?? 0) >= 1200;
    await expect(cv).toHaveCount(desktop ? 1 : 2);
    for (const link of await cv.all()) {
      await expect(link).toHaveAttribute('href', '/cv.pdf');
      await expect(link).toHaveAttribute('download', /CV\.pdf$/);
    }
    await expect(page.getByRole('link', { name: 'LET’S WORK' })).toHaveAttribute(
      'href',
      '/contact',
    );
    await expect(page.getByRole('link', { name: /Start a Project/ })).toHaveAttribute(
      'href',
      '/contact',
    );
  });

  test('shows the eight tools and the three skills', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('[data-doop-id="core-skills"] h3')).toHaveText([
      'UI/UX Design',
      'Development',
      'Mentoring',
      'Tools I work with',
      'What drives the work',
    ]);
    await expect(page.locator('[data-doop-id="core-skills"] ul').last().locator('li')).toHaveCount(
      8,
    );
  });

  test('no horizontal scroll at 390 / 768 / 1440', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'width sweep runs once');
    for (const width of [320, 390, 768, 1024, 1199, 1200, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/about');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `/about @${width}`).toBeLessThanOrEqual(0);
    }
  });
});
