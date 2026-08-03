import { expect } from "@playwright/test";
export class AddedToCartModalComponent {
  constructor(page) {
    this.page = page;

    this.addedToCartWindow = page.locator("#cartModal");
    this.viewCartLink = this.addedToCartWindow.getByRole("link", {
      name: "View Cart",
    });
    this.continueShoppingButton = this.addedToCartWindow.getByRole("button", {
      name: "Continue Shopping",
    });
  }

  async continueShopping() {
    await expect(this.addedToCartWindow).toBeVisible();
    await this.continueShoppingButton.click();
    await expect(this.addedToCartWindow).toBeHidden();
  }

  async openCart() {
    await expect(this.addedToCartWindow).toBeVisible();
    await this.viewCartLink.click();
  }
}
