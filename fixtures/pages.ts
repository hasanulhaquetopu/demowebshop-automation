import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { CategoryPage } from '../pages/CategoryPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { SearchPage } from '../pages/SearchPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderCompletedPage } from '../pages/OrderCompletedPage';
import { OrderDetailsPage } from '../pages/OrderDetailsPage';

/** Page objects injected into tests as fixtures. */
type Pages = {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  categoryPage: CategoryPage;
  productPage: ProductPage;
  cartPage: CartPage;
  searchPage: SearchPage;
  checkoutPage: CheckoutPage;
  orderCompletedPage: OrderCompletedPage;
  orderDetailsPage: OrderDetailsPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  categoryPage: async ({ page }, use) => {
    await use(new CategoryPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  searchPage: async ({ page }, use) => {
    await use(new SearchPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  orderCompletedPage: async ({ page }, use) => {
    await use(new OrderCompletedPage(page));
  },
  orderDetailsPage: async ({ page }, use) => {
    await use(new OrderDetailsPage(page));
  },
});

export { expect } from '@playwright/test';
