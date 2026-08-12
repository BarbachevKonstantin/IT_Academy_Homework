import { expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { acceptDialog } from '../helpers/helpers.js';

export default class ContactPage extends BasePage {
  constructor(page) {
    super(page);

    this.contactNameInput = page.getByTestId('name');
    this.contactEmailInput = page.getByTestId('email');
    this.contactSubjectInput = page.getByTestId('subject');
    this.contactMessageInput = page.getByTestId('message');
    this.contactSubmitButton = page.getByTestId('submit-button');
    this.contactSuccessMessage = page.locator('.status.alert.alert-success');
    this.contactGoHome = page.locator('a.btn.btn-success');
  }

  async expectContactFormVisible() {
    await this.expectVisible(
      this.contactNameInput,
      this.contactEmailInput,
      this.contactSubjectInput,
      this.contactMessageInput,
      this.contactSubmitButton,
    );
  }

  async fillContactForm(user) {
    await this.contactNameInput.fill(user.name);
    await this.contactEmailInput.fill(user.email);
    await this.contactSubjectInput.fill(user.user_message);
    await this.contactMessageInput.fill(user.user_message);
  }

  async submitContactForm() {
    acceptDialog(this.page);
    await this.contactSubmitButton.click();
  }

  async expectSuccessfulSubmission(text) {
    await this.expectVisible(this.contactSuccessMessage, this.contactGoHome);
    await expect(this.contactSuccessMessage).toContainText(text);
  }
}
