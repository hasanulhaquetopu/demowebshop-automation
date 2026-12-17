import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { exactText } from '../utils/text';

/** Header search box + search results page (/search). */
export class SearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly resultTitles: Locator;
  readonly noResult: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('#small-searchterms');
    this.searchButton = page.locator('.search-box input.search-box-button');
    this.resultTitles = page.locator('.search-results .product-item .product-title a');
    this.noResult = page.locator('.search-results .result');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  result(name: string): Locator {
    return this.resultTitles.filter({ hasText: exactText(name) });
  }

  async openResult(name: string): Promise<void> {
    await this.result(name).click();
  }
}
