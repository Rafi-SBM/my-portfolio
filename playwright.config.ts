import { defineConfig, devices } from '@playwright/test';

const chromiumOverride = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }]]
    : [['list']],
  use: {
    baseURL: process.env.PORTFOLIO_BASE_URL || 'http://127.0.0.1:4173/my-portfolio/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node tests/serve-static.mjs',
    url: 'http://127.0.0.1:4173/my-portfolio/',
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: chromiumOverride ? { executablePath: chromiumOverride } : undefined,
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
    {
      name: 'mobile-chromium',
      use: {
        ...devices['Pixel 7'],
        launchOptions: chromiumOverride ? { executablePath: chromiumOverride } : undefined,
      },
    },
    {
      name: 'mobile-webkit',
      use: {
        ...devices['iPhone 14'],
      },
    },
  ],
});
