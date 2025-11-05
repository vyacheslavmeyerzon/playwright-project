import { test as base } from '@playwright/test';
import {
  generateUserData,
  generateProductData,
  generateOrderData,
  generateAddressData,
} from '../utils/helpers/data-generator';
import { logger } from '../utils/logger';

/**
 * Test data that will be cleaned up after test
 */
interface TestData {
  users: any[];
  products: any[];
  orders: any[];
}

/**
 * Test data fixture types
 */
export type TestDataFixtures = {
  testData: TestData;
  generateUser: () => ReturnType<typeof generateUserData>;
  generateProduct: () => ReturnType<typeof generateProductData>;
  generateOrder: () => ReturnType<typeof generateOrderData>;
  generateAddress: () => ReturnType<typeof generateAddressData>;
  cleanupTestData: () => Promise<void>;
};

/**
 * Extended test with test data fixtures
 */
export const test = base.extend<TestDataFixtures>({
  /**
   * Test data storage with automatic cleanup
   */
  testData: async ({}, use) => {
    const testData: TestData = {
      users: [],
      products: [],
      orders: [],
    };

    await use(testData);

    // Cleanup after test
    logger.info('Cleaning up test data');
    // TODO: Add actual cleanup logic here
    // For example, call API to delete created users, products, orders
    logger.info(`Cleanup: ${testData.users.length} users, ${testData.products.length} products, ${testData.orders.length} orders`);
  },

  /**
   * Generate random user data
   */
  generateUser: async ({}, use) => {
    const generator = () => generateUserData();
    await use(generator);
  },

  /**
   * Generate random product data
   */
  generateProduct: async ({}, use) => {
    const generator = () => generateProductData();
    await use(generator);
  },

  /**
   * Generate random order data
   */
  generateOrder: async ({}, use) => {
    const generator = () => generateOrderData();
    await use(generator);
  },

  /**
   * Generate random address data
   */
  generateAddress: async ({}, use) => {
    const generator = () => generateAddressData();
    await use(generator);
  },

  /**
   * Manual cleanup function
   */
  cleanupTestData: async ({ testData }, use) => {
    const cleanup = async () => {
      logger.info('Manual cleanup triggered');
      // TODO: Implement cleanup logic
      // Call APIs to delete test data
      testData.users = [];
      testData.products = [];
      testData.orders = [];
    };

    await use(cleanup);
  },
});

export { expect } from '@playwright/test';
