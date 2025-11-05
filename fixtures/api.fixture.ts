import { test as base, APIRequestContext } from '@playwright/test';
import { BaseAPI } from '../utils/api/BaseAPI';
import { currentEnvironment } from '../config/environments';
import { logger } from '../utils/logger';

/**
 * API fixture for testing
 */
class TestAPI extends BaseAPI {
  constructor(request: APIRequestContext) {
    super(request, currentEnvironment.apiBaseUrl);
  }

  /**
   * Health check endpoint
   */
  async healthCheck() {
    return await this.get('/health');
  }

  /**
   * Login and get auth token
   */
  async login(email: string, password: string): Promise<string> {
    const response = await this.post('/api/auth/login', {
      data: { email, password },
    });

    await this.assertOk(response);

    const body = await this.getJsonResponse<{ token: string }>(response);
    return body.token;
  }

  /**
   * Get all users
   */
  async getUsers() {
    return await this.get('/api/users');
  }

  /**
   * Get user by ID
   */
  async getUserById(id: string | number) {
    return await this.get(`/api/users/${id}`);
  }

  /**
   * Create user
   */
  async createUser(userData: any) {
    return await this.post('/api/users', { data: userData });
  }

  /**
   * Update user
   */
  async updateUser(id: string | number, userData: any) {
    return await this.put(`/api/users/${id}`, { data: userData });
  }

  /**
   * Delete user
   */
  async deleteUser(id: string | number) {
    return await this.delete(`/api/users/${id}`);
  }

  /**
   * Get all products
   */
  async getProducts(params?: { category?: string; limit?: number }) {
    return await this.get('/api/products', { params });
  }

  /**
   * Get product by ID
   */
  async getProductById(id: string | number) {
    return await this.get(`/api/products/${id}`);
  }

  /**
   * Create product
   */
  async createProduct(productData: any) {
    return await this.post('/api/products', { data: productData });
  }

  /**
   * Update product
   */
  async updateProduct(id: string | number, productData: any) {
    return await this.put(`/api/products/${id}`, { data: productData });
  }

  /**
   * Delete product
   */
  async deleteProduct(id: string | number) {
    return await this.delete(`/api/products/${id}`);
  }

  /**
   * Get orders
   */
  async getOrders() {
    return await this.get('/api/orders');
  }

  /**
   * Create order
   */
  async createOrder(orderData: any) {
    return await this.post('/api/orders', { data: orderData });
  }
}

/**
 * API fixtures
 */
export type ApiFixtures = {
  api: TestAPI;
  authenticatedApi: TestAPI;
};

/**
 * Extended test with API fixtures
 */
export const test = base.extend<ApiFixtures>({
  /**
   * Basic API fixture (no authentication)
   */
  api: async ({ request }, use) => {
    const api = new TestAPI(request);
    await use(api);
  },

  /**
   * Authenticated API fixture
   */
  authenticatedApi: async ({ request }, use) => {
    const api = new TestAPI(request);

    // Login and set auth token
    const email = process.env.USER_USERNAME || 'user@example.com';
    const password = process.env.USER_PASSWORD || 'User123!';

    try {
      const token = await api.login(email, password);
      api.setAuthToken(token);
      logger.info('API authentication successful');
    } catch (error) {
      logger.warn('API authentication failed, continuing without auth');
    }

    await use(api);
  },
});

export { expect } from '@playwright/test';
