import { Page, Locator } from '@playwright/test';
import { logger } from '../logger';

/**
 * Wait for element to be visible and stable
 * @param locator - Element locator
 * @param timeout - Timeout in milliseconds
 */
export async function waitForElementStable(locator: Locator, timeout = 5000): Promise<void> {
  await locator.waitFor({ state: 'visible', timeout });
  // Wait for element to be stable (no animations)
  await locator.evaluate((el) => {
    return new Promise<void>((resolve) => {
      const checkStability = () => {
        const rect1 = el.getBoundingClientRect();
        setTimeout(() => {
          const rect2 = el.getBoundingClientRect();
          if (rect1.top === rect2.top && rect1.left === rect2.left) {
            resolve();
          } else {
            checkStability();
          }
        }, 100);
      };
      checkStability();
    });
  });
}

/**
 * Wait for element count to match expected
 * @param locator - Element locator
 * @param expectedCount - Expected element count
 * @param timeout - Timeout in milliseconds
 */
export async function waitForElementCount(
  locator: Locator,
  expectedCount: number,
  timeout = 5000,
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    const count = await locator.count();
    if (count === expectedCount) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timeout waiting for element count to be ${expectedCount}`);
}

/**
 * Wait for URL to contain specific text
 * @param page - Page object
 * @param urlPart - URL part to wait for
 * @param timeout - Timeout in milliseconds
 */
export async function waitForUrlContains(page: Page, urlPart: string, timeout = 5000): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    if (page.url().includes(urlPart)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timeout waiting for URL to contain: ${urlPart}`);
}

/**
 * Wait for network to be idle
 * @param page - Page object
 * @param timeout - Timeout in milliseconds
 */
export async function waitForNetworkIdle(page: Page, timeout = 5000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout });
}

/**
 * Wait for specific request to complete
 * @param page - Page object
 * @param urlPattern - URL pattern to match
 * @param timeout - Timeout in milliseconds
 */
export async function waitForRequest(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 5000,
): Promise<void> {
  await page.waitForRequest(urlPattern, { timeout });
}

/**
 * Wait for specific response
 * @param page - Page object
 * @param urlPattern - URL pattern to match
 * @param timeout - Timeout in milliseconds
 */
export async function waitForResponse(
  page: Page,
  urlPattern: string | RegExp,
  timeout = 5000,
): Promise<void> {
  await page.waitForResponse(urlPattern, { timeout });
}

/**
 * Wait for element to have specific attribute value
 * @param locator - Element locator
 * @param attribute - Attribute name
 * @param value - Expected attribute value
 * @param timeout - Timeout in milliseconds
 */
export async function waitForAttribute(
  locator: Locator,
  attribute: string,
  value: string,
  timeout = 5000,
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    const attrValue = await locator.getAttribute(attribute);
    if (attrValue === value) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timeout waiting for attribute ${attribute} to be ${value}`);
}

/**
 * Wait for element text to contain specific text
 * @param locator - Element locator
 * @param text - Text to wait for
 * @param timeout - Timeout in milliseconds
 */
export async function waitForTextContains(
  locator: Locator,
  text: string,
  timeout = 5000,
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    const elementText = await locator.textContent();
    if (elementText?.includes(text)) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`Timeout waiting for text to contain: ${text}`);
}

/**
 * Wait for condition to be true
 * @param condition - Condition function that returns boolean
 * @param timeout - Timeout in milliseconds
 * @param errorMessage - Error message if timeout
 */
export async function waitForCondition(
  condition: () => Promise<boolean>,
  timeout = 5000,
  errorMessage = 'Condition not met within timeout',
): Promise<void> {
  const startTime = Date.now();
  while (Date.now() - startTime < timeout) {
    if (await condition()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(errorMessage);
}

/**
 * Smart wait - waits for element and handles common scenarios
 * @param locator - Element locator
 * @param options - Wait options
 */
export async function smartWait(
  locator: Locator,
  options: {
    waitForStable?: boolean;
    waitForEnabled?: boolean;
    timeout?: number;
  } = {},
): Promise<void> {
  const { waitForStable = false, waitForEnabled = false, timeout = 5000 } = options;

  await locator.waitFor({ state: 'visible', timeout });

  if (waitForEnabled) {
    await locator.waitFor({ state: 'attached', timeout });
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await locator.isEnabled()) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }

  if (waitForStable) {
    await waitForElementStable(locator, timeout);
  }

  logger.debug('Smart wait completed successfully');
}

/**
 * Retry action with exponential backoff
 * @param action - Action to retry
 * @param maxRetries - Maximum number of retries
 * @param initialDelay - Initial delay in milliseconds
 */
export async function retryWithBackoff<T>(
  action: () => Promise<T>,
  maxRetries = 3,
  initialDelay = 1000,
): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await action();
    } catch (error) {
      lastError = error as Error;
      logger.warn(`Attempt ${attempt + 1} failed: ${lastError.message}`);

      if (attempt < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, attempt);
        logger.info(`Retrying in ${delay}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }

  throw lastError;
}
