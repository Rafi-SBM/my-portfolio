import { defineConfig } from '@playwright/test';
import fs from 'node:fs';

const CHROMIUM_CANDIDATES = [
  process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  '/Users/rafi/Library/Caches/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-mac-arm64/chrome-headless-shell',
].filter((p): p is string => Boolean(p && fs.existsSync(p)));

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 0,
  use: {
    baseURL: process.env.PORTFOLIO_BASE_URL || 'http://127.0.0.1:4173/my-portfolio/',
    launchOptions: CHROMIUM_CANDIDATES[0]
      ? { executablePath: CHROMIUM_CANDIDATES[0] }
      : undefined,
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'node tests/serve-static.mjs',
    url: 'http://127.0.0.1:4173/my-portfolio/',
    reuseExistingServer: !process.env.CI,
    timeout: 15_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium' },
    },
  ],
});
