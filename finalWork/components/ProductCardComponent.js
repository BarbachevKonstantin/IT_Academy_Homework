import { expect } from '@playwright/test';
export class ProductCardComponent {
  constructor(page) {
    this.product = page.locator('.product-image-wrapper');

    this.productPrice = this.product.locator('h2');
    this.productName = this.product.locator('p');
    this.viewProduct = this.product.getByRole('link', { name: 'View Product' });
    this.addToCartButton = this.product.locator('.productinfo').locator('.add-to-cart');

    this.overlayProductPrice = this.product.locator('.product-overlay').locator('h2');
    this.overlayProductName = this.product.locator('.product-overlay').locator('p');
    this.overlayAddToCartButton = this.product.locator('.product-overlay').locator('.add-to-cart');
  }

  async expectProductCard(index = 0) {
    await expect(this.productName.nth(index)).toBeVisible();
    await expect(this.productName.nth(index)).not.toBeEmpty();

    await expect(this.productPrice.nth(index)).toBeVisible();
    await expect(this.productPrice.nth(index)).not.toBeEmpty();
    await expect(this.addToCartButton.nth(index)).toBeVisible();
  }

  async expectCardOverlay(index = 0) {
    await expect(this.overlayProductName.nth(index)).toBeVisible();
    await expect(this.overlayProductName.nth(index)).not.toBeEmpty();
    await expect(this.overlayProductPrice.nth(index)).toBeVisible();
    await expect(this.overlayProductPrice.nth(index)).not.toBeEmpty();
    await expect(this.overlayAddToCartButton.nth(index)).toBeVisible();
  }

  async expectOverlayMatchesProduct(index = 0) {
    await expect(this.overlayProductName.nth(index)).toHaveText(
      await this.productName.nth(index).innerText(),
    );

    await expect(this.overlayProductPrice.nth(index)).toHaveText(
      await this.productPrice.nth(index).innerText(),
    );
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
