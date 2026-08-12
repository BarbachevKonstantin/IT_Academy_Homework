import { test, expect } from '../../fixtures/fixtures.js';
import { productQuantity, messages, urls } from '../../test-data/testData.js';
import { KEYS } from '../../pages/BasePage.js';

test.describe('Cart', () => {
  test.beforeEach(async ({ blockAds, productsPage }) => {
    await productsPage.open(urls.products);
  });
  test('TC-UI-008 - should add the same product to cart twice @smoke', async ({
    cartPage,
    productsPage,
  }) => {
    const selectedProductName = await productsPage.productCards.productName.first().innerText();
    const selectedProductPrice = await productsPage.productCards.productPrice.first().innerText();
    await productsPage.productCards.addProductToCartByOverlay();
    await productsPage.modalWindow.continueShopping();
    await productsPage.productCards.addProductToCartByCard();
    await productsPage.modalWindow.openCart();
    await expect(cartPage.cartTable.cartProductName).toContainText(selectedProductName);
    await expect(cartPage.cartTable.cartProductPrice).toContainText(selectedProductPrice);
    await expect(cartPage.cartTable.cartProductQuantity).toContainText('2');
  });
  test('TC-UI-009 - should remove product from cart', async ({ cartPage, productsPage }) => {
    await productsPage.productCards.addProductToCartByCard();
    await productsPage.modalWindow.continueShopping();
    await productsPage.header.openCart();
    await cartPage.deleteProduct();
    await cartPage.expectCartToBeEmpty(messages.emptyCart);
  });
  test('TC-UI-010 - should add product with specific quantity', async ({
    cartPage,
    productDetailsPage,
    productsPage,
  }) => {
    await productsPage.productCards.viewProductDetails();
    await expect(productDetailsPage.productQuantity).toBeVisible();
    await productDetailsPage.setQuantity(productQuantity);
    await productDetailsPage.expectQuantity(productQuantity);
    await productDetailsPage.pressKey(KEYS.UP);
    await productDetailsPage.pressKey(KEYS.DOWN);
    await productDetailsPage.expectQuantity(productQuantity);
    await productDetailsPage.addProductToCart();
    await productDetailsPage.modalWindow.openCart();
    await expect(cartPage.cartTable.cartProductQuantity).toHaveText(productQuantity);
  });
});
