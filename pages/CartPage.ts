import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { exactText } from '../utils/text';

/** Shopping cart page (/cart). */
export class CartPage extends BasePage {
  readonly rows: Locator;
  readonly termsOfService: Locator;
  readonly checkoutButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.rows = page.locator('table.cart tr.cart-item-row');
    this.termsOfService = page.locator('#termsofservice');
    this.checkoutButton = page.locator('#checkout');
    this.emptyCartMessage = page.locator('.order-summary-content');
  }

  async goto(): Promise<void> {
    await this.open('/cart');
  }

  row(productName: string): Locator {
    return this.rows.filter({ has: this.page.locator('a.product-name', { hasText: exactText(productName) }) });
  }

  productName(productName: string): Locator {
    return this.row(productName).locator('a.product-name');
  }

  quantityInput(productName: string): Locator {
    return this.row(productName).locator('input.qty-input');
  }

  unitPrice(productName: string): Locator {
    return this.row(productName).locator('.product-unit-price');
  }

  subtotal(productName: string): Locator {
    return this.row(productName).locator('.product-subtotal');
  }

  async agreeToTerms(): Promise<void> {
    await this.termsOfService.check();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
