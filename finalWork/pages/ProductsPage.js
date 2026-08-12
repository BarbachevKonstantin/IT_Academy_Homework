import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';

export default class ProductsPage extends BasePage {
  constructor(page) {
    super(page);

    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');
  }

  async expectSearchResults(searchText) {
    const count = await this.productCards.product.count();
    for (let i = 0; i < count; i++) {
      const product = this.productCards.product.nth(i);
      await expect(product).toContainText(searchText, {
        ignoreCase: true,
      });
    }
  }

  async searchProduct(searchText) {
    await this.searchInput.fill(searchText);
    await this.searchButton.click();
  }
}
