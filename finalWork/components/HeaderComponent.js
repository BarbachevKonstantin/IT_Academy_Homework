import { expect } from '@playwright/test';
export class HeaderComponent {
  constructor(page) {
    this.headerHome = page.getByRole('link', { name: 'Home' });
    this.headerProducts = page.getByRole('link', { name: 'Products' });
    this.headerCart = page.getByRole('link', { name: 'Cart' });
    this.headerSignupLogin = page.getByRole('link', {
      name: ' Signup / Login',
    });
    this.headerContactUs = page.getByRole('link', { name: ' Contact us' });
    this.headerLogout = page.getByRole('link', { name: ' Logout' });
    this.headerDeleteAccount = page.getByRole('link', {
      name: ' Delete Account',
    });
    this.loggedUser = page.locator('li a').filter({
      hasText: 'Logged in as',
    });
    this.headerLogo = page.getByAltText('Website for automation practice');
  }

  async openHome() {
    await this.headerHome.click();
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
  async openContactUs() {
    await this.headerContactUs.click();
  }
  async logout() {
    await this.headerLogout.click();
  }
  async deleteAccount() {
    await this.headerDeleteAccount.click();
  }

  async expectUserLoggedIn(username) {
    await expect(this.loggedUser).toContainText(`Logged in as ${username}`);
    await expect(this.headerLogout).toBeVisible();
    await expect(this.headerDeleteAccount).toBeVisible();
  }

  async expectUserLoggedOut() {
    await expect(this.loggedUser).not.toBeVisible();
    await expect(this.headerLogout).not.toBeVisible();
  }
}
