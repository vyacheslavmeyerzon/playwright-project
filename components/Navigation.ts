import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';
import { logger } from '../utils/logger';

/**
 * Navigation component - Main navigation menu
 */
export class Navigation extends BaseComponent {
  private readonly homeLink: Locator;
  private readonly productsLink: Locator;
  private readonly categoriesDropdown: Locator;
  private readonly dealsLink: Locator;
  private readonly aboutLink: Locator;
  private readonly contactLink: Locator;
  private readonly mobileMenuToggle: Locator;
  private readonly mobileMenu: Locator;

  constructor(page: Page) {
    const rootLocator = page.locator('[data-testid="navigation"]');
    super(page, rootLocator);

    this.homeLink = this.getLocator('[data-testid="nav-home"]');
    this.productsLink = this.getLocator('[data-testid="nav-products"]');
    this.categoriesDropdown = this.getLocator('[data-testid="nav-categories"]');
    this.dealsLink = this.getLocator('[data-testid="nav-deals"]');
    this.aboutLink = this.getLocator('[data-testid="nav-about"]');
    this.contactLink = this.getLocator('[data-testid="nav-contact"]');
    this.mobileMenuToggle = this.getLocator('[data-testid="mobile-menu-toggle"]');
    this.mobileMenu = this.getLocator('[data-testid="mobile-menu"]');
  }

  /**
   * Navigate to home
   */
  async goToHome(): Promise<void> {
    logger.info('Navigating to home');
    await this.click(this.homeLink);
  }

  /**
   * Navigate to products
   */
  async goToProducts(): Promise<void> {
    logger.info('Navigating to products');
    await this.click(this.productsLink);
  }

  /**
   * Navigate to deals
   */
  async goToDeals(): Promise<void> {
    logger.info('Navigating to deals');
    await this.click(this.dealsLink);
  }

  /**
   * Navigate to about
   */
  async goToAbout(): Promise<void> {
    logger.info('Navigating to about');
    await this.click(this.aboutLink);
  }

  /**
   * Navigate to contact
   */
  async goToContact(): Promise<void> {
    logger.info('Navigating to contact');
    await this.click(this.contactLink);
  }

  /**
   * Hover over categories to show dropdown
   */
  async hoverCategories(): Promise<void> {
    logger.info('Hovering over categories');
    await this.categoriesDropdown.hover();
  }

  /**
   * Select category from dropdown
   * @param category - Category name
   */
  async selectCategory(category: string): Promise<void> {
    logger.info(`Selecting category: ${category}`);
    await this.hoverCategories();
    const categoryItem = this.page.locator(`[data-testid="category-${category}"]`);
    await this.click(categoryItem);
  }

  /**
   * Open mobile menu
   */
  async openMobileMenu(): Promise<void> {
    logger.info('Opening mobile menu');
    await this.click(this.mobileMenuToggle);
    await this.mobileMenu.waitFor({ state: 'visible' });
  }

  /**
   * Close mobile menu
   */
  async closeMobileMenu(): Promise<void> {
    logger.info('Closing mobile menu');
    await this.click(this.mobileMenuToggle);
    await this.mobileMenu.waitFor({ state: 'hidden' });
  }

  /**
   * Check if mobile menu is open
   */
  async isMobileMenuOpen(): Promise<boolean> {
    return await this.mobileMenu.isVisible();
  }

  /**
   * Verify navigation is visible
   */
  async verifyNavigationVisible(): Promise<void> {
    await this.assertVisible('Navigation should be visible');
  }

  /**
   * Verify all main navigation links are present
   */
  async verifyMainLinks(): Promise<void> {
    logger.info('Verifying main navigation links');
    await this.homeLink.waitFor({ state: 'visible' });
    await this.productsLink.waitFor({ state: 'visible' });
    logger.info('Main navigation links verified');
  }
}
