import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export default class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);

    this.productName = page.locator(".product-information").locator("h2");
    this.productPrice = page
      .locator(".product-information")
      .locator("span span");
    this.productQuantity = page.locator("#quantity");
    this.category = page.getByText(/Category:/);
    this.availability = page.getByText(/Availability:/);
    this.brand = page.getByText(/Brand:/);
    this.addToCartButton = page.getByRole("button", { name: "Add to cart" });
  }

  async checkProductDetailsVisible() {
    await this.expectVisible(
      this.productName,
      this.productPrice,
      this.category,
      this.availability,
      this.brand,
    );
  }
  async addProductToCart(index = 0) {
    await this.addToCartButton.nth(index).click();
  }
  async expectQuantity(value) {
    await expect(this.productQuantity).toHaveValue(value);
  }

  async setQuantity(quantity) {
    await this.productQuantity.fill(quantity);
  }
}
