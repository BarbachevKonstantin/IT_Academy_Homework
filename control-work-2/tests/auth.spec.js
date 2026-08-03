import { test, expect } from "../fixtures/fixtures.js";
import { generateTestUser } from "../helpers/helpers.js";
import { userData, registred_user, urls } from "../test-data/testData.js";

const user = generateTestUser();

test.describe("Authentication", () => {
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open();
  });

  test("TC002 - should register user successfully", async ({
    page,
    homePage,
    signupPage,
    loginPage,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.signup(user.user_name, user.user_email);
    await signupPage.fillForm(user, userData);
    await signupPage.clickCreateAccount();
    await expect(page).toHaveURL(urls.accountCreated);
  });

  test("TC003 - should login user with correct email and password", async ({
    page,
    homePage,
    loginPage,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(
      registred_user.user_email,
      registred_user.user_password,
    );
    await expect(page).toHaveURL(urls.home);
    await homePage.expectVisible(
      homePage.header.headerLogout,
      homePage.header.headerDeleteAccount,
    );
  });
});
