import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";
import { emptyCartMessage } from "../test-data/testData.js";

export default class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartProduct = page.locator(".cart_product");
    this.cartProductName = page.locator(".cart_description");
    this.cartProductPrice = page.locator(".cart_price");
    this.cartProductQuantity = page.locator(".cart_quantity");
    this.cartProductDelete = page.locator(".cart_quantity_delete");
    this.emptyCartMessage = page.locator("#empty_cart");
  }
  async deleteProduct(index = 0) {
    await this.cartProductDelete.nth(index).click();
  }

  async expectCartToBeEmpty() {
    await expect(this.emptyCartMessage).toContainText(emptyCartMessage);
    await expect(this.cartProduct).toHaveCount(0);
  }

  async open() {
    await this.page.goto("/cart");
  }
}
