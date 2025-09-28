import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  use: {
    baseURL: process.env.BASE_URL || 'https://www.lambdatest.com/selenium-playground',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chrome-windows',
      use: { browserName: 'chromium', channel: 'chrome' },
    },
    {
      name: 'firefox-linux',
      use: { browserName: 'firefox' },
    },
  ],
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
});
