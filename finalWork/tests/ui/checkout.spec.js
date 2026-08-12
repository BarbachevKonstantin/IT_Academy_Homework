import { test, expect } from '../../fixtures/fixtures.js';
import { paymentCard, invoiceTextPattern, urls, titles } from '../../test-data/testData.js';

test.describe('Checkout test', () => {
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open(urls.home);
  });
  test('TC-UI-025 - should complete checkout with correct cart and address information @smoke', async ({
    page,
    homePage,
    loginPage,
    cartPage,
    checkoutPage,
    user,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(user.email, user.password);
    await homePage.productCards.addProductToCartByOverlay();
    await homePage.modalWindow.continueShopping();
    await homePage.header.openCart();
    const cartProducts = await cartPage.cartTable.getProducts();
    await cartPage.checkoutButton.click();
    const checkoutProducts = await checkoutPage.cartTable.getProducts();
    const deliveryAddress = await checkoutPage.getDeliveryAddress();
    const billingAddress = await checkoutPage.getBillingAddress();
    expect(deliveryAddress).toEqual(user.checkoutAddress);
    expect(billingAddress).toEqual(user.checkoutAddress);
    expect(cartProducts).toEqual(checkoutProducts);
    await checkoutPage.commentOrderInput.fill(user.user_message);
    await checkoutPage.placeOrderButton.click();
    await expect(page).toHaveURL(urls.payment);
  });
  test('TC-UI-026 - should complete payment and download valid invoice @smoke', async ({
    page,
    homePage,
    loginPage,
    productDetailsPage,
    cartPage,
    checkoutPage,
    paymentPage,
    paymentDonePage,
    productsPage,
    user,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(user.email, user.password);
    await homePage.header.openProducts();
    await productsPage.productCards.viewProductDetails(1);
    await productDetailsPage.addProductToCart();
    await productDetailsPage.modalWindow.openCart();
    await cartPage.checkoutButton.click();
    const checkoutTotalPrice = await checkoutPage.getTotalPriceValue();
    await checkoutPage.placeOrderButton.click();
    await paymentPage.fillCardForm(paymentCard);
    await paymentPage.payButton.click();
    await paymentDonePage.expectPageTitle(titles.orderPlaced);
    const downloadPromise = page.waitForEvent('download');
    await paymentDonePage.downloadInvoice.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toContain('invoice');
    const invoiceText = await paymentDonePage.getInvoiceText(download);
    expect(invoiceText).toMatch(invoiceTextPattern);
    expect(invoiceText).toContain(user.firstname);
    expect(invoiceText).toContain(user.lastname);
    expect(invoiceText).toContain(checkoutTotalPrice);
  });
});
