import { APIRequestContext, APIResponse } from '@playwright/test';
import { logger } from '../logger';

/**
 * Options for API requests
 */
export interface RequestOptions {
  headers?: Record<string, string>;
  data?: any;
  params?: Record<string, string | number | boolean>;
  timeout?: number;
  retries?: number;
}

/**
 * BaseAPI class for API testing
 * Provides common methods for making HTTP requests
 */
export abstract class BaseAPI {
  protected readonly request: APIRequestContext;
  protected readonly baseURL: string;
  protected defaultHeaders: Record<string, string>;

  constructor(request: APIRequestContext, baseURL?: string) {
    this.request = request;
    this.baseURL = baseURL || process.env.API_BASE_URL || '';
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
  }

  /**
   * Set default headers for all requests
   * @param headers - Headers to set
   */
  setDefaultHeaders(headers: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }

  /**
   * Add authentication token to headers
   * @param token - Authentication token
   * @param type - Token type (Bearer, Basic, etc.)
   */
  setAuthToken(token: string, type = 'Bearer'): void {
    this.defaultHeaders['Authorization'] = `${type} ${token}`;
  }

  /**
   * Build full URL with query parameters
   * @param endpoint - API endpoint
   * @param params - Query parameters
   */
  private buildUrl(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(endpoint, this.baseURL);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }
    return url.toString();
  }

  /**
   * Merge headers
   * @param customHeaders - Custom headers for specific request
   */
  private mergeHeaders(customHeaders?: Record<string, string>): Record<string, string> {
    return { ...this.defaultHeaders, ...customHeaders };
  }

  /**
   * Make a GET request with retry logic
   * @param endpoint - API endpoint
   * @param options - Request options
   */
  async get(endpoint: string, options: RequestOptions = {}): Promise<APIResponse> {
    const { headers, params, timeout, retries = 0 } = options;
    const url = this.buildUrl(endpoint, params);

    logger.info(`GET ${url}`);

    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await this.request.get(url, {
          headers: this.mergeHeaders(headers),
          timeout,
        });

        logger.info(`GET ${url} - Status: ${response.status()}`);
        return response;
      } catch (error) {
        lastError = error as Error;
        logger.warn(`GET ${url} - Attempt ${attempt + 1} failed: ${lastError.message}`);
        if (attempt < retries) {
          await this.delay(1000 * (attempt + 1)); // Exponential backoff
        }
      }
    }

    throw lastError;
  }

  /**
   * Make a POST request with retry logic
   * @param endpoint - API endpoint
   * @param options - Request options
   */
  async post(endpoint: string, options: RequestOptions = {}): Promise<APIResponse> {
    const { headers, data, params, timeout, retries = 0 } = options;
    const url = this.buildUrl(endpoint, params);

    logger.info(`POST ${url}`);

    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await this.request.post(url, {
          headers: this.mergeHeaders(headers),
          data,
          timeout,
        });

        logger.info(`POST ${url} - Status: ${response.status()}`);
        return response;
      } catch (error) {
        lastError = error as Error;
        logger.warn(`POST ${url} - Attempt ${attempt + 1} failed: ${lastError.message}`);
        if (attempt < retries) {
          await this.delay(1000 * (attempt + 1));
        }
      }
    }

    throw lastError;
  }

  /**
   * Make a PUT request
   * @param endpoint - API endpoint
   * @param options - Request options
   */
  async put(endpoint: string, options: RequestOptions = {}): Promise<APIResponse> {
    const { headers, data, params, timeout } = options;
    const url = this.buildUrl(endpoint, params);

    logger.info(`PUT ${url}`);

    const response = await this.request.put(url, {
      headers: this.mergeHeaders(headers),
      data,
      timeout,
    });

    logger.info(`PUT ${url} - Status: ${response.status()}`);
    return response;
  }

  /**
   * Make a PATCH request
   * @param endpoint - API endpoint
   * @param options - Request options
   */
  async patch(endpoint: string, options: RequestOptions = {}): Promise<APIResponse> {
    const { headers, data, params, timeout } = options;
    const url = this.buildUrl(endpoint, params);

    logger.info(`PATCH ${url}`);

    const response = await this.request.patch(url, {
      headers: this.mergeHeaders(headers),
      data,
      timeout,
    });

    logger.info(`PATCH ${url} - Status: ${response.status()}`);
    return response;
  }

  /**
   * Make a DELETE request
   * @param endpoint - API endpoint
   * @param options - Request options
   */
  async delete(endpoint: string, options: RequestOptions = {}): Promise<APIResponse> {
    const { headers, params, timeout } = options;
    const url = this.buildUrl(endpoint, params);

    logger.info(`DELETE ${url}`);

    const response = await this.request.delete(url, {
      headers: this.mergeHeaders(headers),
      timeout,
    });

    logger.info(`DELETE ${url} - Status: ${response.status()}`);
    return response;
  }

  /**
   * Parse JSON response
   * @param response - API response
   */
  async getJsonResponse<T>(response: APIResponse): Promise<T> {
    return await response.json();
  }

  /**
   * Parse text response
   * @param response - API response
   */
  async getTextResponse(response: APIResponse): Promise<string> {
    return await response.text();
  }

  /**
   * Get response headers
   * @param response - API response
   */
  getHeaders(response: APIResponse): Record<string, string> {
    return response.headers();
  }

  /**
   * Get response status
   * @param response - API response
   */
  getStatus(response: APIResponse): number {
    return response.status();
  }

  /**
   * Check if response is successful (2xx)
   * @param response - API response
   */
  isSuccessful(response: APIResponse): boolean {
    return response.ok();
  }

  /**
   * Delay helper for retry logic
   * @param ms - Milliseconds to delay
   */
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Assert response status
   * @param response - API response
   * @param expectedStatus - Expected status code
   */
  async assertStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    const actualStatus = response.status();
    if (actualStatus !== expectedStatus) {
      const body = await response.text();
      throw new Error(
        `Expected status ${expectedStatus} but got ${actualStatus}. Response: ${body}`,
      );
    }
  }

  /**
   * Assert response is successful (2xx)
   * @param response - API response
   */
  async assertOk(response: APIResponse): Promise<void> {
    if (!response.ok()) {
      const body = await response.text();
      throw new Error(`Expected successful response but got ${response.status()}. Response: ${body}`);
    }
  }
}
