import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';
import { logger } from '../utils/logger';

/**
 * Header component - Common header across pages
 */
export class Header extends BaseComponent {
  private readonly logo: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly cartIcon: Locator;
  private readonly cartCount: Locator;
  private readonly userMenuToggle: Locator;
  private readonly userMenu: Locator;
  private readonly profileLink: Locator;
  private readonly logoutLink: Locator;
  private readonly loginLink: Locator;
  private readonly registerLink: Locator;

  constructor(page: Page) {
    const rootLocator = page.locator('[data-testid="header"]');
    super(page, rootLocator);

    this.logo = this.getLocator('[data-testid="logo"]');
    this.searchInput = this.getLocator('[data-testid="header-search-input"]');
    this.searchButton = this.getLocator('[data-testid="header-search-button"]');
    this.cartIcon = this.getLocator('[data-testid="cart-icon"]');
    this.cartCount = this.getLocator('[data-testid="cart-count"]');
    this.userMenuToggle = this.getLocator('[data-testid="user-menu-toggle"]');
    this.userMenu = this.getLocator('[data-testid="user-menu"]');
    this.profileLink = this.getLocator('[data-testid="profile-link"]');
    this.logoutLink = this.getLocator('[data-testid="logout-link"]');
    this.loginLink = this.getLocator('[data-testid="login-link"]');
    this.registerLink = this.getLocator('[data-testid="register-link"]');
  }

  /**
   * Click logo to go home
   */
  async clickLogo(): Promise<void> {
    logger.info('Clicking header logo');
    await this.click(this.logo);
  }

  /**
   * Search from header
   * @param query - Search query
   */
  async search(query: string): Promise<void> {
    logger.info(`Searching from header: ${query}`);
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  /**
   * Click cart icon
   */
  async clickCart(): Promise<void> {
    logger.info('Clicking cart icon');
    await this.click(this.cartIcon);
  }

  /**
   * Get cart item count
   */
  async getCartCount(): Promise<number> {
    const count = await this.getText(this.cartCount);
    return parseInt(count) || 0;
  }

  /**
   * Check if cart has items
   */
  async hasCartItems(): Promise<boolean> {
    return await this.cartCount.isVisible();
  }

  /**
   * Open user menu
   */
  async openUserMenu(): Promise<void> {
    logger.info('Opening user menu');
    await this.click(this.userMenuToggle);
    await this.userMenu.waitFor({ state: 'visible' });
  }

  /**
   * Close user menu
   */
  async closeUserMenu(): Promise<void> {
    logger.info('Closing user menu');
    // Click outside the menu or press Escape
    await this.page.keyboard.press('Escape');
    await this.userMenu.waitFor({ state: 'hidden' });
  }

  /**
   * Navigate to profile from user menu
   */
  async goToProfile(): Promise<void> {
    await this.openUserMenu();
    await this.click(this.profileLink);
  }

  /**
   * Logout from user menu
   */
  async logout(): Promise<void> {
    logger.info('Logging out from header');
    await this.openUserMenu();
    await this.click(this.logoutLink);
  }

  /**
   * Navigate to login page
   */
  async goToLogin(): Promise<void> {
    logger.info('Navigating to login from header');
    await this.click(this.loginLink);
  }

  /**
   * Navigate to register page
   */
  async goToRegister(): Promise<void> {
    logger.info('Navigating to register from header');
    await this.click(this.registerLink);
  }

  /**
   * Check if user is logged in (user menu toggle is visible)
   */
  async isUserLoggedIn(): Promise<boolean> {
    return await this.userMenuToggle.isVisible();
  }

  /**
   * Check if login/register links are visible (user not logged in)
   */
  async isGuestUser(): Promise<boolean> {
    return await this.loginLink.isVisible();
  }

  /**
   * Verify header is visible
   */
  async verifyHeaderVisible(): Promise<void> {
    await this.assertVisible('Header should be visible');
  }
}
