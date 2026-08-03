import { test, expect } from "../fixtures/fixtures.js";
import { registred_user } from "../test-data/testData.js";

test.describe("Subscription", () => {
  test("TC010 - should verify subscription and scroll up functionality", async ({
    homePage,
    blockAds,
  }) => {
    await homePage.open();
    await homePage.footer.subscribeToUpdate(registred_user.user_email);
    await homePage.expectVisible(homePage.footer.footerSubscriptionMessage);
    await homePage.clickScrollUpButton();
  });
});
