import { test, expect } from '../fixtures/pages';
import { invalidLogin } from '../test-data/users';

test.describe('Q1 - Invalid Login', () => {
  test('shows an error and keeps the user logged out for an invalid email/password', async ({ loginPage, page }, testInfo) => {
    await test.step('Open the login page', async () => {
      await loginPage.goto();
      await expect(page).toHaveURL(/\/login/);
      await expect(loginPage.loginButton).toBeVisible();
      await loginPage.screenshot(testInfo, '01 - Login page');
    });

    await test.step(`Log in with invalid credentials (${invalidLogin.email})`, async () => {
      await loginPage.login(invalidLogin.email, invalidLogin.password);
    });

    await test.step('Verify the error message is displayed', async () => {
      await expect(loginPage.errorSummary).toBeVisible();
      await expect(loginPage.errorSummary).toContainText(invalidLogin.expectedError);
      await expect(loginPage.errorSummary).toContainText(invalidLogin.expectedReason);
      await loginPage.screenshot(testInfo, '02 - Login error message');
    });

    await test.step('Verify the user is NOT logged in', async () => {
      await expect(page).toHaveURL(/\/login/);
      await expect(loginPage.loginLink).toBeVisible();
      await expect(loginPage.registerLink).toBeVisible();
      await expect(loginPage.logoutLink).toHaveCount(0);
      // Header "account" link shows the customer email only when logged in.
      await expect(page.locator('.header-links')).not.toContainText(invalidLogin.email);
    });
  });
});
