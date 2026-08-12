import { test as base, expect } from '@playwright/test';
import {
  HomePage,
  SignupPage,
  LoginPage,
  ProductsPage,
  ProductDetailsPage,
  CartPage,
  ContactPage,
  AccountCreatedPage,
  CheckoutPage,
  PaymentPage,
  PaymentDonePage,
} from '../pages';

import { generateTestUser } from '../helpers/helpers.js';
import { UserApi } from '../api/UserApi.js';

export const test = base.extend({
  blockAds: async ({ page }, use) => {
    await page.route('**/*', async (route) => {
      const url = route.request().url();

      if (url.includes('googleads')) {
        await route.abort();
      } else {
        await route.continue();
      }
    });
    await use();
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  signupPage: async ({ page }, use) => {
    const signupPage = new SignupPage(page);
    await use(signupPage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  contactPage: async ({ page }, use) => {
    const contactPage = new ContactPage(page);
    await use(contactPage);
  },

  accountCreatedPage: async ({ page }, use) => {
    const accountCreatedPage = new AccountCreatedPage(page);
    await use(accountCreatedPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  paymentPage: async ({ page }, use) => {
    const paymentPage = new PaymentPage(page);
    await use(paymentPage);
  },

  paymentDonePage: async ({ page }, use) => {
    const paymentDonePage = new PaymentDonePage(page);
    await use(paymentDonePage);
  },

  user: async ({ request }, use) => {
    const userApi = new UserApi(request);
    const user = generateTestUser();
    await userApi.createUser(user);
    await use(user);
    await userApi.deleteUser(user);
  },
});

export { expect };
