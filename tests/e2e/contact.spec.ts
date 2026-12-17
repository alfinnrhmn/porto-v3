import { expect, test, type Page } from '@playwright/test';

// /contact UI (PRD FE-09, FE-10, FE-16, E2E-02): inline validation, the Gmail / mailto: hand-off, no-JS form.
// The form sends nothing to a server: it opens Gmail (or the email app) with the message prefilled.

const valid = {
  name: 'Jane Cooper',
  email: 'jane@company.com',
  message: 'A product for dog walkers, launching in March.',
};

async function fill(page: Page, values = valid) {
  await page.getByLabel('Your name').fill(values.name);
  await page.getByLabel('Email', { exact: true }).fill(values.email);
  await page.getByLabel('Message').fill(values.message);
}

/** Reads the prefilled message out of the "Open in Gmail" and "Open my email app" links. */
async function mailLinks(page: Page) {
  const gmail = new URL(
    (await status(page)
      .getByRole('link', { name: /open in gmail/i })
      .getAttribute('href'))!,
  );
  const app = new URL(
    (await status(page)
      .getByRole('link', { name: /open my email app/i })
      .getAttribute('href'))!,
  );
  return {
    gmail: {
      host: gmail.host,
      to: gmail.searchParams.get('to'),
      subject: gmail.searchParams.get('su')!,
      body: gmail.searchParams.get('body')!,
    },
    app: {
      to: decodeURIComponent(app.pathname),
      subject: app.searchParams.get('subject')!,
      body: app.searchParams.get('body')!,
    },
  };
}

const send = (page: Page) => page.getByRole('button', { name: /send message/i });
const status = (page: Page) => page.getByRole('status');

test.describe('Contact page', () => {
  test('has one h1, contact links and a form that works without JavaScript', async ({ page }) => {
    await page.goto('/contact');
    await expect(page).toHaveTitle('Contact — Alfin Rahman');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveText('Contact');
    await expect(page.locator('[data-doop-id="contact-hero"]')).toHaveCount(1);

    const main = page.locator('main');
    await expect(main.getByRole('link', { name: /halofinnrm@gmail.com/ })).toHaveAttribute(
      'href',
      'https://mail.google.com/mail/?view=cm&fs=1&to=halofinnrm%40gmail.com',
    );
    for (const [name, href] of [
      ['LinkedIn', 'https://linkedin.com/in/alfisyahrir'],
      ['GitHub', 'https://github.com/alfinnrhmn'],
    ]) {
      const link = main.getByRole('link', { name: new RegExp(name) });
      await expect(link).toHaveAttribute('href', href);
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const form = page.locator('form#contact-form');
    await expect(form).toHaveAttribute('method', /post/i);
    await expect(form).toHaveAttribute('action', 'mailto:halofinnrm@gmail.com');
    await expect(form).toHaveAttribute('enctype', 'text/plain');
    await expect(form).toHaveAttribute('novalidate', '');
    await expect(form.locator('input[name="website"]')).toHaveCount(0); // no honeypot: nothing to spam
    // the need choices carry the shared values
    await expect(form.locator('input[name="need"]')).toHaveCount(3);
    await expect(form.locator('input[name="need"]').first()).toBeChecked();
    expect(
      await form
        .locator('input[name="need"]')
        .evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value)),
    ).toEqual(['ui_ux_design', 'front_end', 'collaboration']);
  });

  test('invalid input shows inline errors and opens no email', async ({ page }) => {
    await page.goto('/contact');
    await send(page).click();

    const name = page.getByLabel('Your name');
    const email = page.getByLabel('Email', { exact: true });
    const message = page.getByLabel('Message');
    for (const field of [name, email, message])
      await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(name).toBeFocused();
    await expect(page.locator('#cf-name-err')).toContainText('Please enter your name');
    await expect(name).toHaveAttribute('aria-describedby', /cf-name-err/);
    await expect(page.locator('#cf-email-err')).toContainText('valid email');
    await expect(page.locator('#cf-message-err')).toContainText('at least 10 characters');

    // fixing a field clears its error as you type; focus goes to the next invalid one on submit
    await name.fill('Jane Cooper');
    await expect(name).not.toHaveAttribute('aria-invalid', 'true');
    await email.fill('not-an-email');
    await send(page).click();
    await expect(email).toBeFocused();
    await expect(page.locator('#cf-email-err')).toContainText('valid email');
    await expect(status(page).getByRole('link')).toHaveCount(0);
  });

  test('message counter follows the text', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('[data-count]')).toHaveText('0 / 2000');
    await page.getByLabel('Message').fill('hello there');
    await expect(page.locator('[data-count]')).toHaveText('11 / 2000');
  });

  test('success: prefills the email, keeps the values and moves focus to the status', async ({
    page,
  }) => {
    await page.goto('/contact');
    await fill(page);
    await page.getByRole('radio', { name: 'Front-end' }).check({ force: true });
    await send(page).click();

    await expect(status(page)).toContainText('Gmail should open');
    await expect(status(page)).toBeFocused();
    const mail = await mailLinks(page);
    expect(mail.gmail.host).toBe('mail.google.com');
    expect(mail.gmail.to).toBe('halofinnrm@gmail.com');
    expect(mail.gmail.subject).toBe('Portfolio: Jane Cooper (Front-end development)');
    expect(mail.gmail.body).toContain(valid.message);
    expect(mail.gmail.body).toContain(valid.email);
    expect(mail.app.to).toBe('halofinnrm@gmail.com');
    expect(mail.app.subject).toBe(mail.gmail.subject);
    expect(mail.app.body).toContain(valid.message);
    // nothing is lost if no email app opens
    await expect(page.getByLabel('Your name')).toHaveValue(valid.name);
    await expect(page.getByLabel('Message')).toHaveValue(valid.message);
    await expect(send(page)).toBeEnabled();
  });

  test('submitting opens Gmail compose in a new tab', async ({ page, context }) => {
    await context.route('https://mail.google.com/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<p>gmail</p>' }),
    );
    await page.goto('/contact');
    await fill(page);
    const popup = context.waitForEvent('page');
    await send(page).click();
    const tab = await popup;
    expect(tab.url()).toContain('mail.google.com');
    await tab.close();
  });

  test('the message makes no request to the server', async ({ page }) => {
    const posts: string[] = [];
    page.on('request', (r) => r.method() === 'POST' && posts.push(r.url()));
    await page.goto('/contact');
    await fill(page);
    await send(page).click();
    await expect(status(page)).toContainText('Gmail should open');
    expect(posts).toEqual([]);
  });

  test('keyboard only: Tab through the fields and submit with Enter', async ({ page }, info) => {
    test.skip(info.project.name === 'mobile', 'keyboard flow runs on desktop and tablet');
    await page.goto('/contact');
    await page.getByLabel('Your name').focus();
    await page.keyboard.type('Jane Cooper');
    await page.keyboard.press('Tab');
    await page.keyboard.type('jane@company.com');
    await page.keyboard.press('Tab'); // the checked "need" radio
    await page.keyboard.press('ArrowRight'); // arrow keys move through the choices
    await expect(page.getByRole('radio', { name: 'Front-end' })).toBeChecked();
    await page.keyboard.press('Tab');
    await page.keyboard.type('Keyboard only message, ten characters or more.');
    await page.keyboard.press('Tab'); // next stop is the button
    await expect(send(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(status(page)).toContainText('Gmail should open');
    const mail = await mailLinks(page);
    expect(mail.gmail.subject).toContain('Front-end development');
    expect(mail.gmail.body).toContain('jane@company.com');
  });

  test('no horizontal scroll at 390', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/contact');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe('Contact page without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the form is a plain mailto: form and the status area starts empty', async ({ page }) => {
    await page.goto('/contact');
    await expect(page.locator('form#contact-form')).toHaveAttribute(
      'action',
      'mailto:halofinnrm@gmail.com',
    );
    await expect(send(page)).toBeVisible();
    await expect(status(page)).toBeEmpty();
  });
});
