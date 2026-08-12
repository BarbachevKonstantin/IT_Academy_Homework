import {
  HeaderComponent,
  ProductCardComponent,
  FilterComponent,
  FooterComponent,
  AddedToCartModalComponent,
  CartTableComponent,
} from '../components/index.js';
import { expect } from '@playwright/test';

export const KEYS = {
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
};

export class BasePage {
  constructor(page) {
    this.page = page;

    this.header = new HeaderComponent(page);
    this.filter = new FilterComponent(page);
    this.footer = new FooterComponent(page);
    this.modalWindow = new AddedToCartModalComponent(page);
    this.productCards = new ProductCardComponent(page);
    this.cartTable = new CartTableComponent(page);

    this.scrollUp = page.locator('#scrollUp');
    this.pageTitle = page.locator('.title.text-center');
  }

  async open(url) {
    await this.page.goto(url);
  }

  async expectVisible(...elements) {
    for (const element of elements) {
      await expect(element).toBeVisible();
    }
  }

  async expectElementExist(element) {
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
  async expectPageTitle(titleText, titleIndex = 0) {
    await expect(this.pageTitle.nth(titleIndex)).toContainText(titleText);
  }

  async pressKey(key) {
    await this.page.keyboard.press(key);
  }
}
