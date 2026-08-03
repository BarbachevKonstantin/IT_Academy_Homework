import { test as base, expect } from "@playwright/test";
import {
  HomePage,
  SignupPage,
  LoginPage,
  ProductPage,
  ProductDetailsPage,
  CartPage,
} from "../pages";

export const test = base.extend({
  blockAds: async ({ page }, use) => {
    await page.route("**/*", async (route) => {
      const url = route.request().url();

      if (url.includes("googleads")) {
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

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },
});

export { expect };
