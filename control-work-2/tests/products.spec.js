import { test, expect } from "../fixtures/fixtures.js";
import { urls } from "../test-data/testData.js";

test.describe("Products", () => {
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open();
  });
  test("TC004 - should display products list and product information", async ({
    page,
    homePage,
    productPage,
  }) => {
    await homePage.header.openProducts();
    await productPage.expectUrl(urls.products);
    await expect(productPage.allProductsTitle).toBeVisible();
    expect(await productPage.product.count()).toBeGreaterThan(0);
    await productPage.checkProductInfo(
      productPage.productName.first(),
      productPage.productPrice.first(),
    );
    await expect(productPage.addToCartButton.first()).toBeVisible();
    await productPage.product.first().hover();
    await productPage.checkProductInfo(
      productPage.overlayProductName.first(),
      productPage.overlayProductPrice.first(),
    );
    await expect(productPage.overlayAddToCartButton.first()).toBeVisible();
    await productPage.checkOverlayMatchesProduct();
  });
  test("TC005 - should display product details successfully", async ({
    homePage,
    productPage,
    productDetailsPage,
  }) => {
    await homePage.header.openProducts();
    await productPage.viewProduct.first().click();
    await productDetailsPage.checkProductDetailsVisible();
  });
});
