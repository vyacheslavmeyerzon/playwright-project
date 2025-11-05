import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';
import { logger } from '../utils/logger';

/**
 * Modal component - Generic modal/dialog component
 */
export class Modal extends BaseComponent {
  private readonly modalTitle: Locator;
  private readonly modalBody: Locator;
  private readonly modalFooter: Locator;
  private readonly closeButton: Locator;
  private readonly confirmButton: Locator;
  private readonly cancelButton: Locator;
  private readonly overlay: Locator;

  constructor(page: Page, modalSelector = '[data-testid="modal"]') {
    const rootLocator = page.locator(modalSelector);
    super(page, rootLocator);

    this.modalTitle = this.getLocator('[data-testid="modal-title"]');
    this.modalBody = this.getLocator('[data-testid="modal-body"]');
    this.modalFooter = this.getLocator('[data-testid="modal-footer"]');
    this.closeButton = this.getLocator('[data-testid="modal-close"]');
    this.confirmButton = this.getLocator('[data-testid="modal-confirm"]');
    this.cancelButton = this.getLocator('[data-testid="modal-cancel"]');
    this.overlay = page.locator('[data-testid="modal-overlay"]');
  }

  /**
   * Wait for modal to be visible
   */
  async waitForModal(): Promise<void> {
    logger.info('Waiting for modal to appear');
    await this.waitForVisible();
  }

  /**
   * Wait for modal to be hidden
   */
  async waitForModalClose(): Promise<void> {
    logger.info('Waiting for modal to close');
    await this.waitForHidden();
  }

  /**
   * Get modal title
   */
  async getTitle(): Promise<string> {
    return await this.getText(this.modalTitle);
  }

  /**
   * Get modal body text
   */
  async getBodyText(): Promise<string> {
    return await this.getText(this.modalBody);
  }

  /**
   * Close modal using close button
   */
  async close(): Promise<void> {
    logger.info('Closing modal');
    await this.click(this.closeButton);
    await this.waitForModalClose();
  }

  /**
   * Click confirm button
   */
  async confirm(): Promise<void> {
    logger.info('Clicking modal confirm button');
    await this.click(this.confirmButton);
    await this.waitForModalClose();
  }

  /**
   * Click cancel button
   */
  async cancel(): Promise<void> {
    logger.info('Clicking modal cancel button');
    await this.click(this.cancelButton);
    await this.waitForModalClose();
  }

  /**
   * Close modal by clicking overlay (outside modal)
   */
  async closeByOverlay(): Promise<void> {
    logger.info('Closing modal by clicking overlay');
    await this.click(this.overlay);
    await this.waitForModalClose();
  }

  /**
   * Close modal by pressing Escape key
   */
  async closeByEscape(): Promise<void> {
    logger.info('Closing modal with Escape key');
    await this.page.keyboard.press('Escape');
    await this.waitForModalClose();
  }

  /**
   * Check if modal is open
   */
  async isOpen(): Promise<boolean> {
    return await this.isVisible();
  }

  /**
   * Verify modal is displayed
   * @param expectedTitle - Expected modal title (optional)
   */
  async verifyModalDisplayed(expectedTitle?: string): Promise<void> {
    await this.assertVisible('Modal should be visible');

    if (expectedTitle) {
      const actualTitle = await this.getTitle();
      if (actualTitle !== expectedTitle) {
        throw new Error(`Expected modal title "${expectedTitle}" but got "${actualTitle}"`);
      }
    }

    logger.info('Modal is displayed');
  }

  /**
   * Verify confirm button is enabled
   */
  async verifyConfirmEnabled(): Promise<void> {
    const enabled = await this.confirmButton.isEnabled();
    if (!enabled) {
      throw new Error('Confirm button is disabled');
    }
  }

  /**
   * Verify confirm button is disabled
   */
  async verifyConfirmDisabled(): Promise<void> {
    const enabled = await this.confirmButton.isEnabled();
    if (enabled) {
      throw new Error('Confirm button is enabled but should be disabled');
    }
  }
}
