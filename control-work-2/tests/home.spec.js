import { test, expect } from "../fixtures/fixtures.js";
import { urls } from "../test-data/testData.js";

let homePage;

test.describe("Home page", () => {
  test("TC001 - should display home page successfully", async ({
    homePage,
    blockAds,
  }) => {
    await homePage.open();
    await homePage.expectUrl(urls.home);
    await homePage.verifyHomePageLoaded();
  });
});
