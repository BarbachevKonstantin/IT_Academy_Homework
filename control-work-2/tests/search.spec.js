import { test, expect } from "../fixtures/fixtures.js";
import { searchJeans } from "../test-data/testData.js";

test.describe("Search", () => {
  test("TC006 - should search product successfully", async ({
    productPage,
  }) => {
    await productPage.open();
    await productPage.searchProduct(searchJeans);
    await productPage.expectVisible(productPage.searchedProductsTitle);
    await productPage.expectElementsExist(productPage.product);
    await productPage.checkSearchResults(searchJeans);
  });
});
