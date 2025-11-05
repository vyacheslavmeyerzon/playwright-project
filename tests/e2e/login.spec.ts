import { test, expect } from '../../fixtures/pages.fixture';
import { regularUser, adminUser, invalidUsers } from '../../test-data/users.data';
import { ERROR_MESSAGES, TEST_TAGS, ROUTES } from '../../config/constants';

/**
 * Login functionality test suite
 */
test.describe('Login Functionality', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

  test(`${TEST_TAGS.SMOKE} ${TEST_TAGS.CRITICAL} - Successful login with valid credentials`, async ({
    loginPage,
    dashboardPage,
  }) => {
    await test.step('Enter valid credentials and login', async () => {
      await loginPage.login(regularUser.email, regularUser.password);
    });

    await test.step('Verify successful login and redirect to dashboard', async () => {
      await dashboardPage.verifyDashboardLoaded();
      await expect(loginPage.page).toHaveURL(new RegExp(ROUTES.DASHBOARD));
    });

    await test.step('Verify user is logged in', async () => {
      await dashboardPage.verifyUserLoggedIn();
    });
  });

  test(`${TEST_TAGS.SMOKE} - Admin login`, async ({ loginPage, dashboardPage }) => {
    await test.step('Login as admin user', async () => {
      await loginPage.login(adminUser.email, adminUser.password);
    });

    await test.step('Verify admin dashboard access', async () => {
      await dashboardPage.verifyDashboardLoaded();
      const welcomeMessage = await dashboardPage.getWelcomeMessage();
      expect(welcomeMessage).toContain('Admin');
    });
  });

  test('Login with Remember Me option', async ({ loginPage, dashboardPage, page }) => {
    await test.step('Login with remember me checked', async () => {
      await loginPage.enterEmail(regularUser.email);
      await loginPage.enterPassword(regularUser.password);
      await loginPage.setRememberMe(true);
      await loginPage.clickSubmit();
    });

    await test.step('Verify successful login', async () => {
      await dashboardPage.verifyDashboardLoaded();
    });

    await test.step('Verify cookies are set for remember me', async () => {
      const cookies = await page.context().cookies();
      const rememberMeCookie = cookies.find((c) => c.name.includes('remember'));
      expect(rememberMeCookie).toBeDefined();
    });
  });

  test(`${TEST_TAGS.CRITICAL} - Login fails with invalid email`, async ({ loginPage }) => {
    await test.step('Attempt login with invalid email', async () => {
      await loginPage.login(invalidUsers.invalidEmail.email, invalidUsers.invalidEmail.password);
    });

    await test.step('Verify error message is displayed', async () => {
      await loginPage.verifyLoginFailed();
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    });

    await test.step('Verify user remains on login page', async () => {
      await expect(loginPage.page).toHaveURL(new RegExp(ROUTES.LOGIN));
    });
  });

  test('Login fails with invalid password', async ({ loginPage }) => {
    await test.step('Attempt login with valid email but invalid password', async () => {
      await loginPage.login(regularUser.email, 'WrongPassword123!');
    });

    await test.step('Verify login failed message', async () => {
      await loginPage.verifyLoginFailed(ERROR_MESSAGES.LOGIN_FAILED);
    });
  });

  test('Login fails with empty credentials', async ({ loginPage }) => {
    await test.step('Attempt login with empty fields', async () => {
      await loginPage.clickSubmit();
    });

    await test.step('Verify validation errors', async () => {
      const emailValue = await loginPage.getEmailValue();
      const passwordValue = await loginPage.getPasswordValue();

      expect(emailValue).toBe('');
      expect(passwordValue).toBe('');

      // Submit button should be disabled or show validation
      const isDisabled = await loginPage.isSubmitButtonDisabled();
      expect(isDisabled).toBeTruthy();
    });
  });

  test('Login page UI elements are present', async ({ loginPage }) => {
    await test.step('Verify all login page elements', async () => {
      await loginPage.verifyPageElements();
    });
  });

  test('Forgot password link is functional', async ({ loginPage, page }) => {
    await test.step('Click forgot password link', async () => {
      await loginPage.clickForgotPassword();
    });

    await test.step('Verify navigation to forgot password page', async () => {
      await expect(page).toHaveURL(/.*forgot-password/);
    });
  });

  test('Register link navigates to registration page', async ({ loginPage, page }) => {
    await test.step('Click register link', async () => {
      await loginPage.clickRegister();
    });

    await test.step('Verify navigation to register page', async () => {
      await expect(page).toHaveURL(new RegExp(ROUTES.REGISTER));
    });
  });

  test(`${TEST_TAGS.REGRESSION} - Login form can be cleared`, async ({ loginPage }) => {
    await test.step('Fill login form', async () => {
      await loginPage.enterEmail(regularUser.email);
      await loginPage.enterPassword(regularUser.password);
    });

    await test.step('Clear the form', async () => {
      await loginPage.clearForm();
    });

    await test.step('Verify form is empty', async () => {
      const emailValue = await loginPage.getEmailValue();
      const passwordValue = await loginPage.getPasswordValue();

      expect(emailValue).toBe('');
      expect(passwordValue).toBe('');
    });
  });

  test('Multiple failed login attempts', async ({ loginPage }) => {
    const maxAttempts = 3;

    for (let i = 1; i <= maxAttempts; i++) {
      await test.step(`Failed login attempt ${i}`, async () => {
        await loginPage.clearForm();
        await loginPage.login(regularUser.email, 'WrongPassword123!');
        await loginPage.verifyLoginFailed();
      });
    }

    await test.step('Verify account lock or additional security measure', async () => {
      // This depends on your application's security policy
      // Example: Check if account is locked or CAPTCHA appears
      const errorMessage = await loginPage.getErrorMessage();
      expect(errorMessage).toBeTruthy();
    });
  });
});
