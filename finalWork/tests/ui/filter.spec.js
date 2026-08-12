import { test } from '../../fixtures/fixtures.js';
import { brands, categories, subcategories, titles, urls } from '../../test-data/testData.js';

test.describe('Filter test', () => {
  test('TC-UI-016 - should display product categories and brands in filter', async ({
    homePage,
    blockAds,
  }) => {
    await homePage.open(urls.home);
    await homePage.filter.verifyCategories(categories);
    await homePage.filter.verifyBrands(brands);
  });
  test('TC-UI-017 - should filter products by Saree subcategory', async ({
    productsPage,
    blockAds,
  }) => {
    await productsPage.open(urls.products);
    await productsPage.filter.selectSubcategory(categories.women, subcategories.saree);
    await productsPage.expectPageTitle(titles.womenSareeProducts);
    await productsPage.expectElementExist(productsPage.productCards.product);
    await productsPage.expectSearchResults(subcategories.saree);
  });
  test('TC-UI-018 - should filter products by Biba brand', async ({
    productsPage,
    productDetailsPage,
    blockAds,
  }) => {
    await productsPage.open(urls.products);
    await productsPage.filter.openBrand(brands.biba);
    const count = await productsPage.productCards.product.count();
    for (let i = 0; i < count; i++) {
      await productsPage.productCards.viewProductDetails(i);
      await productDetailsPage.expectBrand(brands.biba);
      await productDetailsPage.filter.openBrand(brands.biba);
    }
  });
});
