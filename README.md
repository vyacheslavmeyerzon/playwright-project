# Playwright Test Automation Framework

A production-ready, scalable test automation framework built with Playwright and TypeScript. This framework follows industry best practices and provides a solid foundation for E2E, API, and visual regression testing.

## Features

- ✅ **Page Object Model** - Maintainable and reusable page objects
- ✅ **TypeScript** - Type-safe test code with IntelliSense
- ✅ **Multiple Test Types** - E2E, API, and Visual Regression tests
- ✅ **Fixtures** - Powerful dependency injection for better test organization
- ✅ **Data-Driven Testing** - Externalized test data with Faker.js
- ✅ **Parallel Execution** - Fast test execution with configurable workers
- ✅ **Multi-Browser Support** - Chromium, Firefox, WebKit, and mobile
- ✅ **CI/CD Ready** - GitHub Actions workflow included
- ✅ **Comprehensive Reporting** - HTML, JSON, and JUnit reports
- ✅ **Screenshot & Video** - Automatic capture on failure
- ✅ **Trace Viewer** - Debug tests with Playwright's trace viewer
- ✅ **ESLint & Prettier** - Code quality and formatting
- ✅ **Logging** - Winston-based structured logging

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd playwright-framework

# Install dependencies
npm install

# Install Playwright browsers
npm run install:browsers

# Copy environment file
cp .env.example .env

# Update .env with your configuration
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Run specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run specific test suite
npm run test:e2e
npm run test:api
npm run test:visual

# Run tests by tag
npm run test:smoke
npm run test:regression

# Run with specific workers
npm run test:parallel   # 4 workers
npm run test:serial     # 1 worker
```

### View Reports

```bash
# Open HTML report
npm run test:report
```

## Project Structure

```
playwright-framework/
├── tests/                  # Test files
│   ├── e2e/               # End-to-end tests
│   │   ├── login.spec.ts
│   │   └── e2e-purchase.spec.ts
│   ├── api/               # API tests
│   │   └── api-users.spec.ts
│   └── visual/            # Visual regression tests
│       └── visual-regression.spec.ts
├── pages/                 # Page Objects
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   └── ProductPage.ts
├── components/            # Reusable components
│   ├── BaseComponent.ts
│   ├── Header.ts
│   ├── Navigation.ts
│   ├── Modal.ts
│   └── Form.ts
├── fixtures/              # Playwright fixtures
│   ├── BaseTest.ts
│   ├── auth.fixture.ts
│   ├── pages.fixture.ts
│   ├── api.fixture.ts
│   └── test-data.fixture.ts
├── utils/                 # Utility functions
│   ├── helpers/
│   │   ├── wait-helpers.ts
│   │   ├── assertion-helpers.ts
│   │   ├── date-helpers.ts
│   │   ├── string-helpers.ts
│   │   ├── data-generator.ts
│   │   └── screenshot-helper.ts
│   ├── api/
│   │   └── BaseAPI.ts
│   ├── logger.ts
│   ├── global-setup.ts
│   └── global-teardown.ts
├── config/                # Configuration files
│   ├── environments.ts
│   ├── test-config.ts
│   ├── browser-config.ts
│   └── constants.ts
├── test-data/             # Test data
│   ├── users.data.ts
│   ├── products.data.ts
│   └── api-endpoints.ts
├── reports/               # Generated reports
├── .github/workflows/     # CI/CD workflows
│   └── playwright.yml
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json         # TypeScript configuration
├── .env.example          # Environment variables template
├── CLAUDE.md             # Comprehensive framework guide
└── README.md             # This file
```

## Writing Your First Test

### 1. Create a Page Object

```typescript
// pages/MyPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  protected readonly path = '/my-page';

  private readonly myButton: Locator;

  constructor(page: Page) {
    super(page);
    this.myButton = page.locator('[data-testid="my-button"]');
  }

  async clickMyButton(): Promise<void> {
    await this.click(this.myButton);
  }
}
```

### 2. Write a Test

```typescript
// tests/e2e/my-test.spec.ts
import { test, expect } from '../../fixtures/pages.fixture';

test('My first test', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/My App/);
});
```

### 3. Run Your Test

```bash
npx playwright test tests/e2e/my-test.spec.ts
```

## Configuration

### Environment Variables

Configure your test environment in `.env`:

```env
# Application URLs
BASE_URL=https://your-app.com
API_BASE_URL=https://api.your-app.com

# Authentication
ADMIN_USERNAME=admin@example.com
ADMIN_PASSWORD=YourPassword123!

# Test Configuration
HEADLESS=true
WORKERS=4
```

### Playwright Configuration

Edit `playwright.config.ts` to customize:

- Test directory
- Timeouts
- Retries
- Parallel execution
- Browsers and devices
- Reporters
- Screenshots and videos

## CI/CD

This framework includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that:

- Runs tests on push and pull requests
- Executes tests in parallel across multiple browsers
- Uploads test reports and artifacts
- Supports manual workflow dispatch

### Setting up CI/CD

1. Add secrets to your GitHub repository:
   - `BASE_URL`
   - `API_BASE_URL`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`

2. Push to your repository - tests will run automatically!

## Best Practices

### Locator Strategy

1. **Prefer data-testid**: `page.locator('[data-testid="button"]')`
2. **Use role-based selectors**: `page.getByRole('button', { name: 'Submit' })`
3. **Avoid XPath and brittle selectors**

### Test Organization

- Use `test.describe()` to group related tests
- Use `test.beforeEach()` for common setup
- Use `test.step()` for better reporting
- Add tags for selective execution: `@smoke`, `@regression`

### Async/Await

Always use `async/await` for Playwright operations:

```typescript
// Good
await page.click('[data-testid="button"]');

// Bad - Missing await!
page.click('[data-testid="button"]');
```

### Assertions

Use Playwright's built-in assertions:

```typescript
// Good - auto-waiting
await expect(page.locator('.message')).toBeVisible();

// Bad - no auto-waiting
expect(await page.isVisible('.message')).toBe(true);
```

## Documentation

For comprehensive documentation, see [CLAUDE.md](./CLAUDE.md) which includes:

- Detailed architecture explanation
- Step-by-step guides
- Code templates
- Advanced features
- Troubleshooting
- Best practices
- Project customization guide

## Utilities

This framework includes many helpful utilities:

- **Wait Helpers**: Smart waiting with retries
- **Assertion Helpers**: Custom assertions with better error messages
- **Date Helpers**: Date manipulation and formatting
- **String Helpers**: String utilities (random, slugify, etc.)
- **Data Generator**: Faker.js integration for test data
- **Screenshot Helper**: Advanced screenshot capabilities
- **Logger**: Winston-based structured logging

See [CLAUDE.md](./CLAUDE.md) for detailed usage examples.

## Debugging

### Debug in VS Code

1. Set breakpoints in your test
2. Run: `npm run test:debug`
3. Use the Playwright Inspector

### Debug with Trace Viewer

```bash
# Run with trace
npx playwright test --trace on

# Open trace viewer
npx playwright show-trace trace.zip
```

### Debug with UI Mode

```bash
npm run test:ui
```

## Reporting

The framework generates multiple report formats:

- **HTML Report**: Interactive report with screenshots
- **JSON Report**: Machine-readable test results
- **JUnit Report**: For CI/CD integration
- **Allure Report**: (Optional) Advanced reporting

## Troubleshooting

### Common Issues

**Tests fail with timeout**: Increase timeout in `playwright.config.ts` or specific test

**Element not found**: Check locator strategy, add explicit waits

**Flaky tests**: Use `waitForElementStable()` from wait-helpers

See [CLAUDE.md](./CLAUDE.md) for more troubleshooting tips.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## Code Quality

```bash
# Run ESLint
npm run lint

# Fix ESLint issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting
npm run format:check

# Type check
npm run type-check
```

## License

MIT

## Support

For questions or issues:
- Check [CLAUDE.md](./CLAUDE.md) for comprehensive documentation
- Review example tests in the `tests/` directory
- Open an issue in the repository

---

**Happy Testing!** 🎭

Built with Playwright | TypeScript | ❤️
