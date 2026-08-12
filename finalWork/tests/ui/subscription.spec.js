import { test } from '../../fixtures/fixtures.js';
import { generateTestUser } from '../../helpers/helpers.js';
import { urls } from '../../test-data/testData.js';

test.describe('Subscription test', () => {
  let email;
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open(urls.home);
    email = generateTestUser().email;
  });
  test('TC-UI-023 - should verify subscription and scroll up functionality', async ({
    homePage,
  }) => {
    await homePage.footer.subscribeToUpdate(email);
    await homePage.expectVisible(homePage.footer.footerSubscriptionMessage);
    await homePage.clickScrollUpButton();
  });
  test('TC-UI-024 - should subscribe to updates from cart page', async ({ homePage, cartPage }) => {
    await homePage.header.openCart();
    await cartPage.footer.subscribeToUpdate(email);
    await cartPage.expectVisible(cartPage.footer.footerSubscriptionMessage);
  });
});
