import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/** "Thank you" page shown after an order is placed (/checkout/completed/{id}). */
export class OrderCompletedPage extends BasePage {
  readonly pageTitle: Locator;
  readonly successMessage: Locator;
  readonly orderNumber: Locator;
  readonly orderDetailsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.checkout-page .page-title h1');
    this.successMessage = page.locator('.order-completed .title strong');
    this.orderNumber = page.locator('.order-completed ul.details li').first();
    this.orderDetailsLink = page.locator('.order-completed a[href*="/orderdetails/"]');
  }

  /** Reads "Order number: 1234567" and returns "1234567". */
  async getOrderNumber(): Promise<string> {
    const text = (await this.orderNumber.innerText()).trim();
    return text.replace(/\D+/g, '');
  }

  async openOrderDetails(): Promise<void> {
    await this.orderDetailsLink.click();
  }
}
