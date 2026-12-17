import { defineConfig, devices } from '@playwright/test';
import * as os from 'node:os';

/**
 * Playwright configuration for the Demo Web Shop UI suite.
 * - Every run produces BOTH an Allure report (allure-results -> allure-report)
 *   and the built-in Playwright HTML report (playwright-report).
 * - A screenshot is attached to every test (pass or fail); step screenshots are
 *   attached explicitly from the specs as well.
 */
export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 10_000 },
  // Scenarios are independent, but run them one after another (Q1 -> Q2 -> Q3)
  // so the "all together" run is sequential and easy to follow in the reports.
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  forbidOnly: !!process.env.CI,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
        environmentInfo: {
          'Base URL': 'https://demowebshop.tricentis.com',
          Browser: 'Chromium',
          'OS': `${os.platform()} ${os.release()}`,
          'Node.js': process.version,
        },
      },
    ],
  ],
  use: {
    baseURL: 'https://demowebshop.tricentis.com',
    screenshot: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    viewport: { width: 1366, height: 768 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 768 } },
    },
  ],
});
