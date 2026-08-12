import { test, expect } from '../../fixtures/fixtures.js';
import { generateTestUser } from '../../helpers/helpers.js';
import { urls, titles, invalidUser } from '../../test-data/testData.js';
import { UserApi } from '../../api/UserApi.js';

test.describe('Positive tests: Authentication', () => {
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open(urls.home);
  });

  test('TC-UI-002 - should register user', async ({
    page,
    homePage,
    signupPage,
    loginPage,
    accountCreatedPage,
  }) => {
    const user = generateTestUser();
    await homePage.header.openSignupLogin();
    await loginPage.signup(user.name, user.email);
    await signupPage.fillForm(user);
    await signupPage.createAccountButton.click();
    await expect(page).toHaveURL(urls.accountCreated);
    await accountCreatedPage.expectPageTitle(titles.accountCreated);
    await accountCreatedPage.continueButton.click();
    await expect(page).toHaveURL(urls.home);
  });

  test('TC-UI-003 - should login user with correct email and password @smoke', async ({
    page,
    homePage,
    loginPage,
    user,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(user.email, user.password);
    await expect(page).toHaveURL(urls.home);
    await homePage.expectVisible(homePage.header.headerLogout, homePage.header.headerDeleteAccount);
    await homePage.header.expectUserLoggedIn(user.name);
  });

  test('TC-UI-004 - should logout user', async ({ page, homePage, loginPage, user }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(user.email, user.password);
    await homePage.header.expectUserLoggedIn(user.name);
    await homePage.header.logout();
    await expect(page).toHaveURL(urls.login);
    await loginPage.header.expectUserLoggedOut();
  });

  test('TC-UI-005 - should delete user account', async ({ request, page, loginPage }) => {
    const userApi = new UserApi(request);
    const user = generateTestUser();
    await userApi.createUser(user);
    await loginPage.open(urls.login);
    await loginPage.login(user.email, user.password);
    await loginPage.header.expectUserLoggedIn(user.name);
    await loginPage.header.deleteAccount();
    await expect(page).toHaveURL(urls.delete);
  });
});

test.describe('Negative tests: Authentication', () => {
  test.beforeEach(async ({ blockAds, homePage }) => {
    await homePage.open(urls.home);
  });

  test('TC-UI-006 - should reject login with invalid email  @negative', async ({
    homePage,
    loginPage,
    user,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(invalidUser.email, user.password);
    await expect(loginPage.loginError).toBeVisible();
  });

  test('TC-UI-007 should reject login with invalid password @negative', async ({
    homePage,
    loginPage,
    user,
  }) => {
    await homePage.header.openSignupLogin();
    await loginPage.login(user.email, invalidUser.password);
    await expect(loginPage.loginError).toBeVisible();
  });
});
