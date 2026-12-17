import { test, expect } from '../fixtures/pages';
import { newAddress, newCustomer } from '../utils/dataFactory';
import { q3Product } from '../test-data/products';

test.describe('Q3 - Product Search to Order Details (E2E)', () => {
  const customer = newCustomer();
  const address = newAddress();

  // Precondition: a fresh logged-in customer, so the test does not depend on Q2
  // and always starts with an empty cart.
  test.beforeEach(async ({ registerPage }) => {
    await test.step(`Precondition: register and log in a new customer (${customer.email})`, async () => {
      await registerPage.goto();
      await registerPage.register(customer);
      await expect(registerPage.resultMessage).toHaveText('Your registration completed');
      await registerPage.continueButton.click();
      await expect(registerPage.accountLink).toHaveText(customer.email);
    });
  });

  test('search a product, buy it with increased quantity and view the order details', async (
    { searchPage, productPage, cartPage, checkoutPage, orderCompletedPage, orderDetailsPage, page },
    testInfo,
  ) => {
    const expectedSubtotal = (q3Product.unitPrice * q3Product.quantity).toFixed(2);
    let orderNumber = '';

    await test.step(`Search for "${q3Product.searchTerm}"`, async () => {
      await searchPage.search(q3Product.searchTerm);
      await expect(page).toHaveURL(/\/search\?q=/);
    });

    await test.step(`Verify "${q3Product.name}" appears in the search results`, async () => {
      await expect(searchPage.result(q3Product.name)).toBeVisible();
      await searchPage.screenshot(testInfo, '01 - Search results');
    });

    await test.step('Open the product', async () => {
      await searchPage.openResult(q3Product.name);
      await expect(productPage.productName).toHaveText(q3Product.name);
      await expect(productPage.quantityInput).toHaveValue('1');
    });

    await test.step(`Increase the quantity to ${q3Product.quantity} and add to cart`, async () => {
      await productPage.setQuantity(q3Product.quantity);
      await expect(productPage.quantityInput).toHaveValue(String(q3Product.quantity));
      await productPage.addToCart();
      await expect(productPage.cartQty).toHaveText(`(${q3Product.quantity})`);
      await productPage.screenshot(testInfo, '02 - Added to cart with increased quantity');
    });

    await test.step('Verify the cart, agree to the terms of service and checkout', async () => {
      await productPage.goToCart();
      await expect(cartPage.productName(q3Product.name)).toBeVisible();
      await expect(cartPage.quantityInput(q3Product.name)).toHaveValue(String(q3Product.quantity));
      await expect(cartPage.subtotal(q3Product.name)).toHaveText(expectedSubtotal);
      await cartPage.agreeToTerms();
      await expect(cartPage.termsOfService).toBeChecked();
      await cartPage.screenshot(testInfo, '03 - Cart with terms accepted');
      await cartPage.checkout();
      await expect(page).toHaveURL(/\/onepagecheckout/);
    });

    await test.step('Checkout: billing address', async () => {
      await checkoutPage.fillBillingAddress(address);
    });

    await test.step('Checkout: shipping address', async () => {
      await checkoutPage.continueShippingAddress();
    });

    await test.step('Checkout: shipping method', async () => {
      await checkoutPage.continueShippingMethod();
    });

    await test.step('Checkout: payment method (Cash On Delivery)', async () => {
      await checkoutPage.selectCashOnDelivery();
    });

    await test.step('Checkout: payment information', async () => {
      await checkoutPage.continuePaymentInfo();
    });

    await test.step('Checkout: review and confirm the order', async () => {
      await expect(checkoutPage.confirmProductRows).toHaveCount(1);
      await expect(checkoutPage.confirmProductRows.first()).toContainText(q3Product.name);
      await checkoutPage.screenshot(testInfo, '04 - Confirm order');
      await checkoutPage.confirmOrder();
    });

    await test.step('Verify the order confirmation', async () => {
      await expect(page).toHaveURL(/\/checkout\/completed/);
      await expect(orderCompletedPage.successMessage).toHaveText('Your order has been successfully processed!');
      orderNumber = await orderCompletedPage.getOrderNumber();
      expect(orderNumber, 'order number').toMatch(/^\d+$/);
      testInfo.annotations.push({ type: 'order number', description: orderNumber });
      await orderCompletedPage.screenshot(testInfo, '05 - Order confirmation');
    });

    await test.step('Open and verify the order details', async () => {
      await orderCompletedPage.openOrderDetails();
      await expect(page).toHaveURL(new RegExp(`/orderdetails/${orderNumber}`));
      await expect(orderDetailsPage.orderNumber).toContainText(orderNumber);
      const row = orderDetailsPage.productRow(q3Product.name);
      await expect(row).toHaveCount(1);
      expect(await orderDetailsPage.cellValue(q3Product.name, 'price')).toBe(q3Product.unitPrice.toFixed(2));
      expect(await orderDetailsPage.cellValue(q3Product.name, 'quantity')).toBe(String(q3Product.quantity));
      expect(await orderDetailsPage.cellValue(q3Product.name, 'total')).toBe(expectedSubtotal);
      await expect(orderDetailsPage.billingInfo).toContainText(address.address1);
      await expect(orderDetailsPage.paymentMethod).toContainText('Cash On Delivery');
      await orderDetailsPage.screenshot(testInfo, '06 - Order details');
    });
  });
});
