import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';
import { ROUTES } from '../config/constants';

/**
 * DashboardPage - Page Object for dashboard functionality
 */
export class DashboardPage extends BasePage {
  protected readonly path = ROUTES.DASHBOARD;

  // Locators
  private readonly welcomeMessage: Locator;
  private readonly userProfileLink: Locator;
  private readonly logoutButton: Locator;
  private readonly dashboardTitle: Locator;
  private readonly navigationMenu: Locator;
  private readonly productsLink: Locator;
  private readonly ordersLink: Locator;
  private readonly settingsLink: Locator;
  private readonly notificationBell: Locator;
  private readonly notificationCount: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  // Dashboard widgets
  private readonly statsCards: Locator;
  private readonly recentOrdersWidget: Locator;
  private readonly quickActionsWidget: Locator;

  constructor(page: Page) {
    super(page);

    // Main elements
    this.welcomeMessage = page.locator('[data-testid="welcome-message"]');
    this.userProfileLink = page.locator('[data-testid="user-profile-link"]');
    this.logoutButton = page.locator('[data-testid="logout-button"]');
    this.dashboardTitle = page.locator('[data-testid="dashboard-title"]');

    // Navigation
    this.navigationMenu = page.locator('[data-testid="navigation-menu"]');
    this.productsLink = page.locator('[data-testid="nav-products"]');
    this.ordersLink = page.locator('[data-testid="nav-orders"]');
    this.settingsLink = page.locator('[data-testid="nav-settings"]');

    // Search
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');

    // Notifications
    this.notificationBell = page.locator('[data-testid="notification-bell"]');
    this.notificationCount = page.locator('[data-testid="notification-count"]');

    // Widgets
    this.statsCards = page.locator('[data-testid="stats-card"]');
    this.recentOrdersWidget = page.locator('[data-testid="recent-orders-widget"]');
    this.quickActionsWidget = page.locator('[data-testid="quick-actions-widget"]');
  }

  /**
   * Wait for page to be fully loaded
   */
  protected async waitForPageLoad(): Promise<void> {
    await this.dashboardTitle.waitFor({ state: 'visible' });
    logger.info('Dashboard page loaded successfully');
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * Get dashboard title
   */
  async getDashboardTitle(): Promise<string> {
    return await this.getText(this.dashboardTitle);
  }

  /**
   * Navigate to profile
   */
  async navigateToProfile(): Promise<void> {
    logger.info('Navigating to profile');
    await this.click(this.userProfileLink);
    await this.waitForUrl(new RegExp(ROUTES.PROFILE));
  }

  /**
   * Navigate to products
   */
  async navigateToProducts(): Promise<void> {
    logger.info('Navigating to products');
    await this.click(this.productsLink);
    await this.waitForUrl(new RegExp(ROUTES.PRODUCTS));
  }

  /**
   * Navigate to orders
   */
  async navigateToOrders(): Promise<void> {
    logger.info('Navigating to orders');
    await this.click(this.ordersLink);
    await this.waitForUrl(new RegExp(ROUTES.ORDERS));
  }

  /**
   * Navigate to settings
   */
  async navigateToSettings(): Promise<void> {
    logger.info('Navigating to settings');
    await this.click(this.settingsLink);
    await this.waitForUrl(new RegExp(ROUTES.SETTINGS));
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    logger.info('Logging out');
    await this.click(this.logoutButton);
    await this.waitForUrl(new RegExp(ROUTES.LOGIN));
    logger.info('Successfully logged out');
  }

  /**
   * Search for items
   * @param query - Search query
   */
  async search(query: string): Promise<void> {
    logger.info(`Searching for: ${query}`);
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
  }

  /**
   * Get notification count
   */
  async getNotificationCount(): Promise<number> {
    const count = await this.getText(this.notificationCount);
    return parseInt(count) || 0;
  }

  /**
   * Click notification bell
   */
  async clickNotificationBell(): Promise<void> {
    logger.info('Clicking notification bell');
    await this.click(this.notificationBell);
  }

  /**
   * Check if notification bell is visible
   */
  async hasNotifications(): Promise<boolean> {
    return await this.isVisible(this.notificationCount);
  }

  /**
   * Get stats card value by title
   * @param title - Stats card title
   */
  async getStatsCardValue(title: string): Promise<string> {
    const card = this.page.locator(`[data-testid="stats-card"][data-title="${title}"]`);
    const value = card.locator('[data-testid="stats-value"]');
    return await this.getText(value);
  }

  /**
   * Get number of stats cards
   */
  async getStatsCardsCount(): Promise<number> {
    return await this.getCount(this.statsCards);
  }

  /**
   * Check if recent orders widget is visible
   */
  async isRecentOrdersVisible(): Promise<boolean> {
    return await this.isVisible(this.recentOrdersWidget);
  }

  /**
   * Get recent orders count
   */
  async getRecentOrdersCount(): Promise<number> {
    const orderItems = this.recentOrdersWidget.locator('[data-testid="order-item"]');
    return await this.getCount(orderItems);
  }

  /**
   * Click quick action by name
   * @param actionName - Quick action name
   */
  async clickQuickAction(actionName: string): Promise<void> {
    logger.info(`Clicking quick action: ${actionName}`);
    const action = this.quickActionsWidget.locator(`[data-action="${actionName}"]`);
    await this.click(action);
  }

  /**
   * Verify user is logged in
   * @param username - Expected username (optional)
   */
  async verifyUserLoggedIn(username?: string): Promise<void> {
    await this.assertVisible(this.welcomeMessage, 'Welcome message should be visible');
    await this.assertVisible(this.logoutButton, 'Logout button should be visible');

    if (username) {
      await this.assertContainsText(this.welcomeMessage, username);
    }

    logger.info('User is logged in');
  }

  /**
   * Verify dashboard page is loaded
   */
  async verifyDashboardLoaded(): Promise<void> {
    logger.info('Verifying dashboard is loaded');

    await this.assertUrl(new RegExp(ROUTES.DASHBOARD), 'Should be on dashboard page');
    await this.assertVisible(this.dashboardTitle, 'Dashboard title should be visible');
    await this.assertVisible(this.navigationMenu, 'Navigation menu should be visible');

    logger.info('Dashboard loaded successfully');
  }

  /**
   * Verify navigation menu items are visible
   */
  async verifyNavigationMenu(): Promise<void> {
    logger.info('Verifying navigation menu');

    await this.assertVisible(this.productsLink, 'Products link should be visible');
    await this.assertVisible(this.ordersLink, 'Orders link should be visible');
    await this.assertVisible(this.settingsLink, 'Settings link should be visible');

    logger.info('Navigation menu verified');
  }

  /**
   * Check if search is available
   */
  async isSearchAvailable(): Promise<boolean> {
    return await this.isVisible(this.searchInput);
  }

  /**
   * Wait for stats cards to load
   */
  async waitForStatsCards(): Promise<void> {
    await this.waitForElement(this.statsCards.first());
    logger.info('Stats cards loaded');
  }

  /**
   * Take screenshot of dashboard
   * @param name - Screenshot name
   */
  async takePageScreenshot(name = 'dashboard'): Promise<void> {
    await this.takeScreenshot(name);
  }
}
