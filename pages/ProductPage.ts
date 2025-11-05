import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { logger } from '../utils/logger';
import { ROUTES } from '../config/constants';

/**
 * ProductPage - Page Object for product listing and detail pages
 */
export class ProductPage extends BasePage {
  protected readonly path = ROUTES.PRODUCTS;

  // Locators for product listing
  private readonly productsGrid: Locator;
  private readonly productCards: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly filterButton: Locator;
  private readonly sortDropdown: Locator;
  private readonly categoryFilters: Locator;
  private readonly priceRangeSlider: Locator;
  private readonly applyFiltersButton: Locator;
  private readonly clearFiltersButton: Locator;
  private readonly paginationNext: Locator;
  private readonly paginationPrev: Locator;
  private readonly noResultsMessage: Locator;

  // Locators for product detail
  private readonly productTitle: Locator;
  private readonly productPrice: Locator;
  private readonly productDescription: Locator;
  private readonly productImage: Locator;
  private readonly productRating: Locator;
  private readonly productReviewsCount: Locator;
  private readonly quantityInput: Locator;
  private readonly increaseQuantityButton: Locator;
  private readonly decreaseQuantityButton: Locator;
  private readonly addToCartButton: Locator;
  private readonly buyNowButton: Locator;
  private readonly addToWishlistButton: Locator;
  private readonly productTabs: Locator;
  private readonly reviewsSection: Locator;
  private readonly relatedProducts: Locator;

  constructor(page: Page) {
    super(page);

    // Product listing locators
    this.productsGrid = page.locator('[data-testid="products-grid"]');
    this.productCards = page.locator('[data-testid="product-card"]');
    this.searchInput = page.locator('[data-testid="product-search-input"]');
    this.searchButton = page.locator('[data-testid="product-search-button"]');
    this.filterButton = page.locator('[data-testid="filter-button"]');
    this.sortDropdown = page.locator('[data-testid="sort-dropdown"]');
    this.categoryFilters = page.locator('[data-testid="category-filter"]');
    this.priceRangeSlider = page.locator('[data-testid="price-range-slider"]');
    this.applyFiltersButton = page.locator('[data-testid="apply-filters-button"]');
    this.clearFiltersButton = page.locator('[data-testid="clear-filters-button"]');
    this.paginationNext = page.locator('[data-testid="pagination-next"]');
    this.paginationPrev = page.locator('[data-testid="pagination-prev"]');
    this.noResultsMessage = page.locator('[data-testid="no-results-message"]');

    // Product detail locators
    this.productTitle = page.locator('[data-testid="product-title"]');
    this.productPrice = page.locator('[data-testid="product-price"]');
    this.productDescription = page.locator('[data-testid="product-description"]');
    this.productImage = page.locator('[data-testid="product-image"]');
    this.productRating = page.locator('[data-testid="product-rating"]');
    this.productReviewsCount = page.locator('[data-testid="product-reviews-count"]');
    this.quantityInput = page.locator('[data-testid="quantity-input"]');
    this.increaseQuantityButton = page.locator('[data-testid="increase-quantity"]');
    this.decreaseQuantityButton = page.locator('[data-testid="decrease-quantity"]');
    this.addToCartButton = page.locator('[data-testid="add-to-cart-button"]');
    this.buyNowButton = page.locator('[data-testid="buy-now-button"]');
    this.addToWishlistButton = page.locator('[data-testid="add-to-wishlist-button"]');
    this.productTabs = page.locator('[data-testid="product-tabs"]');
    this.reviewsSection = page.locator('[data-testid="reviews-section"]');
    this.relatedProducts = page.locator('[data-testid="related-products"]');
  }

  /**
   * Wait for page to be fully loaded
   */
  protected async waitForPageLoad(): Promise<void> {
    await this.productsGrid.waitFor({ state: 'visible' });
    logger.info('Products page loaded successfully');
  }

  // ========== Product Listing Methods ==========

  /**
   * Search for products
   * @param query - Search query
   */
  async searchProducts(query: string): Promise<void> {
    logger.info(`Searching for products: ${query}`);
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
    await this.waitForNavigation();
  }

  /**
   * Get total number of products displayed
   */
  async getProductsCount(): Promise<number> {
    return await this.getCount(this.productCards);
  }

  /**
   * Click on product by index
   * @param index - Product index (0-based)
   */
  async clickProductByIndex(index: number): Promise<void> {
    logger.info(`Clicking product at index: ${index}`);
    const product = this.productCards.nth(index);
    await this.click(product);
  }

  /**
   * Click on product by name
   * @param productName - Product name
   */
  async clickProductByName(productName: string): Promise<void> {
    logger.info(`Clicking product: ${productName}`);
    const product = this.page.locator(`[data-testid="product-card"]`, {
      hasText: productName,
    });
    await this.click(product);
  }

  /**
   * Filter by category
   * @param category - Category name
   */
  async filterByCategory(category: string): Promise<void> {
    logger.info(`Filtering by category: ${category}`);
    const categoryFilter = this.page.locator(`[data-testid="category-filter"][data-category="${category}"]`);
    await this.click(categoryFilter);
    await this.waitForNavigation();
  }

  /**
   * Sort products
   * @param sortOption - Sort option (e.g., 'price-low-high', 'price-high-low', 'rating')
   */
  async sortProducts(sortOption: string): Promise<void> {
    logger.info(`Sorting products by: ${sortOption}`);
    await this.selectOption(this.sortDropdown, sortOption);
    await this.waitForNavigation();
  }

  /**
   * Apply filters
   */
  async applyFilters(): Promise<void> {
    logger.info('Applying filters');
    await this.click(this.applyFiltersButton);
    await this.waitForNavigation();
  }

  /**
   * Clear all filters
   */
  async clearFilters(): Promise<void> {
    logger.info('Clearing all filters');
    await this.click(this.clearFiltersButton);
    await this.waitForNavigation();
  }

  /**
   * Go to next page
   */
  async goToNextPage(): Promise<void> {
    logger.info('Going to next page');
    await this.click(this.paginationNext);
    await this.waitForNavigation();
  }

  /**
   * Go to previous page
   */
  async goToPreviousPage(): Promise<void> {
    logger.info('Going to previous page');
    await this.click(this.paginationPrev);
    await this.waitForNavigation();
  }

  /**
   * Check if no results message is displayed
   */
  async hasNoResults(): Promise<boolean> {
    return await this.isVisible(this.noResultsMessage);
  }

  // ========== Product Detail Methods ==========

  /**
   * Navigate to product detail page
   * @param productId - Product ID
   */
  async navigateToProductDetail(productId: string): Promise<void> {
    const productDetailUrl = ROUTES.PRODUCT_DETAIL.replace(':id', productId);
    await this.page.goto(productDetailUrl);
    await this.waitForPageLoad();
  }

  /**
   * Get product title
   */
  async getProductTitle(): Promise<string> {
    return await this.getText(this.productTitle);
  }

  /**
   * Get product price
   */
  async getProductPrice(): Promise<string> {
    return await this.getText(this.productPrice);
  }

  /**
   * Get product description
   */
  async getProductDescription(): Promise<string> {
    return await this.getText(this.productDescription);
  }

  /**
   * Get product rating
   */
  async getProductRating(): Promise<string> {
    return await this.getText(this.productRating);
  }

  /**
   * Get product reviews count
   */
  async getProductReviewsCount(): Promise<string> {
    return await this.getText(this.productReviewsCount);
  }

  /**
   * Set quantity
   * @param quantity - Quantity to set
   */
  async setQuantity(quantity: number): Promise<void> {
    logger.info(`Setting quantity to: ${quantity}`);
    await this.fill(this.quantityInput, quantity.toString());
  }

  /**
   * Increase quantity
   * @param times - Number of times to increase (default: 1)
   */
  async increaseQuantity(times = 1): Promise<void> {
    logger.info(`Increasing quantity ${times} time(s)`);
    for (let i = 0; i < times; i++) {
      await this.click(this.increaseQuantityButton);
    }
  }

  /**
   * Decrease quantity
   * @param times - Number of times to decrease (default: 1)
   */
  async decreaseQuantity(times = 1): Promise<void> {
    logger.info(`Decreasing quantity ${times} time(s)`);
    for (let i = 0; i < times; i++) {
      await this.click(this.decreaseQuantityButton);
    }
  }

  /**
   * Get current quantity
   */
  async getQuantity(): Promise<number> {
    const value = await this.quantityInput.inputValue();
    return parseInt(value) || 1;
  }

  /**
   * Add product to cart
   */
  async addToCart(): Promise<void> {
    logger.info('Adding product to cart');
    await this.click(this.addToCartButton);
    // Wait for confirmation or cart update
    await this.page.waitForTimeout(1000);
  }

  /**
   * Buy now
   */
  async buyNow(): Promise<void> {
    logger.info('Clicking buy now');
    await this.click(this.buyNowButton);
    await this.waitForUrl(new RegExp(ROUTES.CHECKOUT));
  }

  /**
   * Add to wishlist
   */
  async addToWishlist(): Promise<void> {
    logger.info('Adding product to wishlist');
    await this.click(this.addToWishlistButton);
    await this.page.waitForTimeout(500);
  }

  /**
   * Switch to product tab
   * @param tabName - Tab name (e.g., 'description', 'reviews', 'specifications')
   */
  async switchToTab(tabName: string): Promise<void> {
    logger.info(`Switching to tab: ${tabName}`);
    const tab = this.productTabs.locator(`[data-tab="${tabName}"]`);
    await this.click(tab);
  }

  /**
   * Get related products count
   */
  async getRelatedProductsCount(): Promise<number> {
    const relatedProductCards = this.relatedProducts.locator('[data-testid="product-card"]');
    return await this.getCount(relatedProductCards);
  }

  /**
   * Click related product by index
   * @param index - Product index
   */
  async clickRelatedProduct(index: number): Promise<void> {
    logger.info(`Clicking related product at index: ${index}`);
    const relatedProduct = this.relatedProducts
      .locator('[data-testid="product-card"]')
      .nth(index);
    await this.click(relatedProduct);
  }

  /**
   * Verify product details are loaded
   */
  async verifyProductDetailsLoaded(): Promise<void> {
    logger.info('Verifying product details are loaded');

    await this.assertVisible(this.productTitle, 'Product title should be visible');
    await this.assertVisible(this.productPrice, 'Product price should be visible');
    await this.assertVisible(this.productImage, 'Product image should be visible');
    await this.assertVisible(this.addToCartButton, 'Add to cart button should be visible');

    logger.info('Product details loaded successfully');
  }

  /**
   * Verify add to cart button is enabled
   */
  async verifyAddToCartEnabled(): Promise<void> {
    const enabled = await this.isEnabled(this.addToCartButton);
    if (!enabled) {
      throw new Error('Add to cart button is disabled');
    }
    logger.info('Add to cart button is enabled');
  }
}
