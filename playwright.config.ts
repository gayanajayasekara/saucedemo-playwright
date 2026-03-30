import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Where Playwright looks for test files
  testDir: './tests',

  // Run tests in parallel (faster)
  fullyParallel: true,

  // Retry failed tests once on CI, never locally
  retries: process.env.CI ? 1 : 0,

  // HTML report + terminal output
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    // All tests start from this URL
    baseURL: 'https://www.saucedemo.com',

    // Only capture these on failure
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    // Mobile viewports
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
});