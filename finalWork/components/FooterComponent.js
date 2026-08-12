export class FooterComponent {
  constructor(page) {
    this.footerSubscriptionInput = page.getByPlaceholder('Your email address');
    this.footerSubscriptionButton = page.locator('#subscribe');
    this.footerSubscriptionMessage = page.locator('#success-subscribe');
  }
  async subscribeToUpdate(email) {
    await this.footerSubscriptionInput.fill(email);
    await this.footerSubscriptionButton.click();
  }
}
