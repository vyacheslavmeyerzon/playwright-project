import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { adminUser, regularUser, managerUser, User } from '../test-data/users.data';
import { logger } from '../utils/logger';
import path from 'path';

/**
 * Authentication fixture types
 */
export type AuthFixtures = {
  authenticatedPage: Page;
  adminPage: Page;
  managerPage: Page;
  userPage: Page;
  authPage: (user: User) => Promise<Page>;
};

/**
 * Authentication state file paths
 */
const AUTH_PATHS = {
  admin: path.join('.auth', 'admin.json'),
  manager: path.join('.auth', 'manager.json'),
  user: path.join('.auth', 'user.json'),
};

/**
 * Helper function to authenticate and save state
 */
async function authenticateAndSaveState(page: Page, user: User, statePath: string): Promise<void> {
  logger.info(`Authenticating as ${user.role}`);

  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(user.email, user.password);

  // Wait for successful login
  await page.waitForURL(/.*dashboard/, { timeout: 10000 });

  // Save authentication state
  await page.context().storageState({ path: statePath });

  logger.info(`Authentication state saved to ${statePath}`);
}

/**
 * Extended test with authentication fixtures
 */
export const test = base.extend<AuthFixtures>({
  /**
   * Generic authenticated page (uses regular user)
   */
  authenticatedPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: AUTH_PATHS.user });
    const page = await context.newPage();

    await use(page);

    await context.close();
  },

  /**
   * Admin authenticated page
   */
  adminPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: AUTH_PATHS.admin });
    const page = await context.newPage();

    await use(page);

    await context.close();
  },

  /**
   * Manager authenticated page
   */
  managerPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: AUTH_PATHS.manager });
    const page = await context.newPage();

    await use(page);

    await context.close();
  },

  /**
   * Regular user authenticated page
   */
  userPage: async ({ browser }, use) => {
    const context = await browser.newContext({ storageState: AUTH_PATHS.user });
    const page = await context.newPage();

    await use(page);

    await context.close();
  },

  /**
   * Dynamic authentication - authenticate as any user
   */
  authPage: async ({ browser }, use) => {
    const authenticate = async (user: User): Promise<Page> => {
      const context = await browser.newContext();
      const page = await context.newPage();

      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.login(user.email, user.password);

      // Wait for dashboard
      await page.waitForURL(/.*dashboard/, { timeout: 10000 });

      return page;
    };

    await use(authenticate);
  },
});

/**
 * Setup function to create auth states (run this in global setup or setup project)
 */
export async function setupAuthStates(page: Page): Promise<void> {
  logger.info('Setting up authentication states');

  // Admin user
  await authenticateAndSaveState(page, adminUser, AUTH_PATHS.admin);
  await page.context().clearCookies();

  // Manager user
  await authenticateAndSaveState(page, managerUser, AUTH_PATHS.manager);
  await page.context().clearCookies();

  // Regular user
  await authenticateAndSaveState(page, regularUser, AUTH_PATHS.user);

  logger.info('All authentication states created successfully');
}

export { expect } from '@playwright/test';
