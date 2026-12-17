import { Page, Locator, TestInfo, test } from '@playwright/test';

/**
 * Parent of every page object: holds the page, the shared header locators
 * and a helper that attaches a full-page screenshot to the reports.
 */
export abstract class BasePage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly registerLink: Locator;
  readonly logoutLink: Locator;
  readonly accountLink: Locator;
  readonly shoppingCartLink: Locator;
  readonly cartQty: Locator;
  readonly barNotification: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator('.header-links a.ico-login');
    this.registerLink = page.locator('.header-links a.ico-register');
    this.logoutLink = page.locator('.header-links a.ico-logout');
    this.accountLink = page.locator('.header-links a.account');
    this.shoppingCartLink = page.locator('.header-links a.ico-cart');
    this.cartQty = page.locator('.header-links .cart-qty');
    this.barNotification = page.locator('#bar-notification');
  }

  async open(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }

  async goToCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  /** Attach a full-page screenshot to the Allure and HTML reports. */
  async screenshot(testInfo: TestInfo, name: string): Promise<void> {
    await test.step(`Screenshot: ${name}`, async () => {
      const body = await this.page.screenshot({ fullPage: true });
      await testInfo.attach(name, { body, contentType: 'image/png' });
    });
  }
}
