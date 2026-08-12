import { expect } from '@playwright/test';

export class FilterComponent {
  constructor(page) {
    this.page = page;

    this.categorySection = page.locator('.category-products');
    this.brandsSection = page.locator('.brands_products');
    this.categoryTitle = page.locator('.left-sidebar').getByRole('heading', { name: 'Category' });

    this.brandTitle = this.brandsSection.getByRole('heading', {
      name: 'Brands',
    });
  }
  category(categoryName) {
    return this.categorySection.locator(`a[href="#${categoryName}"]`);
  }

  brand(brandName) {
    return this.brandsSection.getByRole('link', { name: brandName });
  }

  subcategory(category, name) {
    return this.categorySection.locator(`#${category}`).getByRole('link', { name });
  }

  async verifyCategories(categories) {
    for (const category of Object.values(categories)) {
      await expect(this.category(category)).toBeVisible();
    }
  }

  async verifyBrands(brands) {
    for (const brand of Object.values(brands)) {
      await expect(this.brand(brand)).toBeVisible();
    }
  }

  async selectSubcategory(category, subcategory) {
    await this.category(category).click();
    await this.subcategory(category, subcategory).click();
  }

  async openBrand(brand) {
    await this.brand(brand).click();
  }
}
