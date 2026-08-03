export class FooterComponent {
  constructor(page) {
    this.page = page;

    this.footerSubscriptionInput = page.getByPlaceholder("Your email address");
    this.footerSubscriptionButton = page.locator("#subscribe");
    this.footerSubscriptionMessage = page.locator("#success-subscribe");
  }
  async subscribeToUpdate(userEmail) {
    await this.footerSubscriptionInput.fill(userEmail);
    await this.footerSubscriptionButton.click();
  }
}
