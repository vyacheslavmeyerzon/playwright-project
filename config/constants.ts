/**
 * Application constants
 * Define all constant values used across the framework
 */

/**
 * User roles
 */
export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MANAGER: 'manager',
  GUEST: 'guest',
} as const;

/**
 * Test tags for selective execution
 */
export const TEST_TAGS = {
  SMOKE: '@smoke',
  REGRESSION: '@regression',
  CRITICAL: '@critical',
  E2E: '@e2e',
  API: '@api',
  VISUAL: '@visual',
  FLAKY: '@flaky',
  SLOW: '@slow',
} as const;

/**
 * HTTP status codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

/**
 * Common selectors (data-testid)
 */
export const SELECTORS = {
  // Navigation
  NAV_HOME: '[data-testid="nav-home"]',
  NAV_PRODUCTS: '[data-testid="nav-products"]',
  NAV_CART: '[data-testid="nav-cart"]',
  NAV_PROFILE: '[data-testid="nav-profile"]',
  NAV_LOGOUT: '[data-testid="nav-logout"]',

  // Forms
  INPUT_EMAIL: '[data-testid="input-email"]',
  INPUT_PASSWORD: '[data-testid="input-password"]',
  BUTTON_SUBMIT: '[data-testid="button-submit"]',
  BUTTON_CANCEL: '[data-testid="button-cancel"]',

  // Common elements
  LOADING_SPINNER: '[data-testid="loading-spinner"]',
  ERROR_MESSAGE: '[data-testid="error-message"]',
  SUCCESS_MESSAGE: '[data-testid="success-message"]',
  MODAL: '[data-testid="modal"]',
  MODAL_CLOSE: '[data-testid="modal-close"]',
} as const;

/**
 * Common error messages
 */
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PASSWORD: 'Password must be at least 8 characters',
  LOGIN_FAILED: 'Invalid email or password',
  NETWORK_ERROR: 'Network error. Please try again.',
  SERVER_ERROR: 'Server error. Please try again later.',
  NOT_FOUND: 'The requested resource was not found',
  UNAUTHORIZED: 'You are not authorized to perform this action',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in',
  LOGOUT_SUCCESS: 'Successfully logged out',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  ITEM_ADDED: 'Item added to cart',
  ORDER_PLACED: 'Order placed successfully',
} as const;

/**
 * Routes/URLs
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/products/:id',
  CART: '/cart',
  CHECKOUT: '/checkout',
  ORDERS: '/orders',
  ORDER_DETAIL: '/orders/:id',
  SETTINGS: '/settings',
  LOGOUT: '/logout',
} as const;

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/api/auth/login',
  LOGOUT: '/api/auth/logout',
  REGISTER: '/api/auth/register',
  REFRESH_TOKEN: '/api/auth/refresh',

  // Users
  USERS: '/api/users',
  USER_BY_ID: '/api/users/:id',
  USER_PROFILE: '/api/users/profile',

  // Products
  PRODUCTS: '/api/products',
  PRODUCT_BY_ID: '/api/products/:id',
  PRODUCT_CATEGORIES: '/api/products/categories',

  // Orders
  ORDERS: '/api/orders',
  ORDER_BY_ID: '/api/orders/:id',

  // Cart
  CART: '/api/cart',
  CART_ADD_ITEM: '/api/cart/items',
  CART_UPDATE_ITEM: '/api/cart/items/:id',
  CART_REMOVE_ITEM: '/api/cart/items/:id',
} as const;

/**
 * Wait times (milliseconds)
 */
export const WAIT_TIMES = {
  VERY_SHORT: 500,
  SHORT: 1000,
  MEDIUM: 3000,
  LONG: 5000,
  VERY_LONG: 10000,
  ANIMATION: 300,
} as const;

/**
 * Timeouts (milliseconds)
 */
export const TIMEOUTS = {
  DEFAULT: 30000,
  SHORT: 5000,
  MEDIUM: 10000,
  LONG: 30000,
  VERY_LONG: 60000,
  API: 15000,
  PAGE_LOAD: 30000,
} as const;

/**
 * File paths
 */
export const FILE_PATHS = {
  SCREENSHOTS: 'reports/screenshots',
  VIDEOS: 'reports/videos',
  TRACES: 'reports/traces',
  LOGS: 'logs',
  TEST_DATA: 'test-data',
  AUTH_STATE: '.auth',
  REPORTS: 'reports',
} as const;

/**
 * Regular expressions
 */
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_US: /^\d{3}-\d{3}-\d{4}$/,
  ZIP_CODE_US: /^\d{5}(-\d{4})?$/,
  URL: /^https?:\/\/.+/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  NUMERIC: /^\d+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
} as const;

/**
 * Product categories
 */
export const PRODUCT_CATEGORIES = {
  ELECTRONICS: 'Electronics',
  CLOTHING: 'Clothing',
  BOOKS: 'Books',
  HOME: 'Home & Garden',
  SPORTS: 'Sports & Outdoors',
  TOYS: 'Toys & Games',
} as const;

/**
 * Order statuses
 */
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
} as const;

/**
 * Payment methods
 */
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  PAYPAL: 'paypal',
  BANK_TRANSFER: 'bank_transfer',
  CASH_ON_DELIVERY: 'cash_on_delivery',
} as const;

/**
 * Browser types
 */
export const BROWSERS = {
  CHROMIUM: 'chromium',
  FIREFOX: 'firefox',
  WEBKIT: 'webkit',
} as const;

/**
 * Device types
 */
export const DEVICES = {
  DESKTOP: 'desktop',
  TABLET: 'tablet',
  MOBILE: 'mobile',
} as const;

/**
 * Environment names
 */
export const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  STAGING: 'staging',
  PRODUCTION: 'production',
} as const;
