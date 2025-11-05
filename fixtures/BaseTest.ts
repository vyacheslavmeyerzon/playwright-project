import { test as base } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * BaseTest type - extend this with custom fixtures
 */
export type BaseTestFixtures = {
  testInfo: {
    testName: string;
    projectName: string;
    startTime: Date;
  };
};

/**
 * Base test with common setup and teardown
 * Extend this test for custom fixtures
 */
export const baseTest = base.extend<BaseTestFixtures>({
  testInfo: async ({ }, use, testInfo) => {
    const info = {
      testName: testInfo.title,
      projectName: testInfo.project.name,
      startTime: new Date(),
    };

    logger.info(`Starting test: ${info.testName} [${info.projectName}]`);

    await use(info);

    const duration = Date.now() - info.startTime.getTime();
    logger.info(`Completed test: ${info.testName} - Duration: ${duration}ms - Status: ${testInfo.status}`);
  },

  page: async ({ page }, use, testInfo) => {
    // Setup: Add any page-level configuration here
    page.setDefaultTimeout(30000);
    page.setDefaultNavigationTimeout(30000);

    // Log console messages
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        logger.error(`Browser console error: ${msg.text()}`);
      }
    });

    // Log page errors
    page.on('pageerror', (error) => {
      logger.error(`Page error: ${error.message}`);
    });

    // Log failed requests
    page.on('requestfailed', (request) => {
      logger.warn(`Request failed: ${request.url()} - ${request.failure()?.errorText}`);
    });

    await use(page);

    // Teardown: Capture screenshot on failure
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = testInfo.outputPath(`failure-${Date.now()}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      logger.error(`Test failed. Screenshot saved to: ${screenshotPath}`);
    }
  },
});
