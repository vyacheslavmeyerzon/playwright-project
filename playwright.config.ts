import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Load environment variables from .env file
 */
dotenv.config();

/**
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /**
   * Maximum time one test can run for
   */
  timeout: Number(process.env.TIMEOUT) || 30 * 1000,

  /**
   * Test execution settings
   */
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : Number(process.env.WORKERS) || 4,

  /**
   * Reporter configuration
   */
  reporter: [
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
    ['json', { outputFile: 'reports/test-results.json' }],
    ['junit', { outputFile: 'reports/junit-results.xml' }],
    ['list'],
    // Uncomment for Allure reporting
    // ['allure-playwright', { outputFolder: 'allure-results' }],
  ],

  /**
   * Shared settings for all projects
   */
  use: {
    /**
     * Base URL to use in actions like `await page.goto('/')`
     */
    baseURL: process.env.BASE_URL || 'https://example.com',

    /**
     * Collect trace when retrying the failed test
     */
    trace: process.env.TRACE_ON_FAILURE === 'true' ? 'on-first-retry' : 'off',

    /**
     * Screenshot on failure
     */
    screenshot: process.env.SCREENSHOT_ON_FAILURE === 'true' ? 'only-on-failure' : 'off',

    /**
     * Video recording
     */
    video: process.env.VIDEO_ON_FAILURE === 'true' ? 'retain-on-failure' : 'off',

    /**
     * Maximum time each action such as `click()` can take
     */
    actionTimeout: 10 * 1000,

    /**
     * Maximum time for navigation
     */
    navigationTimeout: 30 * 1000,

    /**
     * Emulates `'prefers-colors-scheme'` media feature
     */
    colorScheme: 'light',

    /**
     * Browser context options
     */
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,

    /**
     * Slow down Playwright operations by the specified amount of milliseconds
     */
    launchOptions: {
      slowMo: Number(process.env.SLOW_MO) || 0,
    },
  },

  /**
   * Configure projects for major browsers
   */
  projects: [
    /**
     * Setup project for authentication
     */
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },

    /**
     * Desktop browsers
     */
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
      },
      dependencies: ['setup'],
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
      dependencies: ['setup'],
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
      dependencies: ['setup'],
    },

    /**
     * Mobile browsers
     */
    {
      name: 'mobile-chrome',
      use: {
        ...devices['Pixel 5'],
      },
      dependencies: ['setup'],
    },

    {
      name: 'mobile-safari',
      use: {
        ...devices['iPhone 13'],
      },
      dependencies: ['setup'],
    },

    /**
     * Tablet devices
     */
    {
      name: 'tablet-ipad',
      use: {
        ...devices['iPad Pro'],
      },
      dependencies: ['setup'],
    },

    /**
     * Branded browsers (commented out by default)
     */
    // {
    //   name: 'Microsoft Edge',
    //   use: {
    //     ...devices['Desktop Edge'],
    //     channel: 'msedge',
    //   },
    //   dependencies: ['setup'],
    // },

    // {
    //   name: 'Google Chrome',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     channel: 'chrome',
    //   },
    //   dependencies: ['setup'],
    // },
  ],

  /**
   * Global setup/teardown
   */
  globalSetup: path.join(__dirname, 'utils', 'global-setup.ts'),
  globalTeardown: path.join(__dirname, 'utils', 'global-teardown.ts'),

  /**
   * Web server configuration (for local development)
   * Uncomment and configure if you need to start a local dev server
   */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  //   timeout: 120 * 1000,
  // },

  /**
   * Expect configuration
   */
  expect: {
    /**
     * Maximum time expect() should wait for the condition to be met
     */
    timeout: 5 * 1000,

    toHaveScreenshot: {
      /**
       * Maximum pixel difference allowed in visual regression tests
       */
      maxDiffPixels: 100,
    },
  },
});
