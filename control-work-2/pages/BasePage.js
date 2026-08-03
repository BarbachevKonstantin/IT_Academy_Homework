import { HeaderComponent } from "../components/HeaderComponent.js";
import { FooterComponent } from "../components/FooterComponent.js";
import { AddedToCartModalComponent } from "../components/AddedToCartModalComponent.js";
import { expect } from "@playwright/test";

export class BasePage {
  constructor(page) {
    this.page = page;

    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
    this.modalWindow = new AddedToCartModalComponent(page);

    this.scrollUp = page.locator("#scrollUp");
  }

  async open() {
    await this.page.goto("./");
  }

  async expectVisible(...elements) {
    for (const element of elements) {
      await expect(element).toBeVisible();
    }
  }

  async expectElementsExist(element) {
    expect(await element.count()).toBeGreaterThan(0);
  }

  async expectUrl(url) {
    await expect(this.page).toHaveURL(url);
  }

  async clickScrollUpButton() {
    await this.scrollUp.click();
    await expect
      .poll(async () => {
        return await this.page.evaluate(() => window.scrollY);
      })
      .toBe(0);
  }
}
