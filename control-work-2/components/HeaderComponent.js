export class HeaderComponent {
  constructor(page) {
    this.page = page;

    this.headerHome = page.getByRole("link", { name: "Home" });
    this.headerProducts = page.getByRole("link", { name: "Products" });
    this.headerCart = page.getByRole("link", { name: "Cart" });
    this.headerSignupLogin = page.getByRole("link", {
      name: " Signup / Login",
    });
    this.headerLogout = page.getByRole("link", { name: " Logout" });
    this.headerDeleteAccount = page.getByRole("link", {
      name: " Delete Account",
    });
    this.headerLogo = page.getByAltText("Website for automation practice");
  }
  async openProducts() {
    await this.headerProducts.click();
  }
  async openCart() {
    await this.headerCart.click();
  }
  async openSignupLogin() {
    await this.headerSignupLogin.click();
  }
  async logout() {
    await this.headerLogout.click();
  }
  async deleteAccount() {
    await this.headerDeleteAccount.click();
  }
  async openHome() {
    await this.headerHome.click();
  }
}
