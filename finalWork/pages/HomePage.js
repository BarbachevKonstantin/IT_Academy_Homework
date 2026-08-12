import { BasePage } from './BasePage.js';

export default class HomePage extends BasePage {
  async expectHomePageVisible() {
    await this.expectVisible(
      this.header.headerLogo,
      this.header.headerHome,
      this.header.headerProducts,
      this.header.headerCart,
      this.header.headerSignupLogin,
      this.filter.categoryTitle,
      this.filter.brandTitle,
    );
  }
}
