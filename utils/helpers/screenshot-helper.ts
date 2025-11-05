import { Page, Locator } from '@playwright/test';
import { logger } from '../logger';
import path from 'path';
import { getTimestampForFilename } from './date-helpers';

/**
 * Screenshot options
 */
export interface ScreenshotOptions {
  fullPage?: boolean;
  quality?: number;
  type?: 'png' | 'jpeg';
  path?: string;
  mask?: Locator[];
  animations?: 'disabled' | 'allow';
}

/**
 * Take screenshot of page
 * @param page - Page object
 * @param name - Screenshot name
 * @param options - Screenshot options
 */
export async function takePageScreenshot(
  page: Page,
  name: string,
  options: ScreenshotOptions = {},
): Promise<Buffer> {
  const {
    fullPage = true,
    quality = 90,
    type = 'png',
    path: customPath,
    mask,
    animations = 'disabled',
  } = options;

  const timestamp = getTimestampForFilename();
  const filename = `${name}_${timestamp}.${type}`;
  const screenshotPath = customPath || path.join('reports', 'screenshots', filename);

  logger.info(`Taking page screenshot: ${screenshotPath}`);

  return await page.screenshot({
    path: screenshotPath,
    fullPage,
    quality: type === 'jpeg' ? quality : undefined,
    type,
    mask,
    animations,
  });
}

/**
 * Take screenshot of element
 * @param locator - Element locator
 * @param name - Screenshot name
 * @param options - Screenshot options
 */
export async function takeElementScreenshot(
  locator: Locator,
  name: string,
  options: ScreenshotOptions = {},
): Promise<Buffer> {
  const { quality = 90, type = 'png', path: customPath, animations = 'disabled' } = options;

  const timestamp = getTimestampForFilename();
  const filename = `${name}_${timestamp}.${type}`;
  const screenshotPath = customPath || path.join('reports', 'screenshots', filename);

  logger.info(`Taking element screenshot: ${screenshotPath}`);

  return await locator.screenshot({
    path: screenshotPath,
    quality: type === 'jpeg' ? quality : undefined,
    type,
    animations,
  });
}

/**
 * Take full page screenshot with scroll
 * @param page - Page object
 * @param name - Screenshot name
 */
export async function takeFullPageScreenshot(page: Page, name: string): Promise<Buffer> {
  logger.info(`Taking full page screenshot: ${name}`);

  return await takePageScreenshot(page, name, {
    fullPage: true,
    animations: 'disabled',
  });
}

/**
 * Take viewport screenshot (visible area only)
 * @param page - Page object
 * @param name - Screenshot name
 */
export async function takeViewportScreenshot(page: Page, name: string): Promise<Buffer> {
  logger.info(`Taking viewport screenshot: ${name}`);

  return await takePageScreenshot(page, name, {
    fullPage: false,
    animations: 'disabled',
  });
}

/**
 * Take screenshot with masked elements
 * @param page - Page object
 * @param name - Screenshot name
 * @param maskedElements - Elements to mask (hide)
 */
export async function takeScreenshotWithMask(
  page: Page,
  name: string,
  maskedElements: Locator[],
): Promise<Buffer> {
  logger.info(`Taking screenshot with ${maskedElements.length} masked elements: ${name}`);

  return await takePageScreenshot(page, name, {
    mask: maskedElements,
    animations: 'disabled',
  });
}

/**
 * Compare screenshots (for visual regression testing)
 * @param page - Page object
 * @param name - Screenshot name for comparison
 * @param options - Comparison options
 */
export async function compareScreenshot(
  page: Page,
  name: string,
  options: {
    maxDiffPixels?: number;
    threshold?: number;
    fullPage?: boolean;
  } = {},
): Promise<Buffer> {
  const { maxDiffPixels = 100, threshold = 0.2, fullPage = true } = options;

  logger.info(`Comparing screenshot: ${name}`);

  return await page.screenshot({
    fullPage,
    animations: 'disabled',
  });
}

/**
 * Take screenshot on test failure
 * @param page - Page object
 * @param testName - Test name
 */
export async function takeFailureScreenshot(page: Page, testName: string): Promise<void> {
  const sanitizedTestName = testName.replace(/[^a-zA-Z0-9]/g, '_');
  await takePageScreenshot(page, `failure_${sanitizedTestName}`, {
    fullPage: true,
  });
}

/**
 * Take multiple screenshots at different scroll positions
 * @param page - Page object
 * @param name - Base screenshot name
 * @param scrollSteps - Number of scroll steps
 */
export async function takeScrollScreenshots(
  page: Page,
  name: string,
  scrollSteps = 3,
): Promise<Buffer[]> {
  logger.info(`Taking ${scrollSteps} scroll screenshots: ${name}`);

  const screenshots: Buffer[] = [];
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const viewportHeight = await page.evaluate(() => window.innerHeight);

  for (let i = 0; i < scrollSteps; i++) {
    const scrollPosition = (scrollHeight - viewportHeight) * (i / (scrollSteps - 1));
    await page.evaluate((pos) => window.scrollTo(0, pos), scrollPosition);
    await page.waitForTimeout(500); // Wait for scroll to complete

    const screenshot = await takeViewportScreenshot(page, `${name}_scroll_${i + 1}`);
    screenshots.push(screenshot);
  }

  // Scroll back to top
  await page.evaluate(() => window.scrollTo(0, 0));

  return screenshots;
}

/**
 * Take screenshot with custom viewport size
 * @param page - Page object
 * @param name - Screenshot name
 * @param width - Viewport width
 * @param height - Viewport height
 */
export async function takeCustomViewportScreenshot(
  page: Page,
  name: string,
  width: number,
  height: number,
): Promise<Buffer> {
  logger.info(`Taking screenshot with viewport ${width}x${height}: ${name}`);

  // Store original viewport
  const originalViewport = page.viewportSize();

  // Set custom viewport
  await page.setViewportSize({ width, height });

  // Take screenshot
  const screenshot = await takePageScreenshot(page, name, { fullPage: false });

  // Restore original viewport
  if (originalViewport) {
    await page.setViewportSize(originalViewport);
  }

  return screenshot;
}

/**
 * Take responsive screenshots for multiple devices
 * @param page - Page object
 * @param name - Base screenshot name
 * @param devices - Array of device configurations
 */
export async function takeResponsiveScreenshots(
  page: Page,
  name: string,
  devices: Array<{ name: string; width: number; height: number }> = [
    { name: 'mobile', width: 375, height: 667 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1920, height: 1080 },
  ],
): Promise<Record<string, Buffer>> {
  logger.info(`Taking responsive screenshots for ${devices.length} devices: ${name}`);

  const screenshots: Record<string, Buffer> = {};

  for (const device of devices) {
    screenshots[device.name] = await takeCustomViewportScreenshot(
      page,
      `${name}_${device.name}`,
      device.width,
      device.height,
    );
  }

  return screenshots;
}
