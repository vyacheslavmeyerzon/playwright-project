import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';
import { logger } from '../utils/logger';

/**
 * Form component - Generic reusable form handler
 */
export class Form extends BaseComponent {
  private readonly submitButton: Locator;
  private readonly cancelButton: Locator;
  private readonly resetButton: Locator;
  private readonly formMessage: Locator;
  private readonly errorMessage: Locator;
  private readonly successMessage: Locator;

  constructor(page: Page, formSelector = '[data-testid="form"]') {
    const rootLocator = page.locator(formSelector);
    super(page, rootLocator);

    this.submitButton = this.getLocator('[data-testid="submit-button"]');
    this.cancelButton = this.getLocator('[data-testid="cancel-button"]');
    this.resetButton = this.getLocator('[data-testid="reset-button"]');
    this.formMessage = this.getLocator('[data-testid="form-message"]');
    this.errorMessage = this.getLocator('[data-testid="error-message"]');
    this.successMessage = this.getLocator('[data-testid="success-message"]');
  }

  /**
   * Fill text input field
   * @param fieldName - Field name (data-testid value)
   * @param value - Value to fill
   */
  async fillField(fieldName: string, value: string): Promise<void> {
    logger.info(`Filling field ${fieldName} with value: ${value}`);
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    await this.fill(field, value);
  }

  /**
   * Fill input field by label
   * @param label - Field label text
   * @param value - Value to fill
   */
  async fillFieldByLabel(label: string, value: string): Promise<void> {
    logger.info(`Filling field with label "${label}"`);
    const field = this.page.getByLabel(label);
    await field.fill(value);
  }

  /**
   * Select dropdown option
   * @param fieldName - Field name (data-testid value)
   * @param option - Option to select
   */
  async selectDropdown(fieldName: string, option: string): Promise<void> {
    logger.info(`Selecting "${option}" from ${fieldName}`);
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    await field.selectOption({ label: option });
  }

  /**
   * Check checkbox or radio button
   * @param fieldName - Field name (data-testid value)
   */
  async checkField(fieldName: string): Promise<void> {
    logger.info(`Checking field: ${fieldName}`);
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    await field.check();
  }

  /**
   * Uncheck checkbox
   * @param fieldName - Field name (data-testid value)
   */
  async uncheckField(fieldName: string): Promise<void> {
    logger.info(`Unchecking field: ${fieldName}`);
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    await field.uncheck();
  }

  /**
   * Upload file
   * @param fieldName - File input field name
   * @param filePath - Path to file
   */
  async uploadFile(fieldName: string, filePath: string): Promise<void> {
    logger.info(`Uploading file to ${fieldName}: ${filePath}`);
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    await field.setInputFiles(filePath);
  }

  /**
   * Fill multiple fields at once
   * @param fields - Object with field names and values
   */
  async fillMultipleFields(fields: Record<string, string>): Promise<void> {
    logger.info('Filling multiple fields');
    for (const [fieldName, value] of Object.entries(fields)) {
      await this.fillField(fieldName, value);
    }
  }

  /**
   * Submit form
   */
  async submit(): Promise<void> {
    logger.info('Submitting form');
    await this.click(this.submitButton);
  }

  /**
   * Cancel form
   */
  async cancel(): Promise<void> {
    logger.info('Cancelling form');
    await this.click(this.cancelButton);
  }

  /**
   * Reset form
   */
  async reset(): Promise<void> {
    logger.info('Resetting form');
    await this.click(this.resetButton);
  }

  /**
   * Get field value
   * @param fieldName - Field name (data-testid value)
   */
  async getFieldValue(fieldName: string): Promise<string> {
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    return (await field.inputValue()) || '';
  }

  /**
   * Get validation error for field
   * @param fieldName - Field name
   */
  async getFieldError(fieldName: string): Promise<string> {
    const error = this.getLocator(`[data-testid="${fieldName}-error"]`);
    return await this.getText(error);
  }

  /**
   * Check if field has validation error
   * @param fieldName - Field name
   */
  async hasFieldError(fieldName: string): Promise<boolean> {
    const error = this.getLocator(`[data-testid="${fieldName}-error"]`);
    return await error.isVisible();
  }

  /**
   * Get form message
   */
  async getFormMessage(): Promise<string> {
    return await this.getText(this.formMessage);
  }

  /**
   * Get error message
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Get success message
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getText(this.successMessage);
  }

  /**
   * Check if form has error message
   */
  async hasErrorMessage(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }

  /**
   * Check if form has success message
   */
  async hasSuccessMessage(): Promise<boolean> {
    return await this.successMessage.isVisible();
  }

  /**
   * Check if submit button is enabled
   */
  async isSubmitEnabled(): Promise<boolean> {
    return await this.submitButton.isEnabled();
  }

  /**
   * Check if submit button is disabled
   */
  async isSubmitDisabled(): Promise<boolean> {
    const enabled = await this.isSubmitEnabled();
    return !enabled;
  }

  /**
   * Wait for submit button to be enabled
   */
  async waitForSubmitEnabled(): Promise<void> {
    await this.submitButton.waitFor({ state: 'attached' });
    // Wait until enabled
    await this.page.waitForFunction(
      (button) => {
        const el = document.querySelector(button) as HTMLButtonElement;
        return el && !el.disabled;
      },
      '[data-testid="submit-button"]',
    );
  }

  /**
   * Verify form is displayed
   */
  async verifyFormDisplayed(): Promise<void> {
    await this.assertVisible('Form should be visible');
    logger.info('Form is displayed');
  }

  /**
   * Verify field is required
   * @param fieldName - Field name
   */
  async verifyFieldRequired(fieldName: string): Promise<void> {
    const field = this.getLocator(`[data-testid="${fieldName}"]`);
    const required = await field.getAttribute('required');
    if (!required) {
      throw new Error(`Field ${fieldName} is not marked as required`);
    }
    logger.info(`Field ${fieldName} is required`);
  }

  /**
   * Submit form and wait for success
   */
  async submitAndWaitForSuccess(): Promise<void> {
    await this.submit();
    await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
    logger.info('Form submitted successfully');
  }

  /**
   * Submit form and wait for error
   */
  async submitAndWaitForError(): Promise<void> {
    await this.submit();
    await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 });
    logger.info('Form submission failed as expected');
  }
}
