import { expect } from "@playwright/test";
import { BasePage } from "./BasePage.js";
import { generateTestUser } from "../helpers/helpers.js";
import { userData } from "../test-data/testData.js";

export default class SignupPage extends BasePage {
  constructor(page) {
    super(page);

    this.FirstName = page.getByTestId("first_name");
    this.LastName = page.getByTestId("last_name");
    this.Password = page.getByTestId("password");
    this.BirthDay = page.getByTestId("days");
    this.BirthMonth = page.getByTestId("months");
    this.BirthYear = page.getByTestId("years");
    this.Address = page.getByTestId("address");
    this.Country = page.getByTestId("country");
    this.State = page.getByTestId("state");
    this.City = page.getByTestId("city");
    this.Zipcode = page.getByTestId("zipcode");
    this.MobileNumber = page.getByTestId("mobile_number");
    this.createAccountButton = page.getByRole("button", {
      name: "Create Account",
    });
  }

  async isLoaded() {
    await this.expectVisible();
  }

  async fillForm(user, userData) {
    await this.FirstName.fill(userData.firstName);
    await this.LastName.fill(userData.lastName);
    await this.Password.fill(user.user_password);
    await this.BirthDay.selectOption(userData.birthDay);
    await this.BirthMonth.selectOption(userData.birthMonth);
    await this.BirthYear.selectOption(userData.birthYear);
    await this.Address.fill(userData.address);
    await this.Country.selectOption(userData.country);
    await this.State.fill(userData.state);
    await this.City.fill(userData.city);
    await this.Zipcode.fill(userData.zipcode);
    await this.MobileNumber.fill(userData.mobileNumber);
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }
}
