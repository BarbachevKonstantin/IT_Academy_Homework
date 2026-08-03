import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";

export default class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async verifyHomePageLoaded() {
    await this.expectVisible(
      this.header.headerLogo,
      this.header.headerHome,
      this.header.headerProducts,
      this.header.headerCart,
      this.header.headerSignupLogin,
      ////ДОБАВИТЬ в ПРОВЕРКУ ХОУМ ПЕЙДЖ - features items category brands
    );
  }

  async open() {
    await this.page.goto("/");
  }
}
