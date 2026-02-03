import { test, expect } from '@playwright/test';
import { LoginPage } from '../lib/pages/login.page';
import { RegistrationPage } from '../lib/pages/registration.page';
import UserDataFactory from '../lib/factories/user';

test.describe('Part II: UI Automation Scenarios', () => {
  test(
    'TC001: User registration (Happy Path)',
    { tag: ['@user-registration', '@happy-path', '@TC001'] },
    async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigate();
      await loginPage.clickRegisterLink();

      const registrationPage = new RegistrationPage(page);
      const userData = UserDataFactory.build();
      await registrationPage.register(userData.username, userData.email, userData.password);

      // Verify that after registration, the user is redirected back to the Login Page.
      await expect(page).toHaveURL('/login.html');
    }
  );
});
