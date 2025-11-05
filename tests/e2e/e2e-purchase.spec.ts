import { test, expect } from '../../fixtures/pages.fixture';
import { regularUser } from '../../test-data/users.data';
import { electronicsProducts } from '../../test-data/products.data';
import { TEST_TAGS, ROUTES } from '../../config/constants';
import { generateAddressData, generateCreditCardData } from '../../utils/helpers/data-generator';

/**
 * End-to-End Purchase Flow Test Suite
 */
test.describe('E2E Purchase Flow', () => {
  test.beforeEach(async ({ loginPage }) => {
    // Login before each test
    await loginPage.navigate();
    await loginPage.login(regularUser.email, regularUser.password);
  });

  test(`${TEST_TAGS.E2E} ${TEST_TAGS.CRITICAL} - Complete purchase flow from product selection to order confirmation`, async ({
    productPage,
    header,
    page,
  }) => {
    const testProduct = electronicsProducts[0];
    const shippingAddress = generateAddressData();
    const paymentInfo = generateCreditCardData();

    await test.step('Navigate to products page', async () => {
      await productPage.navigate();
      await productPage.verifyProductDetailsLoaded();
    });

    await test.step('Search and select a product', async () => {
      await productPage.searchProducts(testProduct.name);
      const productsCount = await productPage.getProductsCount();
      expect(productsCount).toBeGreaterThan(0);

      await productPage.clickProductByIndex(0);
    });

    await test.step('View product details', async () => {
      await productPage.verifyProductDetailsLoaded();

      const productTitle = await productPage.getProductTitle();
      expect(productTitle).toBeTruthy();

      const productPrice = await productPage.getProductPrice();
      expect(productPrice).toBeTruthy();
    });

    await test.step('Add product to cart', async () => {
      await productPage.setQuantity(2);
      await productPage.addToCart();

      // Verify cart count updated
      const cartCount = await header.getCartCount();
      expect(cartCount).toBeGreaterThan(0);
    });

    await test.step('View cart', async () => {
      await header.clickCart();
      await expect(page).toHaveURL(new RegExp(ROUTES.CART));

      // Verify product is in cart
      const cartItems = page.locator('[data-testid="cart-item"]');
      await expect(cartItems).toHaveCount(1);
    });

    await test.step('Proceed to checkout', async () => {
      const checkoutButton = page.locator('[data-testid="checkout-button"]');
      await checkoutButton.click();
      await expect(page).toHaveURL(new RegExp(ROUTES.CHECKOUT));
    });

    await test.step('Fill shipping information', async () => {
      await page.locator('[data-testid="shipping-street"]').fill(shippingAddress.street);
      await page.locator('[data-testid="shipping-city"]').fill(shippingAddress.city);
      await page.locator('[data-testid="shipping-state"]').fill(shippingAddress.state);
      await page.locator('[data-testid="shipping-zip"]').fill(shippingAddress.zipCode);
      await page.locator('[data-testid="shipping-country"]').fill(shippingAddress.country);
    });

    await test.step('Fill payment information', async () => {
      await page.locator('[data-testid="card-number"]').fill(paymentInfo.number);
      await page.locator('[data-testid="card-expiry-month"]').fill(paymentInfo.expiryMonth);
      await page.locator('[data-testid="card-expiry-year"]').fill(paymentInfo.expiryYear);
      await page.locator('[data-testid="card-cvv"]').fill(paymentInfo.cvv);
    });

    await test.step('Review and place order', async () => {
      const reviewButton = page.locator('[data-testid="review-order-button"]');
      await reviewButton.click();

      // Verify order summary
      const orderSummary = page.locator('[data-testid="order-summary"]');
      await expect(orderSummary).toBeVisible();

      // Place order
      const placeOrderButton = page.locator('[data-testid="place-order-button"]');
      await placeOrderButton.click();
    });

    await test.step('Verify order confirmation', async () => {
      // Wait for order confirmation page
      await page.waitForURL(/.*order-confirmation/, { timeout: 30000 });

      const confirmationMessage = page.locator('[data-testid="order-confirmation-message"]');
      await expect(confirmationMessage).toBeVisible();

      const orderNumber = page.locator('[data-testid="order-number"]');
      await expect(orderNumber).toBeVisible();

      const orderNumberText = await orderNumber.textContent();
      expect(orderNumberText).toBeTruthy();
    });

    await test.step('Verify order in order history', async () => {
      await page.goto(ROUTES.ORDERS);

      const orderHistory = page.locator('[data-testid="order-history"]');
      await expect(orderHistory).toBeVisible();

      const latestOrder = page.locator('[data-testid="order-item"]').first();
      await expect(latestOrder).toBeVisible();
    });
  });

  test(`${TEST_TAGS.E2E} - Add multiple products to cart and complete purchase`, async ({
    productPage,
    header,
    page,
  }) => {
    await test.step('Add first product to cart', async () => {
      await productPage.navigate();
      await productPage.clickProductByIndex(0);
      await productPage.addToCart();
    });

    await test.step('Add second product to cart', async () => {
      await productPage.navigate();
      await productPage.clickProductByIndex(1);
      await productPage.addToCart();
    });

    await test.step('Verify cart has 2 items', async () => {
      const cartCount = await header.getCartCount();
      expect(cartCount).toBe(2);
    });

    await test.step('View cart and verify both products', async () => {
      await header.clickCart();

      const cartItems = page.locator('[data-testid="cart-item"]');
      await expect(cartItems).toHaveCount(2);
    });

    await test.step('Remove one item from cart', async () => {
      const removeButton = page.locator('[data-testid="remove-item-button"]').first();
      await removeButton.click();

      const cartItems = page.locator('[data-testid="cart-item"]');
      await expect(cartItems).toHaveCount(1);
    });

    await test.step('Update quantity of remaining item', async () => {
      const quantityInput = page.locator('[data-testid="cart-item-quantity"]').first();
      await quantityInput.fill('3');

      // Verify total is updated
      const cartTotal = page.locator('[data-testid="cart-total"]');
      await expect(cartTotal).toBeVisible();
    });
  });

  test(`${TEST_TAGS.E2E} - Guest checkout flow`, async ({ page, productPage }) => {
    await test.step('Logout to become guest user', async () => {
      const header = page.locator('[data-testid="header"]');
      const userMenu = header.locator('[data-testid="user-menu-toggle"]');
      await userMenu.click();

      const logoutButton = page.locator('[data-testid="logout-link"]');
      await logoutButton.click();
    });

    await test.step('Add product to cart as guest', async () => {
      await productPage.navigate();
      await productPage.clickProductByIndex(0);
      await productPage.addToCart();
    });

    await test.step('Proceed to checkout as guest', async () => {
      await page.goto(ROUTES.CART);

      const guestCheckoutButton = page.locator('[data-testid="guest-checkout-button"]');
      await guestCheckoutButton.click();
    });

    await test.step('Fill guest information', async () => {
      const guestEmail = `guest_${Date.now()}@example.com`;

      await page.locator('[data-testid="guest-email"]').fill(guestEmail);
      await page.locator('[data-testid="guest-first-name"]').fill('Guest');
      await page.locator('[data-testid="guest-last-name"]').fill('User');
    });

    await test.step('Complete checkout', async () => {
      const shippingAddress = generateAddressData();
      const paymentInfo = generateCreditCardData();

      await page.locator('[data-testid="shipping-street"]').fill(shippingAddress.street);
      await page.locator('[data-testid="shipping-city"]').fill(shippingAddress.city);
      await page.locator('[data-testid="shipping-state"]').fill(shippingAddress.state);
      await page.locator('[data-testid="shipping-zip"]').fill(shippingAddress.zipCode);

      await page.locator('[data-testid="card-number"]').fill(paymentInfo.number);
      await page.locator('[data-testid="card-cvv"]').fill(paymentInfo.cvv);

      const placeOrderButton = page.locator('[data-testid="place-order-button"]');
      await placeOrderButton.click();
    });

    await test.step('Verify guest order confirmation', async () => {
      await page.waitForURL(/.*order-confirmation/, { timeout: 30000 });

      const confirmationMessage = page.locator('[data-testid="order-confirmation-message"]');
      await expect(confirmationMessage).toBeVisible();
    });
  });

  test(`${TEST_TAGS.REGRESSION} - Apply discount code during checkout`, async ({
    productPage,
    header,
    page,
  }) => {
    await test.step('Add product to cart', async () => {
      await productPage.navigate();
      await productPage.clickProductByIndex(0);
      await productPage.addToCart();
    });

    await test.step('Go to cart', async () => {
      await header.clickCart();
    });

    await test.step('Apply discount code', async () => {
      const discountInput = page.locator('[data-testid="discount-code-input"]');
      await discountInput.fill('SAVE10');

      const applyButton = page.locator('[data-testid="apply-discount-button"]');
      await applyButton.click();
    });

    await test.step('Verify discount is applied', async () => {
      const discountAmount = page.locator('[data-testid="discount-amount"]');
      await expect(discountAmount).toBeVisible();

      const discountValue = await discountAmount.textContent();
      expect(discountValue).toContain('-');
    });
  });
});
