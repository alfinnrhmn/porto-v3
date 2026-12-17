import { defineConfig } from '@playwright/test';

// Local runs use the installed Edge (no browser download); CI installs Chromium instead.
const channel = process.env.CI ? undefined : 'msedge';
const PORT = process.env.E2E_PORT ?? '4400';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // The Home page is heavy (carousel, many images); too many parallel browsers starve each other.
  workers: process.env.CI ? 2 : 3,
  timeout: 60_000,
  reporter: [['list']],
  use: { baseURL: `http://127.0.0.1:${PORT}`, channel, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
    },
  ],
  webServer: [
    {
      command: 'node scripts/serve.mjs',
      env: {
        HOST: '127.0.0.1',
        PORT,
        APP_ENV: 'test',
        LOG_LEVEL: 'warn',
      },
      url: `http://127.0.0.1:${PORT}/healthz`,
      reuseExistingServer: false,
      timeout: 30_000,
    },
  ],
});
