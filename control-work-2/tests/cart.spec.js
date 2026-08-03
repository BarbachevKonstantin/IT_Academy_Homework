import { test, expect } from "../fixtures/fixtures.js";
import { emptyCartMessage, productQuantity } from "../test-data/testData.js";

test.describe("Cart", () => {
  test.beforeEach(async ({ blockAds, productPage }) => {
    await productPage.open();
  });
  test("TC007 - should add the same product to cart twice", async ({
    cartPage,
    productPage,
  }) => {
    const selectedProductName = await productPage.productName
      .first()
      .innerText();
    const selectedProductPrice = await productPage.productPrice
      .first()
      .innerText();
    await productPage.addProductToCartByOverlay();
    await productPage.modalWindow.continueShopping();
    await productPage.addProductToCartByCard();
    await productPage.modalWindow.openCart();
    await expect(cartPage.cartProductName).toContainText(selectedProductName);
    await expect(cartPage.cartProductPrice).toContainText(selectedProductPrice);
    await expect(cartPage.cartProductQuantity).toContainText("2");
  });
  test("TC008 - should remove product from cart", async ({
    cartPage,
    productPage,
  }) => {
    await productPage.addProductToCartByCard();
    await productPage.modalWindow.continueShopping();
    await productPage.header.openCart();
    await cartPage.deleteProduct();
    await cartPage.expectCartToBeEmpty();
  });
  test("TC009 - should add product with specific quantity", async ({
    cartPage,
    productDetailsPage,
    productPage,
  }) => {
    await productPage.viewProductDetails();
    await expect(productDetailsPage.productQuantity).toBeVisible();
    await productDetailsPage.setQuantity(productQuantity);
    await productDetailsPage.expectQuantity(productQuantity);
    await productDetailsPage.productQuantity.press("ArrowUp");
    await productDetailsPage.productQuantity.press("ArrowDown");
    await productDetailsPage.expectQuantity(productQuantity);
    await productDetailsPage.addProductToCart();
    await productDetailsPage.modalWindow.openCart();
    await expect(cartPage.cartProductQuantity).toHaveText(productQuantity);
  });
});
