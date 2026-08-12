import { BasePage } from './BasePage.js';

export default class PaymentPage extends BasePage {
  constructor(page) {
    super(page);

    this.cardNameInput = page.getByTestId('name-on-card');
    this.cardNumberInput = page.getByTestId('card-number');
    this.cardCVCInput = page.getByTestId('cvc');
    this.cardExpMonthInput = page.getByTestId('expiry-month');
    this.cardExpYearInput = page.getByTestId('expiry-year');
    this.payButton = page.getByTestId('pay-button');
  }

  async fillCardForm(card) {
    await this.cardNameInput.fill(card.name);
    await this.cardNumberInput.fill(card.number);
    await this.cardCVCInput.fill(card.cvc);
    await this.cardExpMonthInput.fill(card.expMonth);
    await this.cardExpYearInput.fill(card.expYear);
  }
}
