import { test } from '../../fixtures/fixtures.js';
import { urls, titles } from '../../test-data/testData.js';

test.describe('Products test', () => {
  test.beforeEach(async ({ blockAds, productsPage }) => {
    await productsPage.open(urls.products);
  });

  test('TC-UI-020 - should display products list and product information @smoke', async ({
    productsPage,
  }) => {
    await productsPage.expectUrl(urls.products);
    await productsPage.expectPageTitle(titles.allProducts);
    await productsPage.expectElementExist(productsPage.productCards.product);
    await productsPage.productCards.expectProductCard();
    await productsPage.productCards.product.first().hover();
    await productsPage.productCards.expectCardOverlay();
    await productsPage.productCards.expectOverlayMatchesProduct();
  });

  test('TC-UI-021 - should display product details successfully @smoke', async ({
    productsPage,
    productDetailsPage,
  }) => {
    await productsPage.productCards.viewProductDetails();
    await productDetailsPage.expectProductDetailsVisible();
  });
});
