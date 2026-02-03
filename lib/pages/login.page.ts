import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: /username/i });
    this.passwordInput = page.getByRole('textbox', { name: /^Password \*/ });
    this.loginButton = page.getByRole('button', { name: /sign in/i });
    this.registerLink = page.getByRole('link', { name: /register/i });
  }

  /**
   * Navigates to the login page starting from the base URL
   */
  async navigate() {
    await this.page.goto('/login.html');
  }

  /**
   * Signs in with the given username and password
   * @param username - The username to sign in with
   * @param password - The password to sign in with
   */
  async signIn(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Clicks the register link
   */
  async clickRegisterLink() {
    await this.registerLink.click();
  }
}
