import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();
export default defineConfig({
  testDir: './src/tests',
  fullyParallel: true,
  retries: 0,
  timeout: 30_000,
  expect: { timeout: 5000 },
  reporter: 'allure-playwright',
  use: {
    baseURL: process.env['BASE_URL'] || 'https://api.github.com',
    // browserName: 'chromium',
    // channel: 'chrome',
    extraHTTPHeaders: {
      'Accept': 'application/vnd.github+json'
    },
    userAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/121.0.0.0 Safari/537.36',
  
    headless: true,
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure', 
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ]
});
