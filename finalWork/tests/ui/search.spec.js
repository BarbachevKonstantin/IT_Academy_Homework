import { test } from '../../fixtures/fixtures.js';
import { searchJeans, titles, urls } from '../../test-data/testData.js';

test.describe('Search ', () => {
  test('TC-UI-022 - should search product successfully @smoke', async ({ productsPage }) => {
    await productsPage.open(urls.products);
    await productsPage.searchProduct(searchJeans);
    await productsPage.expectPageTitle(titles.searchedProducts);
    await productsPage.expectSearchResults(searchJeans);
  });
});
