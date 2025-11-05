import { test, expect } from '../../fixtures/pages.fixture';
import { regularUser } from '../../test-data/users.data';
import { TEST_TAGS } from '../../config/constants';
import { testConfig } from '../../config/test-config';

/**
 * Visual Regression Test Suite
 * Tests visual appearance of pages against baseline screenshots
 */
test.describe('Visual Regression Tests', () => {
  // Skip visual tests if not enabled
  test.skip(!testConfig.visualRegression.enabled, 'Visual regression tests are disabled');

  test.beforeEach(async ({ loginPage }) => {
    // Login before each test
    await loginPage.navigate();
    await loginPage.login(regularUser.email, regularUser.password);
  });

  test(`${TEST_TAGS.VISUAL} - Login page visual snapshot`, async ({ page, loginPage }) => {
    await test.step('Navigate to login page', async () => {
      await page.context().clearCookies(); // Logout first
      await loginPage.navigate();
    });

    await test.step('Take and compare screenshot', async () => {
      await expect(page).toHaveScreenshot('login-page.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Dashboard page visual snapshot`, async ({ page, dashboardPage }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigate();
      await dashboardPage.waitForStatsCards();
    });

    await test.step('Take and compare screenshot', async () => {
      await expect(page).toHaveScreenshot('dashboard-page.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Product listing page visual snapshot`, async ({ page, productPage }) => {
    await test.step('Navigate to products page', async () => {
      await productPage.navigate();
    });

    await test.step('Take and compare screenshot', async () => {
      // Mask dynamic elements like prices that might change
      const dynamicElements = page.locator('[data-testid="product-price"]');

      await expect(page).toHaveScreenshot('products-page.png', {
        fullPage: true,
        mask: [dynamicElements],
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Product detail page visual snapshot`, async ({ page, productPage }) => {
    await test.step('Navigate to product detail page', async () => {
      await productPage.navigate();
      await productPage.clickProductByIndex(0);
    });

    await test.step('Take and compare screenshot', async () => {
      await expect(page).toHaveScreenshot('product-detail-page.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Header component visual snapshot`, async ({ page, header }) => {
    await test.step('Navigate to any page', async () => {
      await page.goto('/');
    });

    await test.step('Take header screenshot', async () => {
      const headerElement = page.locator('[data-testid="header"]');
      await expect(headerElement).toHaveScreenshot('header-component.png', {
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Navigation menu visual snapshot`, async ({ page }) => {
    await test.step('Navigate to home page', async () => {
      await page.goto('/');
    });

    await test.step('Take navigation screenshot', async () => {
      const navElement = page.locator('[data-testid="navigation"]');
      await expect(navElement).toHaveScreenshot('navigation-component.png', {
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Modal dialog visual snapshot`, async ({ page, modal }) => {
    await test.step('Open a modal', async () => {
      await page.goto('/');

      // Trigger modal (adjust selector based on your app)
      const modalTrigger = page.locator('[data-testid="open-modal-button"]');
      if (await modalTrigger.isVisible()) {
        await modalTrigger.click();
        await modal.waitForModal();
      }
    });

    await test.step('Take modal screenshot', async () => {
      const modalElement = page.locator('[data-testid="modal"]');
      if (await modalElement.isVisible()) {
        await expect(modalElement).toHaveScreenshot('modal-component.png', {
          maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
        });
      }
    });
  });

  test(`${TEST_TAGS.VISUAL} - Responsive design - Mobile view`, async ({ page, loginPage }) => {
    await test.step('Set mobile viewport', async () => {
      await page.context().clearCookies();
      await page.setViewportSize({ width: 375, height: 667 });
      await loginPage.navigate();
    });

    await test.step('Take mobile screenshot', async () => {
      await expect(page).toHaveScreenshot('login-page-mobile.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Responsive design - Tablet view`, async ({ page, loginPage }) => {
    await test.step('Set tablet viewport', async () => {
      await page.context().clearCookies();
      await page.setViewportSize({ width: 768, height: 1024 });
      await loginPage.navigate();
    });

    await test.step('Take tablet screenshot', async () => {
      await expect(page).toHaveScreenshot('login-page-tablet.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Dark mode visual snapshot`, async ({ page, dashboardPage }) => {
    await test.step('Enable dark mode', async () => {
      // Emulate dark color scheme
      await page.emulateMedia({ colorScheme: 'dark' });
      await dashboardPage.navigate();
    });

    await test.step('Take dark mode screenshot', async () => {
      await expect(page).toHaveScreenshot('dashboard-dark-mode.png', {
        fullPage: true,
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Form validation visual states`, async ({ page, loginPage }) => {
    await test.step('Navigate to login and trigger validation', async () => {
      await page.context().clearCookies();
      await loginPage.navigate();

      // Fill invalid data to trigger validation
      await loginPage.enterEmail('invalid-email');
      await loginPage.enterPassword('123'); // Too short
      await loginPage.clickSubmit();
    });

    await test.step('Capture form with validation errors', async () => {
      const formElement = page.locator('[data-testid="login-form"]');
      await expect(formElement).toHaveScreenshot('form-validation-errors.png', {
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Hover states and interactions`, async ({ page, productPage }) => {
    await test.step('Navigate to products page', async () => {
      await productPage.navigate();
    });

    await test.step('Hover over product card', async () => {
      const productCard = page.locator('[data-testid="product-card"]').first();
      await productCard.hover();

      // Wait for hover animations
      await page.waitForTimeout(500);
    });

    await test.step('Capture hover state', async () => {
      const productCard = page.locator('[data-testid="product-card"]').first();
      await expect(productCard).toHaveScreenshot('product-card-hover.png', {
        maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
      });
    });
  });

  test(`${TEST_TAGS.VISUAL} - Loading states`, async ({ page }) => {
    await test.step('Capture loading spinner', async () => {
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      // Try to capture loading state
      const loadingSpinner = page.locator('[data-testid="loading-spinner"]');
      if (await loadingSpinner.isVisible()) {
        await expect(loadingSpinner).toHaveScreenshot('loading-spinner.png', {
          maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
        });
      }
    });
  });

  test(`${TEST_TAGS.VISUAL} - Empty states`, async ({ page }) => {
    await test.step('Navigate to cart when empty', async () => {
      await page.goto('/cart');
    });

    await test.step('Capture empty cart state', async () => {
      const emptyState = page.locator('[data-testid="empty-cart"]');
      if (await emptyState.isVisible()) {
        await expect(emptyState).toHaveScreenshot('empty-cart-state.png', {
          maxDiffPixels: testConfig.visualRegression.maxDiffPixels,
        });
      }
    });
  });
});
