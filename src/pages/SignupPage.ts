import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { User } from '../types';

export class SignupPage extends BasePage {
  // Locators
  private readonly nameInput = 'input[data-qa="signup-name"]';
  private readonly emailInput = 'input[data-qa="signup-email"]';
  private readonly signupButton = 'button[data-qa="signup-button"]';
  private readonly createAccountButton = 'button[data-qa="create-account"]';
  private readonly accountCreatedText = 'text=Account Created';
  private readonly emailExistsError = 'text=Email Address already exist!';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/login');
  }

  async enterNameAndEmail(name: string, email: string) {
    await this.page.fill(this.nameInput, name);
    await this.page.fill(this.emailInput, email);
    await this.page.click(this.signupButton);
  }

  async fillAccountDetails(user: Partial<User> = {}) {
    const password = user.password ?? 'Test@123';

    await this.page.click('#id_gender1');
    await this.page.fill('#password', password);

    await this.page.selectOption('#days', '10');
    await this.page.selectOption('#months', '5');
    await this.page.selectOption('#years', '1995');

    await this.page.fill('#first_name', 'Naresh');
    await this.page.fill('#last_name', 'Reddy');
    await this.page.fill('#address1', 'Hyderabad');
    await this.page.selectOption('#country', 'India');
    await this.page.fill('#state', 'Telangana');
    await this.page.fill('#city', 'Hyderabad');
    await this.page.fill('#zipcode', '500001');
    await this.page.fill('#mobile_number', '9999999999');

    await this.page.click(this.createAccountButton);
  }

  async verifyAccountCreated() {
    await expect(this.page.locator(this.accountCreatedText)).toBeVisible();
  }

  async verifyEmailAlreadyExists() {
    await expect(this.page.locator(this.emailExistsError)).toBeVisible();
  }
}
