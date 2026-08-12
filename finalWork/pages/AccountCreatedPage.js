import { BasePage } from './BasePage.js';

export default class AccountCreatedPage extends BasePage {
  constructor(page) {
    super(page);

    this.continueButton = page.getByTestId('continue-button');
  }
}
