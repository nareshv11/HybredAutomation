import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Locators
  private readonly emailInput = 'input[data-qa="login-email"]';
  private readonly passwordInput = 'input[data-qa="login-password"]';
  private readonly loginButton = 'button[data-qa="login-button"]';
  private readonly errorMessage = 'p:text("Your email or password is incorrect!")';
  private readonly loggedInText = 'text=Logged in as';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/login');
  }

  async login(email: string, password: string) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async verifyLoginSuccess() {
    await expect(this.page.locator(this.loggedInText)).toBeVisible();
  }

  async verifyLoginError() {
    await expect(this.page.locator(this.errorMessage)).toBeVisible();
  }

  async verifyEmailFieldFocused() {
    await expect(this.page.locator(this.emailInput)).toBeFocused();
  }

  async verifyPasswordFieldFocused() {
    await expect(this.page.locator(this.passwordInput)).toBeFocused();
  }
}
