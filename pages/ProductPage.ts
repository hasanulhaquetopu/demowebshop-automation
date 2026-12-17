import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/** Product details page. */
export class ProductPage extends BasePage {
  readonly productName: Locator;
  readonly price: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('.product-essential .product-name h1');
    this.price = page.locator('.product-essential .product-price span').first();
    this.quantityInput = page.locator('.product-essential input.qty-input');
    this.addToCartButton = page.locator('.product-essential input.add-to-cart-button');
  }

  async setQuantity(quantity: number): Promise<void> {
    await this.quantityInput.fill(String(quantity));
  }

  /** Click "Add to cart" and wait for the green success bar. */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    await expect(this.barNotification).toHaveClass(/success/);
    await expect(this.barNotification).toContainText('The product has been added to your shopping cart');
  }
}
