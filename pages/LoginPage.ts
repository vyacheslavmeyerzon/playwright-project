import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';
import { ROUTES, ERROR_MESSAGES } from '../config/constants';

/**
 * LoginPage - Page Object for login functionality
 */
export class LoginPage extends BasePage {
  protected readonly path = ROUTES.LOGIN;

  // Locators
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly registerLink: Locator;
  private readonly errorMessage: Locator;
  private readonly successMessage: Locator;
  private readonly loginForm: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators using data-testid (best practice)
    this.emailInput = page.locator('[data-testid="email-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.submitButton = page.locator('[data-testid="login-button"]');
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me-checkbox"]');
    this.forgotPasswordLink = page.locator('[data-testid="forgot-password-link"]');
    this.registerLink = page.locator('[data-testid="register-link"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.successMessage = page.locator('[data-testid="success-message"]');
    this.loginForm = page.locator('[data-testid="login-form"]');

    // Fallback to role-based and text-based selectors
    // Uncomment if data-testid is not available
    // this.emailInput = page.getByRole('textbox', { name: /email/i });
    // this.passwordInput = page.getByRole('textbox', { name: /password/i });
    // this.submitButton = page.getByRole('button', { name: /login|sign in/i });
  }

  /**
   * Wait for page to be fully loaded
   */
  protected async waitForPageLoad(): Promise<void> {
    await this.loginForm.waitFor({ state: 'visible' });
    logger.info('Login page loaded successfully');
  }

  /**
   * Enter email
   * @param email - Email address
   */
  async enterEmail(email: string): Promise<void> {
    logger.info(`Entering email: ${email}`);
    await this.fill(this.emailInput, email);
  }

  /**
   * Enter password
   * @param password - Password
   */
  async enterPassword(password: string): Promise<void> {
    logger.info('Entering password');
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click submit button
   */
  async clickSubmit(): Promise<void> {
    logger.info('Clicking submit button');
    await this.click(this.submitButton);
  }

  /**
   * Check/uncheck remember me
   * @param remember - True to check, false to uncheck
   */
  async setRememberMe(remember: boolean): Promise<void> {
    logger.info(`Setting remember me: ${remember}`);
    if (remember) {
      await this.check(this.rememberMeCheckbox);
    } else {
      await this.uncheck(this.rememberMeCheckbox);
    }
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    logger.info('Clicking forgot password link');
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Click register link
   */
  async clickRegister(): Promise<void> {
    logger.info('Clicking register link');
    await this.click(this.registerLink);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  /**
   * Get success message text
   */
  async getSuccessMessage(): Promise<string> {
    return await this.getText(this.successMessage);
  }

  /**
   * Check if error message is visible
   */
  async isErrorMessageVisible(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  /**
   * Check if success message is visible
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    return await this.isVisible(this.successMessage);
  }

  /**
   * Login with credentials (main action)
   * @param email - Email address
   * @param password - Password
   * @param rememberMe - Remember me option
   */
  async login(email: string, password: string, rememberMe = false): Promise<void> {
    logger.info(`Logging in with email: ${email}`);

    await this.enterEmail(email);
    await this.enterPassword(password);

    if (rememberMe) {
      await this.setRememberMe(true);
    }

    await this.clickSubmit();

    // Wait for navigation or error message
    await Promise.race([
      this.page.waitForURL(`**${ROUTES.DASHBOARD}`, { timeout: 10000 }),
      this.errorMessage.waitFor({ state: 'visible', timeout: 10000 }),
    ]);
  }

  /**
   * Quick login (alias for login)
   * @param email - Email address
   * @param password - Password
   */
  async quickLogin(email: string, password: string): Promise<void> {
    await this.login(email, password);
  }

  /**
   * Login and wait for dashboard
   * @param email - Email address
   * @param password - Password
   */
  async loginAndWaitForDashboard(email: string, password: string): Promise<void> {
    await this.login(email, password);
    await this.waitForUrl(new RegExp(ROUTES.DASHBOARD));
    logger.info('Successfully logged in and navigated to dashboard');
  }

  /**
   * Verify login page elements are visible
   */
  async verifyPageElements(): Promise<void> {
    logger.info('Verifying login page elements');

    await this.assertVisible(this.emailInput, 'Email input should be visible');
    await this.assertVisible(this.passwordInput, 'Password input should be visible');
    await this.assertVisible(this.submitButton, 'Submit button should be visible');
    await this.assertVisible(this.forgotPasswordLink, 'Forgot password link should be visible');
    await this.assertVisible(this.registerLink, 'Register link should be visible');

    logger.info('All login page elements are visible');
  }

  /**
   * Verify login failed with error
   * @param expectedError - Expected error message (optional)
   */
  async verifyLoginFailed(expectedError?: string): Promise<void> {
    await this.assertVisible(this.errorMessage, 'Error message should be visible');

    if (expectedError) {
      await this.assertContainsText(this.errorMessage, expectedError);
    }

    logger.info('Login failed as expected');
  }

  /**
   * Verify login succeeded
   */
  async verifyLoginSucceeded(): Promise<void> {
    await this.assertUrl(new RegExp(ROUTES.DASHBOARD), 'Should navigate to dashboard');
    logger.info('Login succeeded as expected');
  }

  /**
   * Clear login form
   */
  async clearForm(): Promise<void> {
    logger.info('Clearing login form');
    await this.emailInput.clear();
    await this.passwordInput.clear();
  }

  /**
   * Check if submit button is enabled
   */
  async isSubmitButtonEnabled(): Promise<boolean> {
    return await this.isEnabled(this.submitButton);
  }

  /**
   * Check if submit button is disabled
   */
  async isSubmitButtonDisabled(): Promise<boolean> {
    const enabled = await this.isEnabled(this.submitButton);
    return !enabled;
  }

  /**
   * Get email input value
   */
  async getEmailValue(): Promise<string> {
    return (await this.emailInput.inputValue()) || '';
  }

  /**
   * Get password input value
   */
  async getPasswordValue(): Promise<string> {
    return (await this.passwordInput.inputValue()) || '';
  }

  /**
   * Verify field validation error
   * @param field - Field name (email or password)
   * @param expectedError - Expected validation error
   */
  async verifyFieldValidationError(field: 'email' | 'password', expectedError: string): Promise<void> {
    const fieldLocator = field === 'email' ? this.emailInput : this.passwordInput;
    const validationError = this.page.locator(`[data-testid="${field}-validation-error"]`);

    await this.assertVisible(validationError, `${field} validation error should be visible`);
    await this.assertContainsText(validationError, expectedError);

    logger.info(`${field} validation error verified`);
  }
}
