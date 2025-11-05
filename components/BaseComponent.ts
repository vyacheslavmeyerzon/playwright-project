import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger';

/**
 * BaseComponent class for reusable UI components
 * All component classes should extend this class
 */
export abstract class BaseComponent {
  protected readonly page: Page;
  protected readonly rootLocator: Locator;

  constructor(page: Page, rootLocator: Locator) {
    this.page = page;
    this.rootLocator = rootLocator;
  }

  /**
   * Wait for component to be visible
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForVisible(timeout?: number): Promise<void> {
    await this.rootLocator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for component to be hidden
   * @param timeout - Optional timeout in milliseconds
   */
  async waitForHidden(timeout?: number): Promise<void> {
    await this.rootLocator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Check if component is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.rootLocator.isVisible();
  }

  /**
   * Get a locator relative to component root
   * @param selector - CSS selector relative to root
   */
  protected getLocator(selector: string): Locator {
    return this.rootLocator.locator(selector);
  }

  /**
   * Click element within component
   * @param locator - Element locator
   */
  protected async click(locator: Locator): Promise<void> {
    logger.debug(`Clicking element in component`);
    await locator.click();
  }

  /**
   * Fill input within component
   * @param locator - Element locator
   * @param value - Value to fill
   */
  protected async fill(locator: Locator, value: string): Promise<void> {
    logger.debug(`Filling element in component with: ${value}`);
    await locator.fill(value);
  }

  /**
   * Get text from element within component
   * @param locator - Element locator
   */
  protected async getText(locator: Locator): Promise<string> {
    return (await locator.textContent()) || '';
  }

  /**
   * Assert component is visible
   * @param message - Optional assertion message
   */
  async assertVisible(message?: string): Promise<void> {
    await expect(this.rootLocator, message).toBeVisible();
  }

  /**
   * Assert component is hidden
   * @param message - Optional assertion message
   */
  async assertHidden(message?: string): Promise<void> {
    await expect(this.rootLocator, message).toBeHidden();
  }

  /**
   * Hover over component
   */
  async hover(): Promise<void> {
    await this.rootLocator.hover();
  }

  /**
   * Get attribute from component root
   * @param attribute - Attribute name
   */
  async getAttribute(attribute: string): Promise<string | null> {
    return await this.rootLocator.getAttribute(attribute);
  }

  /**
   * Scroll component into view
   */
  async scrollIntoView(): Promise<void> {
    await this.rootLocator.scrollIntoViewIfNeeded();
  }
}
