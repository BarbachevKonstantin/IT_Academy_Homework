import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export default class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);

    this.productName = page.locator('.product-information').locator('h2');
    this.productPrice = page.locator('.product-information').locator('span span');
    this.productQuantity = page.locator('#quantity');
    this.category = page.locator('p').filter({
      hasText: 'Category:',
    });
    this.availability = page.locator('p').filter({
      hasText: 'Availability:',
    });
    this.brand = page.locator('p').filter({
      hasText: 'Brand:',
    });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });

    this.reviewNameInput = page.locator('#name');
    this.reviewEmailInput = page.locator('#email');
    this.reviewTextInput = page.locator('#review');
    this.reviewSubmitButton = page.locator('#button-review');
    this.reviewSuccessMessage = page.locator('#review-section');
  }

  async expectProductDetailsVisible() {
    await this.expectVisible(
      this.productName,
      this.productPrice,
      this.category,
      this.availability,
      this.brand,
    );
  }
  async addProductToCart() {
    await this.addToCartButton.click();
  }
  async expectQuantity(value) {
    await expect(this.productQuantity).toHaveValue(value);
  }
  async expectBrand(brand) {
    await expect(this.brand).toContainText(brand);
  }
  async setQuantity(quantity) {
    await this.productQuantity.fill(quantity);
  }

  async expectReviewFormVisible() {
    await this.expectVisible(
      this.reviewNameInput,
      this.reviewEmailInput,
      this.reviewTextInput,
      this.reviewSubmitButton,
    );
  }
  async fillReviewForm(user) {
    await this.reviewNameInput.fill(user.name);
    await this.reviewEmailInput.fill(user.email);
    await this.reviewTextInput.fill(user.review);
  }

  async expectSuccessMessage(text) {
    await expect(this.reviewSuccessMessage).toContainText(text);
  }
}
