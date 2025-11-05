/**
 * Environment configuration
 */

export interface EnvironmentConfig {
  name: string;
  baseUrl: string;
  apiBaseUrl: string;
  features: {
    enableVisualRegression: boolean;
    enableApiMocking: boolean;
    enablePerformanceTesting: boolean;
  };
  timeout: {
    default: number;
    navigation: number;
    action: number;
  };
}

/**
 * Development environment configuration
 */
export const devEnvironment: EnvironmentConfig = {
  name: 'development',
  baseUrl: process.env.DEV_URL || 'https://dev.example.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.dev.example.com',
  features: {
    enableVisualRegression: false,
    enableApiMocking: true,
    enablePerformanceTesting: false,
  },
  timeout: {
    default: 30000,
    navigation: 30000,
    action: 10000,
  },
};

/**
 * Staging environment configuration
 */
export const stagingEnvironment: EnvironmentConfig = {
  name: 'staging',
  baseUrl: process.env.STAGING_URL || 'https://staging.example.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.staging.example.com',
  features: {
    enableVisualRegression: true,
    enableApiMocking: false,
    enablePerformanceTesting: true,
  },
  timeout: {
    default: 30000,
    navigation: 30000,
    action: 10000,
  },
};

/**
 * Production environment configuration
 */
export const prodEnvironment: EnvironmentConfig = {
  name: 'production',
  baseUrl: process.env.PROD_URL || 'https://example.com',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  features: {
    enableVisualRegression: true,
    enableApiMocking: false,
    enablePerformanceTesting: false,
  },
  timeout: {
    default: 45000,
    navigation: 45000,
    action: 15000,
  },
};

/**
 * Get environment configuration based on NODE_ENV
 */
export function getEnvironment(): EnvironmentConfig {
  const env = process.env.NODE_ENV || 'development';

  switch (env.toLowerCase()) {
    case 'production':
    case 'prod':
      return prodEnvironment;
    case 'staging':
    case 'stage':
      return stagingEnvironment;
    case 'development':
    case 'dev':
    default:
      return devEnvironment;
  }
}

/**
 * Current environment configuration
 */
export const currentEnvironment = getEnvironment();
