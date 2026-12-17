import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { exactText } from '../utils/text';

/** A product listing page reached from the top menu (Books, Computers, ...). */
export class CategoryPage extends BasePage {
  readonly pageTitle: Locator;
  readonly productTitles: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.page.category-page .page-title h1');
    this.productTitles = page.locator('.product-grid .product-item .product-title a');
  }

  /** Click a category in the top navigation menu, e.g. "Books". */
  async openFromTopMenu(category: string): Promise<void> {
    await this.page.locator('.header-menu ul.top-menu > li > a', { hasText: category }).first().click();
  }

  productLink(name: string): Locator {
    return this.productTitles.filter({ hasText: exactText(name) });
  }

  async openProduct(name: string): Promise<void> {
    await this.productLink(name).click();
  }
}
