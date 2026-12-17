import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { Customer } from '../utils/dataFactory';

export class RegisterPage extends BasePage {
  readonly genderMale: Locator;
  readonly genderFemale: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly resultMessage: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.genderMale = page.locator('#gender-male');
    this.genderFemale = page.locator('#gender-female');
    this.firstNameInput = page.locator('#FirstName');
    this.lastNameInput = page.locator('#LastName');
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.confirmPasswordInput = page.locator('#ConfirmPassword');
    this.registerButton = page.locator('#register-button');
    this.resultMessage = page.locator('.registration-result-page .result');
    this.continueButton = page.locator('input.register-continue-button');
  }

  async goto(): Promise<void> {
    await this.open('/register');
  }

  async register(customer: Customer): Promise<void> {
    await (customer.gender === 'male' ? this.genderMale : this.genderFemale).check();
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.emailInput.fill(customer.email);
    await this.passwordInput.fill(customer.password);
    await this.confirmPasswordInput.fill(customer.password);
    await this.registerButton.click();
  }
}
