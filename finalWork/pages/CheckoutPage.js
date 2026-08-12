import { BasePage } from './BasePage.js';

export default class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);

    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    this.commentOrderInput = page.locator('textarea[name="message"]');
    this.totalPrice = page
      .locator('tr')
      .filter({ hasText: 'Total Amount' })
      .locator('.cart_total_price');
  }

  async getAddress(locator) {
    return {
      name: await locator.locator('.address_firstname').innerText(),
      addressLines: await locator.locator('.address_address1').allTextContents(),
      cityStatePostcode: await locator.locator('.address_city').innerText(),
      country: await locator.locator('.address_country_name').innerText(),
      phone: await locator.locator('.address_phone').innerText(),
    };
  }

  async getDeliveryAddress() {
    return this.getAddress(this.deliveryAddress);
  }

  async getBillingAddress() {
    return this.getAddress(this.billingAddress);
  }

  async getTotalPriceValue() {
    const total = await this.totalPrice.innerText();
    return total.replace('Rs. ', '');
  }
}
