# Playwright Test Automation Framework - Complete Guide

This document provides a comprehensive guide to using and extending this Playwright test automation framework.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Getting Started](#getting-started)
3. [Architecture](#architecture)
4. [Writing Tests](#writing-tests)
5. [Best Practices](#best-practices)
6. [Advanced Features](#advanced-features)
7. [Utils and Helpers](#utils-and-helpers)
8. [Configuration](#configuration)
9. [Troubleshooting](#troubleshooting)
10. [Code Templates](#code-templates)
11. [Project Customization](#project-customization)

---

## 1. Project Overview

### Architecture

This framework follows industry best practices and design patterns:

- **Page Object Model (POM)**: Encapsulates page-specific logic and locators
- **Component Pattern**: Reusable UI components (Header, Modal, Form, etc.)
- **Fixtures**: Playwright's powerful dependency injection system
- **Data-Driven Testing**: Externalized test data
- **Layered Architecture**: Clear separation of concerns

### Folder Structure

```
playwright-framework/
├── tests/                  # Test files
│   ├── e2e/               # End-to-end tests
│   ├── api/               # API tests
│   └── visual/            # Visual regression tests
├── pages/                 # Page Objects
├── components/            # Reusable components
├── fixtures/              # Test fixtures
├── utils/                 # Utility functions
│   ├── helpers/          # Helper functions
│   └── api/              # API utilities
├── config/               # Configuration files
├── test-data/            # Test data
├── reports/              # Test reports (generated)
└── .github/workflows/    # CI/CD workflows
```

### Design Patterns Used

1. **Page Object Model**: Each page is represented by a class
2. **Factory Pattern**: Data generators create test data
3. **Fixture Pattern**: Playwright fixtures for dependency injection
4. **Builder Pattern**: Complex data creation
5. **Singleton Pattern**: Configuration management

---

## 2. Getting Started

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd playwright-framework

# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers

# Or install with system dependencies
npm run install:browsers:deps
```

### Environment Setup

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your application URLs and credentials:
```env
BASE_URL=https://your-app.com
API_BASE_URL=https://api.your-app.com
ADMIN_USERNAME=your-admin@email.com
ADMIN_PASSWORD=your-password
```

### Running Your First Test

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests in UI mode (interactive)
npm run test:ui

# Run specific test file
npx playwright test tests/e2e/login.spec.ts

# Run tests with specific tag
npm run test:smoke
```

### View Test Reports

```bash
npm run test:report
```

---

## 3. Architecture

### Base Classes

#### BasePage

Located in `pages/BasePage.ts`, provides common methods for all pages:

```typescript
export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  // Common methods: navigate(), click(), fill(), etc.
}
```

**Key Features**:
- Automatic waiting for elements
- Built-in assertions
- Screenshot capabilities
- Navigation helpers

#### BaseComponent

Located in `components/BaseComponent.ts`, for reusable UI components:

```typescript
export abstract class BaseComponent {
  protected readonly page: Page;
  protected readonly rootLocator: Locator;

  // Common component methods
}
```

#### BaseAPI

Located in `utils/api/BaseAPI.ts`, for API testing:

```typescript
export abstract class BaseAPI {
  protected readonly request: APIRequestContext;

  // HTTP methods with retry logic
  async get(), post(), put(), delete()
}
```

### Fixtures

Fixtures provide reusable setup and teardown:

1. **auth.fixture.ts**: Authentication states
2. **pages.fixture.ts**: Page Object instances
3. **api.fixture.ts**: API client instances
4. **test-data.fixture.ts**: Test data management

---

## 4. Writing Tests

### Creating a New Page Object

**Step 1**: Create a new file in `pages/` directory:

```typescript
// pages/MyNewPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../config/constants';

export class MyNewPage extends BasePage {
  protected readonly path = ROUTES.MY_NEW_PAGE;

  // Define locators
  private readonly myButton: Locator;
  private readonly myInput: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators (prefer data-testid)
    this.myButton = page.locator('[data-testid="my-button"]');
    this.myInput = page.locator('[data-testid="my-input"]');
  }

  // Define page actions
  async clickMyButton(): Promise<void> {
    await this.click(this.myButton);
  }

  async fillMyInput(value: string): Promise<void> {
    await this.fill(this.myInput, value);
  }

  // Override if needed
  protected async waitForPageLoad(): Promise<void> {
    await this.myButton.waitFor({ state: 'visible' });
  }
}
```

**Step 2**: Add to fixtures (optional but recommended):

```typescript
// fixtures/pages.fixture.ts
export type PageFixtures = {
  // ... existing fixtures
  myNewPage: MyNewPage;
};

export const test = base.extend<PageFixtures>({
  // ... existing fixtures
  myNewPage: async ({ page }, use) => {
    const myNewPage = new MyNewPage(page);
    await use(myNewPage);
  },
});
```

**Step 3**: Use in tests:

```typescript
import { test, expect } from '../fixtures/pages.fixture';

test('My new test', async ({ myNewPage }) => {
  await myNewPage.navigate();
  await myNewPage.fillMyInput('test');
  await myNewPage.clickMyButton();
});
```

### Creating a New Component

```typescript
// components/MyComponent.ts
import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class MyComponent extends BaseComponent {
  private readonly title: Locator;
  private readonly closeButton: Locator;

  constructor(page: Page) {
    const rootLocator = page.locator('[data-testid="my-component"]');
    super(page, rootLocator);

    this.title = this.getLocator('[data-testid="component-title"]');
    this.closeButton = this.getLocator('[data-testid="close-button"]');
  }

  async getTitle(): Promise<string> {
    return await this.getText(this.title);
  }

  async close(): Promise<void> {
    await this.click(this.closeButton);
    await this.waitForHidden();
  }
}
```

### Creating a New Test

```typescript
import { test, expect } from '../../fixtures/pages.fixture';
import { TEST_TAGS } from '../../config/constants';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test(`${TEST_TAGS.SMOKE} - Test description`, async ({ loginPage }) => {
    await test.step('Step 1 description', async () => {
      // Test step 1
    });

    await test.step('Step 2 description', async () => {
      // Test step 2
    });
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
  });
});
```

### Creating a Fixture

```typescript
import { test as base } from '@playwright/test';

export type MyFixtures = {
  myFixture: MyType;
};

export const test = base.extend<MyFixtures>({
  myFixture: async ({}, use) => {
    // Setup
    const fixture = new MyType();

    await use(fixture);

    // Teardown
    await fixture.cleanup();
  },
});
```

---

## 5. Best Practices

### Naming Conventions

1. **Files**:
   - Page Objects: `PascalCase.ts` (e.g., `LoginPage.ts`)
   - Tests: `kebab-case.spec.ts` (e.g., `login.spec.ts`)
   - Utilities: `kebab-case.ts` (e.g., `wait-helpers.ts`)

2. **Classes**:
   - PascalCase (e.g., `LoginPage`, `BaseComponent`)

3. **Methods**:
   - camelCase (e.g., `clickSubmit()`, `verifyLoginSuccess()`)

4. **Constants**:
   - UPPER_SNAKE_CASE (e.g., `HTTP_STATUS`, `USER_ROLES`)

### Locator Strategies

**Priority Order**:

1. **data-testid** (Preferred):
```typescript
page.locator('[data-testid="login-button"]')
```

2. **Role-based**:
```typescript
page.getByRole('button', { name: /login/i })
```

3. **Label**:
```typescript
page.getByLabel('Email')
```

4. **Text**:
```typescript
page.getByText('Submit')
```

5. **CSS (Last Resort)**:
```typescript
page.locator('.login-form button[type="submit"]')
```

**Avoid**:
- XPath (brittle, hard to maintain)
- Complex CSS selectors
- Position-based selectors (nth-child)

### Async/Await Patterns

**Always use async/await**:
```typescript
// Good
await page.click('[data-testid="button"]');
await expect(page).toHaveURL(/dashboard/);

// Bad - Missing await
page.click('[data-testid="button"]'); // Returns Promise!
```

**Use test.step() for better reporting**:
```typescript
await test.step('Login with valid credentials', async () => {
  await loginPage.login(user.email, user.password);
});
```

### Error Handling

```typescript
// Use try-catch for expected errors
try {
  await page.waitForSelector('.optional-element', { timeout: 5000 });
} catch (error) {
  logger.warn('Optional element not found, continuing...');
}

// Let Playwright assertions handle test failures
await expect(page).toHaveURL(/dashboard/); // Will fail test automatically
```

### Test Data Management

**Use data generators for unique data**:
```typescript
import { generateUserData } from '../utils/helpers/data-generator';

const user = generateUserData();
await registerPage.register(user);
```

**Use constants for static data**:
```typescript
import { adminUser } from '../test-data/users.data';

await loginPage.login(adminUser.email, adminUser.password);
```

### Assertions Best Practices

**Use soft assertions for multiple checks**:
```typescript
await expect.soft(locator1).toBeVisible();
await expect.soft(locator2).toContainText('Expected');
```

**Use custom messages**:
```typescript
await expect(page, 'Should navigate to dashboard').toHaveURL(/dashboard/);
```

**Use auto-waiting assertions**:
```typescript
// Good - waits automatically
await expect(page.locator('.message')).toBeVisible();

// Bad - manual waiting
await page.waitForSelector('.message');
expect(await page.isVisible('.message')).toBe(true);
```

---

## 6. Advanced Features

### API Testing Integration

```typescript
import { test, expect } from '../fixtures/api.fixture';

test('Create user via API', async ({ authenticatedApi }) => {
  const response = await authenticatedApi.createUser({
    email: 'test@example.com',
    password: 'Test123!',
  });

  await authenticatedApi.assertStatus(response, 201);
  const user = await response.json();
  expect(user).toHaveProperty('id');
});
```

### Visual Regression Testing

```typescript
test('Visual snapshot', async ({ page }) => {
  await page.goto('/dashboard');

  await expect(page).toHaveScreenshot('dashboard.png', {
    fullPage: true,
    maxDiffPixels: 100,
  });
});
```

### Network Mocking/Interception

```typescript
test('Mock API response', async ({ page }) => {
  await page.route('**/api/users', (route) => {
    route.fulfill({
      status: 200,
      body: JSON.stringify({ users: [] }),
    });
  });

  await page.goto('/users');
  // Verify UI handles empty users
});
```

### Working with Multiple Tabs/Windows

```typescript
test('Handle new tab', async ({ page, context }) => {
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.click('[data-testid="open-new-tab"]'),
  ]);

  await newPage.waitForLoadState();
  expect(newPage.url()).toContain('new-page');

  await newPage.close();
});
```

### File Upload/Download

**Upload**:
```typescript
await page.locator('input[type="file"]').setInputFiles('path/to/file.pdf');
```

**Download**:
```typescript
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.click('[data-testid="download-button"]'),
]);

const path = await download.path();
expect(path).toBeTruthy();
```

### Authentication State Management

**Save auth state**:
```typescript
await page.goto('/login');
await loginPage.login(user.email, user.password);
await page.context().storageState({ path: '.auth/user.json' });
```

**Use auth state**:
```typescript
const context = await browser.newContext({
  storageState: '.auth/user.json',
});
```

---

## 7. Utils and Helpers Guide

### Wait Helpers (`utils/helpers/wait-helpers.ts`)

```typescript
import { waitForElementStable, smartWait, retryWithBackoff } from '../utils/helpers/wait-helpers';

// Wait for element to stop animating
await waitForElementStable(locator);

// Smart wait with options
await smartWait(locator, {
  waitForStable: true,
  waitForEnabled: true,
});

// Retry action
await retryWithBackoff(async () => {
  await clickButton();
}, 3, 1000);
```

### Assertion Helpers (`utils/helpers/assertion-helpers.ts`)

```typescript
import { assertElementVisible, assertContainsText } from '../utils/helpers/assertion-helpers';

await assertElementVisible(locator, 'Login button');
await assertContainsText(locator, 'Welcome', 'Welcome message');
```

### Date Helpers (`utils/helpers/date-helpers.ts`)

```typescript
import { getCurrentDate, getDateFromNow, addDays } from '../utils/helpers/date-helpers';

const today = getCurrentDate(); // 'YYYY-MM-DD'
const tomorrow = getDateFromNow(1);
const futureDate = addDays(new Date(), 7);
```

### String Helpers (`utils/helpers/string-helpers.ts`)

```typescript
import { randomString, uniqueString, slugify } from '../utils/helpers/string-helpers';

const randomId = randomString(10);
const uniqueId = uniqueString('test');
const slug = slugify('My Test Name'); // 'my-test-name'
```

### Data Generator (`utils/helpers/data-generator.ts`)

```typescript
import { generateUserData, generateProductData } from '../utils/helpers/data-generator';

const user = generateUserData();
const product = generateProductData();
```

### Screenshot Helper (`utils/helpers/screenshot-helper.ts`)

```typescript
import { takePageScreenshot, takeResponsiveScreenshots } from '../utils/helpers/screenshot-helper';

await takePageScreenshot(page, 'my-screenshot');
await takeResponsiveScreenshots(page, 'responsive-test');
```

---

## 8. Configuration Guide

### Environment Switching

```typescript
// config/environments.ts
export const currentEnvironment = getEnvironment();

// Use in tests
console.log(currentEnvironment.baseUrl);
```

### Browser Configuration

```typescript
// playwright.config.ts
projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
]
```

### Timeout Management

```typescript
// Global timeout
test.setTimeout(60000);

// Specific timeout
await page.waitForSelector('.element', { timeout: 5000 });
```

### Parallel Execution

```typescript
// playwright.config.ts
workers: process.env.CI ? 2 : 4,
fullyParallel: true,
```

---

## 9. Troubleshooting

### Common Issues

**1. Element not found**:
```typescript
// Add explicit wait
await page.waitForSelector('[data-testid="element"]');

// Or use auto-waiting locator
await page.locator('[data-testid="element"]').waitFor();
```

**2. Timeout errors**:
```typescript
// Increase timeout
test.setTimeout(90000);

// Or specific action timeout
await page.click('[data-testid="slow-button"]', { timeout: 60000 });
```

**3. Flaky tests**:
```typescript
// Use smart wait
await waitForElementStable(locator);

// Add retry logic
await retryWithBackoff(async () => {
  await action();
});
```

### Debugging Tips

**1. Run in headed mode**:
```bash
npm run test:headed
```

**2. Use UI mode**:
```bash
npm run test:ui
```

**3. Use debug mode**:
```bash
npm run test:debug
```

**4. Add screenshots**:
```typescript
await page.screenshot({ path: 'debug.png', fullPage: true });
```

**5. Enable verbose logging**:
```bash
DEBUG=pw:api npm test
```

---

## 10. Code Templates

### New Page Object Template

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../config/constants';

export class NewPage extends BasePage {
  protected readonly path = ROUTES.NEW_PAGE;

  // Locators
  private readonly element: Locator;

  constructor(page: Page) {
    super(page);
    this.element = page.locator('[data-testid="element"]');
  }

  // Actions
  async performAction(): Promise<void> {
    await this.click(this.element);
  }

  // Verifications
  async verifyPageLoaded(): Promise<void> {
    await this.assertVisible(this.element);
  }

  protected async waitForPageLoad(): Promise<void> {
    await this.element.waitFor({ state: 'visible' });
  }
}
```

### New Test Template

```typescript
import { test, expect } from '../../fixtures/pages.fixture';
import { TEST_TAGS } from '../../config/constants';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Common setup
  });

  test(`${TEST_TAGS.SMOKE} - Test description`, async ({ loginPage }) => {
    await test.step('Given: Initial state', async () => {
      // Setup
    });

    await test.step('When: Perform action', async () => {
      // Action
    });

    await test.step('Then: Verify result', async () => {
      // Assertions
    });
  });
});
```

### New API Endpoint Template

```typescript
// test-data/api-endpoints.ts
export const myEndpoints = {
  getAll: '/api/my-resource',
  getById: (id: string) => `/api/my-resource/${id}`,
  create: '/api/my-resource',
  update: (id: string) => `/api/my-resource/${id}`,
  delete: (id: string) => `/api/my-resource/${id}`,
};
```

---

## 11. Project Customization

### Checklist for New Project

- [ ] Update `.env.example` with your URLs and credentials
- [ ] Update `config/constants.ts` with your app routes and selectors
- [ ] Replace example page objects with your actual pages
- [ ] Update test data in `test-data/` directory
- [ ] Customize GitHub Actions workflow for your CI/CD
- [ ] Update `package.json` name and description
- [ ] Configure authentication setup in `global-setup.ts`
- [ ] Add your app-specific constants
- [ ] Update README.md with project-specific information

### What to Change

1. **URLs**: Update all URLs in `.env.example` and config files
2. **Selectors**: Update data-testid values to match your app
3. **Routes**: Update `config/constants.ts` with your app routes
4. **Test Data**: Replace example users, products with your data
5. **Page Objects**: Create page objects for your actual pages
6. **Tests**: Write tests specific to your application

### What to Keep

1. **Framework Structure**: Folder organization
2. **Base Classes**: BasePage, BaseComponent, BaseAPI
3. **Utilities**: All helper functions
4. **Fixtures Pattern**: Authentication, page fixtures
5. **Configuration Pattern**: Environment management
6. **CI/CD Workflow**: GitHub Actions structure

---

## Support and Contribution

For issues, questions, or contributions, please refer to the project repository.

**Happy Testing!** 🎭
