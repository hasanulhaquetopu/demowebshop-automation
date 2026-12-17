import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { Address } from '../utils/dataFactory';

/**
 * One-page checkout (/onepagecheckout). Each step is an accordion section
 * with its own "Continue" button; the next section opens after an AJAX call.
 */
export class CheckoutPage extends BasePage {
  // Billing address
  readonly billingAddressSelect: Locator;
  readonly billingCountry: Locator;
  readonly billingCity: Locator;
  readonly billingAddress1: Locator;
  readonly billingZip: Locator;
  readonly billingPhone: Locator;
  readonly billingContinue: Locator;
  // Shipping address / method
  readonly shippingContinue: Locator;
  readonly shippingMethodContinue: Locator;
  // Payment
  readonly cashOnDelivery: Locator;
  readonly paymentMethodContinue: Locator;
  readonly paymentInfo: Locator;
  readonly paymentInfoContinue: Locator;
  // Confirm
  readonly confirmSection: Locator;
  readonly confirmProductRows: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page) {
    super(page);
    this.billingAddressSelect = page.locator('#billing-address-select');
    this.billingCountry = page.locator('#BillingNewAddress_CountryId');
    this.billingCity = page.locator('#BillingNewAddress_City');
    this.billingAddress1 = page.locator('#BillingNewAddress_Address1');
    this.billingZip = page.locator('#BillingNewAddress_ZipPostalCode');
    this.billingPhone = page.locator('#BillingNewAddress_PhoneNumber');
    this.billingContinue = page.locator('#billing-buttons-container input.new-address-next-step-button');

    this.shippingContinue = page.locator('#shipping-buttons-container input.new-address-next-step-button');
    this.shippingMethodContinue = page.locator('#shipping-method-buttons-container input.shipping-method-next-step-button');

    this.cashOnDelivery = page.locator('input[name="paymentmethod"][value="Payments.CashOnDelivery"]');
    this.paymentMethodContinue = page.locator('#payment-method-buttons-container input.payment-method-next-step-button');
    this.paymentInfo = page.locator('#checkout-payment-info-load');
    this.paymentInfoContinue = page.locator('#payment-info-buttons-container input.payment-info-next-step-button');

    this.confirmSection = page.locator('#checkout-step-confirm-order');
    this.confirmProductRows = this.confirmSection.locator('table.cart tr.cart-item-row');
    this.confirmButton = page.locator('#confirm-order-buttons-container input.confirm-order-next-step-button');
  }

  /** Fill the new billing address form (first name, last name and email are prefilled for a logged-in customer). */
  async fillBillingAddress(address: Address): Promise<void> {
    await expect(this.billingContinue).toBeVisible();
    await this.billingCountry.selectOption({ label: address.country });
    await this.billingCity.fill(address.city);
    await this.billingAddress1.fill(address.address1);
    await this.billingZip.fill(address.zip);
    await this.billingPhone.fill(address.phone);
    await this.billingContinue.click();
  }

  async continueShippingAddress(): Promise<void> {
    await this.shippingContinue.click();
  }

  async continueShippingMethod(): Promise<void> {
    await this.shippingMethodContinue.click();
  }

  async selectCashOnDelivery(): Promise<void> {
    await this.cashOnDelivery.check();
    await this.paymentMethodContinue.click();
  }

  async continuePaymentInfo(): Promise<void> {
    await expect(this.paymentInfo).toContainText('You will pay by COD');
    await this.paymentInfoContinue.click();
  }

  async confirmOrder(): Promise<void> {
    await this.confirmButton.click();
  }
}
