import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * BasePage class containing common methods for all page objects
 * All page objects should extend this class
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to the page
   * @param options - Navigation options
   */
  async navigate(options?: { waitUntil?: 'load' | 'domcontentloaded' | 'networkidle' }) {
    logger.info(`Navigating to ${this.path}`);
    await this.page.goto(this.path, options);
    await this.waitForPageLoad();
  }

  /**
   * Wait for page to be fully loaded
   * Override this method in child classes if custom wait logic is needed
   */
  protected async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get page URL
   */
  getUrl(): string {
    return this.page.url();
  }

  /**
   * Wait for an element to be visible
   * @param locator - Element locator
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElement(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for an element to be hidden
   * @param locator - Element locator
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForElementHidden(locator: Locator, timeout?: number): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Click on an element with automatic waiting
   * @param locator - Element locator
   * @param options - Click options
   */
  async click(locator: Locator, options?: { force?: boolean; timeout?: number }): Promise<void> {
    logger.debug(`Clicking element: ${locator}`);
    await locator.click(options);
  }

  /**
   * Double click on an element
   * @param locator - Element locator
   */
  async doubleClick(locator: Locator): Promise<void> {
    logger.debug(`Double clicking element: ${locator}`);
    await locator.dblclick();
  }

  /**
   * Fill input field
   * @param locator - Element locator
   * @param value - Value to fill
   */
  async fill(locator: Locator, value: string): Promise<void> {
    logger.debug(`Filling element with value: ${value}`);
    await locator.fill(value);
  }

  /**
   * Clear and fill input field
   * @param locator - Element locator
   * @param value - Value to fill
   */
  async clearAndFill(locator: Locator, value: string): Promise<void> {
    await locator.clear();
    await this.fill(locator, value);
  }

  /**
   * Type text with delay between keystrokes
   * @param locator - Element locator
   * @param text - Text to type
   * @param delay - Delay in milliseconds between keystrokes
   */
  async type(locator: Locator, text: string, delay = 50): Promise<void> {
    logger.debug(`Typing text: ${text}`);
    await locator.pressSequentially(text, { delay });
  }

  /**
   * Select option from dropdown
   * @param locator - Select element locator
   * @param option - Option to select (value, label, or index)
   */
  async selectOption(
    locator: Locator,
    option: string | number | { value?: string; label?: string; index?: number },
  ): Promise<void> {
    logger.debug(`Selecting option: ${JSON.stringify(option)}`);
    if (typeof option === 'string') {
      await locator.selectOption({ label: option });
    } else if (typeof option === 'number') {
      await locator.selectOption({ index: option });
    } else {
      await locator.selectOption(option);
    }
  }

  /**
   * Check checkbox or radio button
   * @param locator - Element locator
   */
  async check(locator: Locator): Promise<void> {
    logger.debug(`Checking element`);
    await locator.check();
  }

  /**
   * Uncheck checkbox
   * @param locator - Element locator
   */
  async uncheck(locator: Locator): Promise<void> {
    logger.debug(`Unchecking element`);
    await locator.uncheck();
  }

  /**
   * Get text content of element
   * @param locator - Element locator
   */
  async getText(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  /**
   * Get inner text of element
   * @param locator - Element locator
   */
  async getInnerText(locator: Locator): Promise<string> {
    return await locator.innerText();
  }

  /**
   * Get attribute value
   * @param locator - Element locator
   * @param attribute - Attribute name
   */
  async getAttribute(locator: Locator, attribute: string): Promise<string | null> {
    return await locator.getAttribute(attribute);
  }

  /**
   * Check if element is visible
   * @param locator - Element locator
   */
  async isVisible(locator: Locator): Promise<boolean> {
    return await locator.isVisible();
  }

  /**
   * Check if element is enabled
   * @param locator - Element locator
   */
  async isEnabled(locator: Locator): Promise<boolean> {
    return await locator.isEnabled();
  }

  /**
   * Check if element is checked
   * @param locator - Element locator
   */
  async isChecked(locator: Locator): Promise<boolean> {
    return await locator.isChecked();
  }

  /**
   * Get element count
   * @param locator - Element locator
   */
  async getCount(locator: Locator): Promise<number> {
    return await locator.count();
  }

  /**
   * Hover over element
   * @param locator - Element locator
   */
  async hover(locator: Locator): Promise<void> {
    logger.debug(`Hovering over element`);
    await locator.hover();
  }

  /**
   * Press key
   * @param key - Key to press
   */
  async pressKey(key: string): Promise<void> {
    logger.debug(`Pressing key: ${key}`);
    await this.page.keyboard.press(key);
  }

  /**
   * Scroll element into view
   * @param locator - Element locator
   */
  async scrollIntoView(locator: Locator): Promise<void> {
    await locator.scrollIntoViewIfNeeded();
  }

  /**
   * Take screenshot
   * @param name - Screenshot name
   */
  async takeScreenshot(name: string): Promise<Buffer> {
    logger.info(`Taking screenshot: ${name}`);
    return await this.page.screenshot({ path: `reports/screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Wait for URL to match pattern
   * @param pattern - URL pattern (string or RegExp)
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForUrl(pattern: string | RegExp, timeout?: number): Promise<void> {
    await this.page.waitForURL(pattern, { timeout });
  }

  /**
   * Wait for navigation
   */
  async waitForNavigation(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Reload page
   */
  async reload(): Promise<void> {
    logger.info('Reloading page');
    await this.page.reload();
  }

  /**
   * Go back
   */
  async goBack(): Promise<void> {
    logger.info('Navigating back');
    await this.page.goBack();
  }

  /**
   * Go forward
   */
  async goForward(): Promise<void> {
    logger.info('Navigating forward');
    await this.page.goForward();
  }

  /**
   * Execute JavaScript in page context
   * @param script - JavaScript code to execute
   * @param args - Arguments to pass to the script
   */
  async evaluate<T>(script: string | ((arg: any) => T), args?: any): Promise<T> {
    return await this.page.evaluate(script, args);
  }

  /**
   * Assert element is visible
   * @param locator - Element locator
   * @param message - Optional assertion message
   */
  async assertVisible(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeVisible();
  }

  /**
   * Assert element is hidden
   * @param locator - Element locator
   * @param message - Optional assertion message
   */
  async assertHidden(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeHidden();
  }

  /**
   * Assert element contains text
   * @param locator - Element locator
   * @param text - Expected text
   * @param message - Optional assertion message
   */
  async assertContainsText(locator: Locator, text: string | RegExp, message?: string): Promise<void> {
    await expect(locator, message).toContainText(text);
  }

  /**
   * Assert element has exact text
   * @param locator - Element locator
   * @param text - Expected text
   * @param message - Optional assertion message
   */
  async assertHasText(locator: Locator, text: string | RegExp, message?: string): Promise<void> {
    await expect(locator, message).toHaveText(text);
  }

  /**
   * Assert page title
   * @param title - Expected title
   * @param message - Optional assertion message
   */
  async assertTitle(title: string | RegExp, message?: string): Promise<void> {
    await expect(this.page, message).toHaveTitle(title);
  }

  /**
   * Assert page URL
   * @param url - Expected URL
   * @param message - Optional assertion message
   */
  async assertUrl(url: string | RegExp, message?: string): Promise<void> {
    await expect(this.page, message).toHaveURL(url);
  }
}
