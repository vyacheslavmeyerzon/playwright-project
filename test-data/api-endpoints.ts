import { API_ENDPOINTS } from '../config/constants';

/**
 * Replace URL parameters with actual values
 * @param endpoint - API endpoint with parameters
 * @param params - Parameter values
 */
export function buildEndpoint(endpoint: string, params: Record<string, string | number>): string {
  let url = endpoint;
  Object.entries(params).forEach(([key, value]) => {
    url = url.replace(`:${key}`, String(value));
  });
  return url;
}

/**
 * Authentication endpoints
 */
export const authEndpoints = {
  login: API_ENDPOINTS.LOGIN,
  logout: API_ENDPOINTS.LOGOUT,
  register: API_ENDPOINTS.REGISTER,
  refreshToken: API_ENDPOINTS.REFRESH_TOKEN,
};

/**
 * User endpoints
 */
export const userEndpoints = {
  getAll: API_ENDPOINTS.USERS,
  getById: (id: string | number) => buildEndpoint(API_ENDPOINTS.USER_BY_ID, { id }),
  getProfile: API_ENDPOINTS.USER_PROFILE,
  create: API_ENDPOINTS.USERS,
  update: (id: string | number) => buildEndpoint(API_ENDPOINTS.USER_BY_ID, { id }),
  delete: (id: string | number) => buildEndpoint(API_ENDPOINTS.USER_BY_ID, { id }),
};

/**
 * Product endpoints
 */
export const productEndpoints = {
  getAll: API_ENDPOINTS.PRODUCTS,
  getById: (id: string | number) => buildEndpoint(API_ENDPOINTS.PRODUCT_BY_ID, { id }),
  getCategories: API_ENDPOINTS.PRODUCT_CATEGORIES,
  create: API_ENDPOINTS.PRODUCTS,
  update: (id: string | number) => buildEndpoint(API_ENDPOINTS.PRODUCT_BY_ID, { id }),
  delete: (id: string | number) => buildEndpoint(API_ENDPOINTS.PRODUCT_BY_ID, { id }),
  search: (query: string) => `${API_ENDPOINTS.PRODUCTS}?q=${encodeURIComponent(query)}`,
  filter: (category: string) => `${API_ENDPOINTS.PRODUCTS}?category=${encodeURIComponent(category)}`,
};

/**
 * Order endpoints
 */
export const orderEndpoints = {
  getAll: API_ENDPOINTS.ORDERS,
  getById: (id: string | number) => buildEndpoint(API_ENDPOINTS.ORDER_BY_ID, { id }),
  create: API_ENDPOINTS.ORDERS,
  update: (id: string | number) => buildEndpoint(API_ENDPOINTS.ORDER_BY_ID, { id }),
  cancel: (id: string | number) => `${buildEndpoint(API_ENDPOINTS.ORDER_BY_ID, { id })}/cancel`,
  getUserOrders: (userId: string | number) => `${API_ENDPOINTS.ORDERS}?userId=${userId}`,
};

/**
 * Cart endpoints
 */
export const cartEndpoints = {
  get: API_ENDPOINTS.CART,
  addItem: API_ENDPOINTS.CART_ADD_ITEM,
  updateItem: (id: string | number) =>
    buildEndpoint(API_ENDPOINTS.CART_UPDATE_ITEM, { id }),
  removeItem: (id: string | number) =>
    buildEndpoint(API_ENDPOINTS.CART_REMOVE_ITEM, { id }),
  clear: `${API_ENDPOINTS.CART}/clear`,
};

/**
 * Sample API request payloads
 */
export const samplePayloads = {
  login: {
    email: 'user@example.com',
    password: 'Password123!',
  },
  register: {
    email: 'newuser@example.com',
    password: 'Password123!',
    firstName: 'New',
    lastName: 'User',
  },
  createUser: {
    email: 'testuser@example.com',
    password: 'Test123!',
    firstName: 'Test',
    lastName: 'User',
    role: 'user',
  },
  updateUser: {
    firstName: 'Updated',
    lastName: 'Name',
  },
  createProduct: {
    name: 'Test Product',
    description: 'Test product description',
    price: 99.99,
    category: 'Electronics',
    sku: 'TEST-SKU-001',
    inStock: true,
  },
  updateProduct: {
    price: 89.99,
    inStock: false,
  },
  createOrder: {
    items: [
      {
        productId: 'PROD001',
        quantity: 2,
        price: 99.99,
      },
    ],
    shippingAddress: {
      street: '123 Test St',
      city: 'Test City',
      state: 'TC',
      zipCode: '12345',
      country: 'USA',
    },
    paymentMethod: 'credit_card',
  },
  addToCart: {
    productId: 'PROD001',
    quantity: 1,
  },
  updateCartItem: {
    quantity: 3,
  },
};

/**
 * Sample API query parameters
 */
export const sampleQueryParams = {
  pagination: {
    page: 1,
    limit: 10,
    offset: 0,
  },
  sorting: {
    sortBy: 'createdAt',
    order: 'desc',
  },
  filtering: {
    status: 'active',
    category: 'electronics',
  },
  search: {
    q: 'laptop',
    fields: 'name,description',
  },
};

/**
 * Build URL with query parameters
 * @param baseUrl - Base URL
 * @param params - Query parameters
 */
export function buildUrlWithParams(baseUrl: string, params: Record<string, any>): string {
  const url = new URL(baseUrl, process.env.API_BASE_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value));
    }
  });
  return url.toString();
}

/**
 * Get paginated endpoint
 * @param endpoint - Base endpoint
 * @param page - Page number
 * @param limit - Items per page
 */
export function getPaginatedEndpoint(endpoint: string, page = 1, limit = 10): string {
  return buildUrlWithParams(endpoint, { page, limit });
}

/**
 * Get sorted endpoint
 * @param endpoint - Base endpoint
 * @param sortBy - Sort field
 * @param order - Sort order (asc/desc)
 */
export function getSortedEndpoint(
  endpoint: string,
  sortBy: string,
  order: 'asc' | 'desc' = 'asc',
): string {
  return buildUrlWithParams(endpoint, { sortBy, order });
}

/**
 * Get filtered endpoint
 * @param endpoint - Base endpoint
 * @param filters - Filter parameters
 */
export function getFilteredEndpoint(endpoint: string, filters: Record<string, any>): string {
  return buildUrlWithParams(endpoint, filters);
}
