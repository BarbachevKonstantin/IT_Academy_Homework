import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export default class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.deleteProductButton = page.locator('.cart_quantity_delete');
    this.checkoutButton = page.locator('.check_out');
    this.emptyCartMessage = page.locator('#empty_cart');
  }
  async deleteProduct(index = 0) {
    await this.deleteProductButton.nth(index).click();
  }

  async expectCartToBeEmpty(message) {
    await expect(this.emptyCartMessage).toContainText(message);
    await expect(this.cartTable.cartProduct).toHaveCount(0);
  }
}
