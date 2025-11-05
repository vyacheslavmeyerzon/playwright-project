import { chromium, FullConfig } from '@playwright/test';
import { logger } from './logger';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

/**
 * Global setup runs before all tests
 * Use this for one-time setup operations
 */
async function globalSetup(config: FullConfig): Promise<void> {
  logger.info('==================================================');
  logger.info('Starting Global Setup');
  logger.info('==================================================');

  // Load environment variables
  dotenv.config();

  // Create necessary directories
  createDirectories();

  // Log test environment information
  logEnvironmentInfo(config);

  // Optional: Setup authentication state
  // await setupAuthenticationState();

  // Optional: Setup test database
  // await setupTestDatabase();

  // Optional: Start mock server
  // await startMockServer();

  logger.info('Global Setup Completed Successfully');
  logger.info('==================================================');
}

/**
 * Create necessary directories for test execution
 */
function createDirectories(): void {
  const directories = [
    'reports',
    'reports/screenshots',
    'reports/videos',
    'reports/traces',
    'logs',
    '.auth',
  ];

  directories.forEach((dir) => {
    const dirPath = path.join(process.cwd(), dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      logger.info(`Created directory: ${dirPath}`);
    }
  });
}

/**
 * Log environment information
 */
function logEnvironmentInfo(config: FullConfig): void {
  logger.info('Environment Information:');
  logger.info(`- Node Version: ${process.version}`);
  logger.info(`- Platform: ${process.platform}`);
  logger.info(`- Base URL: ${process.env.BASE_URL || config.use?.baseURL || 'Not set'}`);
  logger.info(`- Environment: ${process.env.NODE_ENV || 'development'}`);
  logger.info(`- Workers: ${config.workers}`);
  logger.info(`- Retries: ${config.retries}`);
  logger.info(`- Timeout: ${config.timeout}ms`);
}

/**
 * Setup authentication state (example)
 * Uncomment and customize for your application
 */
async function setupAuthenticationState(): Promise<void> {
  logger.info('Setting up authentication state...');

  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    // TODO: Customize this for your application
    // Example: Login and save auth state
    // await page.goto(process.env.BASE_URL + '/login');
    // await page.fill('#email', process.env.ADMIN_USERNAME!);
    // await page.fill('#password', process.env.ADMIN_PASSWORD!);
    // await page.click('button[type="submit"]');
    // await page.waitForURL('**/dashboard');

    // Save authentication state
    // await context.storageState({ path: '.auth/admin.json' });
    // logger.info('Admin authentication state saved');

    // Repeat for other user roles as needed
  } catch (error) {
    logger.error(`Failed to setup authentication: ${(error as Error).message}`);
  } finally {
    await context.close();
    await browser.close();
  }
}

/**
 * Setup test database (example)
 * Uncomment and customize for your application
 */
async function setupTestDatabase(): Promise<void> {
  logger.info('Setting up test database...');

  try {
    // TODO: Add your database setup logic here
    // Example:
    // - Connect to database
    // - Run migrations
    // - Seed test data
    // - Create test users

    logger.info('Test database setup completed');
  } catch (error) {
    logger.error(`Failed to setup test database: ${(error as Error).message}`);
    throw error;
  }
}

/**
 * Start mock server (example)
 * Uncomment and customize for your application
 */
async function startMockServer(): Promise<void> {
  logger.info('Starting mock server...');

  try {
    // TODO: Add your mock server setup logic here
    // Example:
    // - Start JSON server
    // - Start MSW server
    // - Start WireMock

    logger.info('Mock server started');
  } catch (error) {
    logger.error(`Failed to start mock server: ${(error as Error).message}`);
    throw error;
  }
}

export default globalSetup;
