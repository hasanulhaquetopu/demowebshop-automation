import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { exactText } from '../utils/text';

/** Order information page (/orderdetails/{id}). */
export class OrderDetailsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly orderNumber: Locator;
  readonly orderStatus: Locator;
  readonly billingInfo: Locator;
  readonly paymentMethod: Locator;
  readonly productRows: Locator;
  readonly orderTotal: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.order-details-page .page-title h1');
    this.orderNumber = page.locator('.order-details-page .order-number');
    this.orderStatus = page.locator('.order-details-page .order-overview');
    this.billingInfo = page.locator('.order-details-page .billing-info');
    this.paymentMethod = page.locator('.order-details-page .payment-method');
    this.productRows = page.locator('.order-details-page .products table.data-table tbody tr');
    this.orderTotal = page.locator('.order-details-page .total-info .order-total');
  }

  productRow(name: string): Locator {
    return this.productRows.filter({ has: this.page.locator('td.name a', { hasText: exactText(name) }) });
  }

  /** Cells hold a hidden label, e.g. "Quantity: 3" -> returns "3". */
  async cellValue(name: string, column: 'price' | 'quantity' | 'total'): Promise<string> {
    const text = await this.productRow(name).locator(`td.${column}`).innerText();
    return text.replace(/^[^:]*:/, '').trim();
  }
}
