/**
 * Test configuration
 * Contains test-specific settings and timeouts
 */

export const testConfig = {
  /**
   * Timeouts (in milliseconds)
   */
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 30000,
    veryLong: 60000,
    apiCall: 15000,
    pageLoad: 30000,
  },

  /**
   * Retry configuration
   */
  retries: {
    default: 0,
    ci: 2,
    flaky: 3,
    maxApiRetries: 3,
  },

  /**
   * Wait configuration
   */
  waits: {
    animation: 300,
    shortDelay: 500,
    mediumDelay: 1000,
    longDelay: 2000,
    betweenActions: 100,
  },

  /**
   * Screenshot configuration
   */
  screenshots: {
    onFailure: true,
    fullPage: true,
    quality: 90,
    type: 'png' as const,
    directory: 'reports/screenshots',
  },

  /**
   * Video configuration
   */
  videos: {
    enabled: false,
    onFailure: true,
    directory: 'reports/videos',
    size: { width: 1280, height: 720 },
  },

  /**
   * Trace configuration
   */
  traces: {
    enabled: true,
    onFirstRetry: true,
    directory: 'reports/traces',
    screenshots: true,
    snapshots: true,
  },

  /**
   * Parallel execution configuration
   */
  parallel: {
    workers: process.env.CI ? 2 : 4,
    fullyParallel: true,
    maxFailures: process.env.CI ? 10 : undefined,
  },

  /**
   * Test data configuration
   */
  testData: {
    defaultPassword: 'Test123!',
    defaultEmail: 'test@example.com',
    cleanupAfterTests: true,
  },

  /**
   * API configuration
   */
  api: {
    timeout: 30000,
    retries: 3,
    retryDelay: 1000,
    ignoreHttpsErrors: true,
  },

  /**
   * Visual regression configuration
   */
  visualRegression: {
    enabled: process.env.ENABLE_VISUAL_REGRESSION === 'true',
    threshold: 0.2,
    maxDiffPixels: 100,
    updateSnapshots: process.env.UPDATE_SNAPSHOTS === 'true',
  },

  /**
   * Performance testing configuration
   */
  performance: {
    enabled: process.env.ENABLE_PERFORMANCE_TESTING === 'true',
    thresholds: {
      firstContentfulPaint: 2000,
      largestContentfulPaint: 2500,
      timeToInteractive: 3500,
      totalBlockingTime: 300,
      cumulativeLayoutShift: 0.1,
    },
  },

  /**
   * Accessibility testing configuration
   */
  accessibility: {
    enabled: true,
    detailedReport: true,
    violationSeverities: ['critical', 'serious', 'moderate'],
  },

  /**
   * Browser configuration
   */
  browser: {
    defaultBrowser: 'chromium',
    headless: process.env.HEADLESS !== 'false',
    slowMo: Number(process.env.SLOW_MO) || 0,
    devtools: false,
  },

  /**
   * Viewport configuration
   */
  viewport: {
    desktop: { width: 1280, height: 720 },
    tablet: { width: 768, height: 1024 },
    mobile: { width: 375, height: 667 },
  },

  /**
   * Logging configuration
   */
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    console: true,
    file: true,
    directory: 'logs',
  },

  /**
   * Reporting configuration
   */
  reporting: {
    html: true,
    json: true,
    junit: true,
    allure: false,
    outputDirectory: 'reports',
  },
};

/**
 * Get timeout value
 * @param key - Timeout key
 */
export function getTimeout(key: keyof typeof testConfig.timeouts): number {
  return testConfig.timeouts[key];
}

/**
 * Get wait value
 * @param key - Wait key
 */
export function getWait(key: keyof typeof testConfig.waits): number {
  return testConfig.waits[key];
}

/**
 * Check if feature is enabled
 * @param feature - Feature name
 */
export function isFeatureEnabled(
  feature:
    | 'visualRegression'
    | 'performance'
    | 'accessibility'
    | 'videos'
    | 'traces'
    | 'screenshots',
): boolean {
  switch (feature) {
    case 'visualRegression':
      return testConfig.visualRegression.enabled;
    case 'performance':
      return testConfig.performance.enabled;
    case 'accessibility':
      return testConfig.accessibility.enabled;
    case 'videos':
      return testConfig.videos.enabled;
    case 'traces':
      return testConfig.traces.enabled;
    case 'screenshots':
      return testConfig.screenshots.onFailure;
    default:
      return false;
  }
}
