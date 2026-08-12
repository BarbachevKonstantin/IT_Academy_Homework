import { BasePage } from './BasePage.js';

export default class SignupPage extends BasePage {
  constructor(page) {
    super(page);

    this.mrTitle = page.locator('#uniform-id_gender1');
    this.mrsTitle = page.locator('#uniform-id_gender2');
    this.firstName = page.getByTestId('first_name');
    this.lastName = page.getByTestId('last_name');
    this.password = page.getByTestId('password');
    this.birthDay = page.getByTestId('days');
    this.birthMonth = page.getByTestId('months');
    this.birthYear = page.getByTestId('years');
    this.country = page.getByTestId('country');
    this.address = page.getByTestId('address');
    this.company = page.getByTestId('company');
    this.address2 = page.getByTestId('address2');
    this.state = page.getByTestId('state');
    this.city = page.getByTestId('city');
    this.zipcode = page.getByTestId('zipcode');
    this.mobileNumber = page.getByTestId('mobile_number');
    this.createAccountButton = page.getByRole('button', {
      name: 'Create Account',
    });
  }

  async fillForm(user) {
    await this.mrTitle.click();
    await this.firstName.fill(user.firstname);
    await this.lastName.fill(user.lastname);
    await this.password.fill(user.password);
    await this.birthDay.selectOption(user.birth_date);
    await this.birthMonth.selectOption(user.birth_month);
    await this.birthYear.selectOption(user.birth_year);
    await this.address.fill(user.address1);
    await this.address2.fill(user.address2);
    await this.company.fill(user.company);
    await this.country.selectOption(user.country);
    await this.state.fill(user.state);
    await this.city.fill(user.city);
    await this.zipcode.fill(user.zipcode);
    await this.mobileNumber.fill(user.mobile_number);
  }
}
