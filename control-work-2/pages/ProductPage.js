import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export default class ProductPage extends BasePage {
  constructor(page) {
    super(page);

    this.allProductsTitle = page.getByRole("heading", { name: "All Products" });
    this.searchedProductsTitle = page.getByRole("heading", {
      name: "Searched Products",
    });
    this.product = page.locator(".product-image-wrapper");
    this.searchInput = page.getByPlaceholder("Search Product");
    this.searchButton = page.locator("#submit_search");

    this.productPrice = this.product.locator("h2");
    this.productName = this.product.locator("p");
    this.viewProduct = this.product.getByRole("link", { name: "View Product" });
    this.addToCartButton = this.product
      .locator(".productinfo")
      .locator(".add-to-cart");

    this.overlayProductPrice = this.product
      .locator(".product-overlay")
      .locator("h2");
    this.overlayProductName = this.product
      .locator(".product-overlay")
      .locator("p");
    this.overlayAddToCartButton = this.product
      .locator(".product-overlay")
      .locator(".add-to-cart");
  }

  async open() {
    await this.page.goto("/products");
  }

  async checkProductInfo(name, price) {
    await expect(name).toBeVisible();
    await expect(name).not.toHaveText("");
    await expect(price).toBeVisible();
    await expect(price).not.toHaveText("");
  }

  async checkSearchResults(searchText) {
    const count = await this.product.count();
    for (let i = 0; i < count; i++) {
      const product = this.product.nth(i);
      await expect(product).toContainText(searchText, {
        ignoreCase: true,
      });
    }
  }

  async checkOverlayMatchesProduct() {
    await expect(this.overlayProductName.first()).toHaveText(
      await this.productName.first().innerText(),
    );
    await expect(this.overlayProductPrice.first()).toHaveText(
      await this.productPrice.first().innerText(),
    );
  }

  async searchProduct(searchText) {
    await this.searchInput.fill(searchText);
    await this.searchButton.click();
  }

  async addProductToCartByOverlay(index = 0) {
    await this.product.nth(index).hover();
    await this.overlayAddToCartButton.nth(index).click();
  }

  async addProductToCartByCard(index = 0) {
    await this.addToCartButton.nth(index).click();
  }

  async viewProductDetails(index = 0) {
    await this.viewProduct.nth(index).click();
  }
}
