import { test, expect } from '@playwright/test';
import { LoginPage } from '../lib/pages/login.page';

test.describe('Part III: Login Automation and Field Validation', { tag: ['@auth'] }, () => {
  test(
    'TC002: Negative Login Test (Invalid Credentials)',
    { tag: ['@negative', '@TC002'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();

      await loginPage.signIn('invalidusername', 'invalidpassword');
      await expect(page.getByText('Invalid username or password')).toBeVisible();
      await expect(page).toHaveURL('/login.html');
    }
  );

  test(
    'TC003: Positive Login Test (Valid Credentials)',
    { tag: ['@positive', '@TC003', '@happy-path'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();

      // Retrieve credentials from environment - fail fast if not configured
      const username = process.env.DEMO_USERNAME;
      const password = process.env.DEMO_PASSWORD;

      // Validate credentials are available before proceeding
      test.fail(
        !username || !password,
        'Environment variables DEMO_USERNAME and DEMO_PASSWORD must be set'
      );

      await loginPage.signIn(username!, password!);
      await page.waitForLoadState('domcontentloaded');
      await expect(page.getByText('Success Login successful!')).toBeVisible();
      await expect(page).toHaveURL('/index.html');
    }
  );
});
