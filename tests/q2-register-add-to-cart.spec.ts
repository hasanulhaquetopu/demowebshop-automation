import { test, expect } from '../fixtures/pages';
import { newCustomer } from '../utils/dataFactory';
import { q2Product } from '../test-data/products';

test.describe('Q2 - Register + Add Product to Cart', () => {
  test('a new customer can register, log in and add a product to the cart', async (
    { registerPage, loginPage, categoryPage, productPage, cartPage, page },
    testInfo,
  ) => {
    const customer = newCustomer();
    testInfo.annotations.push({ type: 'customer', description: customer.email });

    await test.step('Register a new customer', async () => {
      await registerPage.goto();
      await registerPage.register(customer);
      await expect(registerPage.resultMessage).toHaveText('Your registration completed');
      await registerPage.screenshot(testInfo, '01 - Registration completed');
      await registerPage.continueButton.click();
    });

    await test.step('Log out so the new account can log in explicitly', async () => {
      await registerPage.logout();
      await expect(registerPage.loginLink).toBeVisible();
    });

    await test.step('Log in with the new customer', async () => {
      await loginPage.goto();
      await loginPage.login(customer.email, customer.password);
      await expect(loginPage.accountLink).toHaveText(customer.email);
      await expect(loginPage.logoutLink).toBeVisible();
      await loginPage.screenshot(testInfo, '02 - Logged in');
    });

    await test.step(`Navigate to the "${q2Product.category}" category`, async () => {
      await categoryPage.openFromTopMenu(q2Product.category);
      await expect(categoryPage.pageTitle).toHaveText(q2Product.category);
      await expect(categoryPage.productLink(q2Product.name)).toBeVisible();
      await categoryPage.screenshot(testInfo, '03 - Category page');
    });

    await test.step(`Open the product "${q2Product.name}" and add it to the cart`, async () => {
      await categoryPage.openProduct(q2Product.name);
      await expect(productPage.productName).toHaveText(q2Product.name);
      await productPage.setQuantity(q2Product.quantity);
      await productPage.addToCart();
      await expect(productPage.cartQty).toHaveText(`(${q2Product.quantity})`);
      await productPage.screenshot(testInfo, '04 - Product added to cart');
    });

    await test.step('Verify the correct product and quantity in the cart', async () => {
      await productPage.goToCart();
      await expect(page).toHaveURL(/\/cart/);
      await expect(cartPage.rows).toHaveCount(1);
      await expect(cartPage.productName(q2Product.name)).toHaveText(q2Product.name);
      await expect(cartPage.quantityInput(q2Product.name)).toHaveValue(String(q2Product.quantity));
      await cartPage.screenshot(testInfo, '05 - Shopping cart');
    });
  });
});
