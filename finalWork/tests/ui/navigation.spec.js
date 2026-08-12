import { test, expect } from '../../fixtures/fixtures.js';
import { urls } from '../../test-data/testData.js';
test.describe('Navigation test', () => {
  test('TC-UI-012 - should navigate to main sections from home page', async ({
    homePage,
    page,
    blockAds,
  }) => {
    await homePage.open(urls.home);
    await homePage.header.openHome();
    await expect(page).toHaveURL(urls.home);

    await homePage.open(urls.home);
    await homePage.header.openProducts();
    await expect(page).toHaveURL(urls.products);

    await homePage.open(urls.home);
    await homePage.header.openSignupLogin();
    await expect(page).toHaveURL(urls.login);

    await homePage.open(urls.home);
    await homePage.header.openCart();
    await expect(page).toHaveURL(urls.cart);

    await homePage.open(urls.home);
    await homePage.header.openContactUs();
    await expect(page).toHaveURL(urls.contact);
  });
  test('TC-UI-013 - should navigate to cart from products page', async ({
    page,
    productsPage,
    blockAds,
  }) => {
    await productsPage.open(urls.products);
    await productsPage.header.openCart();
    await expect(page).toHaveURL(urls.cart);
  });
  test('TC-UI-014 - should navigate to products from cart page', async ({
    page,
    cartPage,
    blockAds,
  }) => {
    await cartPage.open(urls.cart);
    await cartPage.header.openProducts();
    await expect(page).toHaveURL(urls.products);
  });
  test('TC-UI-015 - should navigate to contact us from login page', async ({
    page,
    loginPage,
    blockAds,
  }) => {
    await loginPage.open(urls.login);
    await loginPage.header.openContactUs();
    await expect(page).toHaveURL(urls.contact);
  });
});
