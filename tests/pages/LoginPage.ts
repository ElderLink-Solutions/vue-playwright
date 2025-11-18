import { type Page, type Locator } from "@playwright/test";

// vue-playwright/tests/pages/LoginPage.ts
class LoginPage {
  page: Page;
  usernameInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  loggedInMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('[data-test="username-input"]');
    this.passwordInput = page.locator('[data-test="password-input"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.loggedInMessage = page.locator('[data-test="logged-in-message"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto("http://localhost:5173"); // Assuming default Vue dev server port
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getLoggedInMessage(): Promise<string | null> {
    return this.loggedInMessage.textContent();
  }
}

export default LoginPage;
