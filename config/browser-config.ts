import { LaunchOptions, BrowserContextOptions } from '@playwright/test';

/**
 * Browser launch options for Chromium
 */
export const chromiumLaunchOptions: LaunchOptions = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO) || 0,
  args: [
    '--disable-blink-features=AutomationControlled',
    '--disable-web-security',
    '--disable-features=IsolateOrigins,site-per-process',
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-accelerated-2d-canvas',
    '--disable-gpu',
  ],
  chromiumSandbox: false,
  devtools: false,
};

/**
 * Browser launch options for Firefox
 */
export const firefoxLaunchOptions: LaunchOptions = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO) || 0,
  firefoxUserPrefs: {
    'media.navigator.streams.fake': true,
    'media.navigator.permission.disabled': true,
  },
};

/**
 * Browser launch options for WebKit
 */
export const webkitLaunchOptions: LaunchOptions = {
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOW_MO) || 0,
};

/**
 * Default browser context options
 */
export const defaultContextOptions: BrowserContextOptions = {
  viewport: { width: 1280, height: 720 },
  ignoreHTTPSErrors: true,
  acceptDownloads: true,
  locale: 'en-US',
  timezoneId: 'America/New_York',
  permissions: [],
  geolocation: undefined,
  colorScheme: 'light',
  hasTouch: false,
  isMobile: false,
  javaScriptEnabled: true,
  bypassCSP: false,
  offline: false,
  httpCredentials: undefined,
  deviceScaleFactor: 1,
  userAgent: undefined,
  extraHTTPHeaders: {
    'Accept-Language': 'en-US,en;q=0.9',
  },
};

/**
 * Mobile browser context options
 */
export const mobileContextOptions: BrowserContextOptions = {
  ...defaultContextOptions,
  viewport: { width: 375, height: 667 },
  hasTouch: true,
  isMobile: true,
  userAgent:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
};

/**
 * Tablet browser context options
 */
export const tabletContextOptions: BrowserContextOptions = {
  ...defaultContextOptions,
  viewport: { width: 768, height: 1024 },
  hasTouch: true,
  isMobile: false,
  userAgent:
    'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1',
};

/**
 * Desktop HD browser context options
 */
export const desktopHDContextOptions: BrowserContextOptions = {
  ...defaultContextOptions,
  viewport: { width: 1920, height: 1080 },
};

/**
 * Context options with authentication
 * @param authFile - Path to authentication state file
 */
export function contextWithAuth(authFile: string): BrowserContextOptions {
  return {
    ...defaultContextOptions,
    storageState: authFile,
  };
}

/**
 * Context options with specific permissions
 * @param permissions - Array of permissions to grant
 */
export function contextWithPermissions(permissions: string[]): BrowserContextOptions {
  return {
    ...defaultContextOptions,
    permissions,
  };
}

/**
 * Context options with geolocation
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 */
export function contextWithGeolocation(
  latitude: number,
  longitude: number,
): BrowserContextOptions {
  return {
    ...defaultContextOptions,
    geolocation: { latitude, longitude },
    permissions: ['geolocation'],
  };
}

/**
 * Context options for offline testing
 */
export const offlineContextOptions: BrowserContextOptions = {
  ...defaultContextOptions,
  offline: true,
};

/**
 * Context options with custom user agent
 * @param userAgent - Custom user agent string
 */
export function contextWithUserAgent(userAgent: string): BrowserContextOptions {
  return {
    ...defaultContextOptions,
    userAgent,
  };
}

/**
 * Context options for dark mode
 */
export const darkModeContextOptions: BrowserContextOptions = {
  ...defaultContextOptions,
  colorScheme: 'dark',
};

/**
 * Context options with HTTP credentials
 * @param username - Username
 * @param password - Password
 */
export function contextWithHttpAuth(username: string, password: string): BrowserContextOptions {
  return {
    ...defaultContextOptions,
    httpCredentials: { username, password },
  };
}

/**
 * Get browser launch options by browser type
 * @param browserType - Type of browser (chromium, firefox, webkit)
 */
export function getBrowserLaunchOptions(
  browserType: 'chromium' | 'firefox' | 'webkit',
): LaunchOptions {
  switch (browserType) {
    case 'chromium':
      return chromiumLaunchOptions;
    case 'firefox':
      return firefoxLaunchOptions;
    case 'webkit':
      return webkitLaunchOptions;
    default:
      return chromiumLaunchOptions;
  }
}
