import { expect, Locator, Page, APIResponse } from '@playwright/test';

/**
 * Soft assertion helper - continues test execution on failure
 * @param locator - Element locator
 * @param expectedText - Expected text
 */
export async function softAssertText(locator: Locator, expectedText: string): Promise<void> {
  await expect.soft(locator).toHaveText(expectedText);
}

/**
 * Assert element is visible with custom message
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertElementVisible(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should be visible`).toBeVisible();
}

/**
 * Assert element is not visible
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertElementNotVisible(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should not be visible`).toBeHidden();
}

/**
 * Assert element contains text
 * @param locator - Element locator
 * @param text - Expected text
 * @param elementName - Name of element for error message
 */
export async function assertContainsText(
  locator: Locator,
  text: string | RegExp,
  elementName: string,
): Promise<void> {
  await expect(locator, `${elementName} should contain text: ${text}`).toContainText(text);
}

/**
 * Assert element has exact text
 * @param locator - Element locator
 * @param text - Expected text
 * @param elementName - Name of element for error message
 */
export async function assertHasText(
  locator: Locator,
  text: string | RegExp,
  elementName: string,
): Promise<void> {
  await expect(locator, `${elementName} should have text: ${text}`).toHaveText(text);
}

/**
 * Assert element is enabled
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertEnabled(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should be enabled`).toBeEnabled();
}

/**
 * Assert element is disabled
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertDisabled(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should be disabled`).toBeDisabled();
}

/**
 * Assert element is checked
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertChecked(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should be checked`).toBeChecked();
}

/**
 * Assert element is not checked
 * @param locator - Element locator
 * @param elementName - Name of element for error message
 */
export async function assertNotChecked(locator: Locator, elementName: string): Promise<void> {
  await expect(locator, `${elementName} should not be checked`).not.toBeChecked();
}

/**
 * Assert element count
 * @param locator - Element locator
 * @param expectedCount - Expected count
 * @param elementName - Name of element for error message
 */
export async function assertElementCount(
  locator: Locator,
  expectedCount: number,
  elementName: string,
): Promise<void> {
  await expect(locator, `${elementName} count should be ${expectedCount}`).toHaveCount(expectedCount);
}

/**
 * Assert page URL
 * @param page - Page object
 * @param expectedUrl - Expected URL (string or RegExp)
 */
export async function assertUrl(page: Page, expectedUrl: string | RegExp): Promise<void> {
  await expect(page, `URL should be ${expectedUrl}`).toHaveURL(expectedUrl);
}

/**
 * Assert page title
 * @param page - Page object
 * @param expectedTitle - Expected title (string or RegExp)
 */
export async function assertTitle(page: Page, expectedTitle: string | RegExp): Promise<void> {
  await expect(page, `Title should be ${expectedTitle}`).toHaveTitle(expectedTitle);
}

/**
 * Assert element has attribute with value
 * @param locator - Element locator
 * @param attribute - Attribute name
 * @param value - Expected attribute value
 */
export async function assertAttribute(
  locator: Locator,
  attribute: string,
  value: string | RegExp,
): Promise<void> {
  await expect(locator).toHaveAttribute(attribute, value);
}

/**
 * Assert element has CSS property with value
 * @param locator - Element locator
 * @param property - CSS property name
 * @param value - Expected CSS value
 */
export async function assertCssProperty(
  locator: Locator,
  property: string,
  value: string | RegExp,
): Promise<void> {
  await expect(locator).toHaveCSS(property, value);
}

/**
 * Assert element has class
 * @param locator - Element locator
 * @param className - Expected class name
 */
export async function assertHasClass(locator: Locator, className: string | RegExp): Promise<void> {
  await expect(locator).toHaveClass(className);
}

/**
 * Assert API response status
 * @param response - API response
 * @param expectedStatus - Expected status code
 */
export async function assertResponseStatus(
  response: APIResponse,
  expectedStatus: number,
): Promise<void> {
  expect(response.status(), `Response status should be ${expectedStatus}`).toBe(expectedStatus);
}

/**
 * Assert API response is OK (2xx)
 * @param response - API response
 */
export async function assertResponseOk(response: APIResponse): Promise<void> {
  expect(response.ok(), 'Response should be successful (2xx)').toBeTruthy();
}

/**
 * Assert JSON response contains property
 * @param response - API response
 * @param propertyPath - Property path (e.g., 'data.user.name')
 */
export async function assertJsonProperty(
  response: APIResponse,
  propertyPath: string,
): Promise<void> {
  const json = await response.json();
  const value = getNestedProperty(json, propertyPath);
  expect(value, `Response should contain property: ${propertyPath}`).toBeDefined();
}

/**
 * Assert JSON response property has value
 * @param response - API response
 * @param propertyPath - Property path
 * @param expectedValue - Expected value
 */
export async function assertJsonPropertyValue(
  response: APIResponse,
  propertyPath: string,
  expectedValue: any,
): Promise<void> {
  const json = await response.json();
  const value = getNestedProperty(json, propertyPath);
  expect(value, `Property ${propertyPath} should have value ${expectedValue}`).toBe(expectedValue);
}

/**
 * Assert array length
 * @param array - Array to check
 * @param expectedLength - Expected length
 * @param arrayName - Name for error message
 */
export function assertArrayLength(array: any[], expectedLength: number, arrayName = 'Array'): void {
  expect(array.length, `${arrayName} length should be ${expectedLength}`).toBe(expectedLength);
}

/**
 * Assert object contains properties
 * @param obj - Object to check
 * @param properties - Expected properties
 */
export function assertObjectContains(obj: any, properties: Record<string, any>): void {
  expect(obj).toMatchObject(properties);
}

/**
 * Helper to get nested property value
 * @param obj - Object to search
 * @param path - Property path (dot notation)
 */
function getNestedProperty(obj: any, path: string): any {
  return path.split('.').reduce((curr, prop) => curr?.[prop], obj);
}

/**
 * Assert multiple conditions (all must pass)
 * @param assertions - Array of assertion functions
 */
export async function assertAll(assertions: (() => Promise<void>)[]): Promise<void> {
  await Promise.all(assertions.map((assertion) => assertion()));
}

/**
 * Assert screenshot matches baseline
 * @param locator - Element locator or page
 * @param name - Screenshot name
 * @param options - Screenshot options
 */
export async function assertScreenshot(
  locator: Locator | Page,
  name: string,
  options?: { maxDiffPixels?: number; threshold?: number },
): Promise<void> {
  await expect(locator).toHaveScreenshot(`${name}.png`, options);
}
