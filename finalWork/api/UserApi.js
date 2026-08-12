import { expect } from '@playwright/test';

export class UserApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = 'https://automationexercise.com/api';
  }

  async createUser(userData) {
    return await this.request.post(`${this.baseUrl}/createAccount`, {
      form: userData,
      headers: {
        Referer: 'https://automationexercise.com/',
      },
    });
  }
  async deleteUser(userData) {
    return await this.request.delete(`${this.baseUrl}/deleteAccount`, {
      form: { email: userData.email, password: userData.password },
      headers: {
        Referer: 'https://automationexercise.com/',
      },
    });
  }
  async getUserByEmail(email) {
    return await this.request.get(`${this.baseUrl}/getUserDetailByEmail`, {
      params: {
        email: email,
      },
    });
  }
  async updateUser(userData) {
    return await this.request.put(`${this.baseUrl}/updateAccount`, {
      form: userData,
      headers: {
        Referer: 'https://automationexercise.com/',
      },
    });
  }
  async verifyUserUpdated(email, expectedUser) {
    const response = await this.getUserByEmail(email);
    const actualUser = await response.json();
    const fieldMap = {
      name: 'name',
      email: 'email',
      title: 'title',
      firstname: 'first_name',
      lastname: 'last_name',
      company: 'company',
      address1: 'address1',
      address2: 'address2',
      country: 'country',
      state: 'state',
      city: 'city',
      zipcode: 'zipcode',
    };

    for (const [expectedKey, actualKey] of Object.entries(fieldMap)) {
      expect(actualUser.user[actualKey]).toBe(expectedUser[expectedKey]);
    }
  }
  async verifyLogin(userData) {
    return await this.request.post(`${this.baseUrl}/verifyLogin`, {
      form: userData,
      headers: {
        Referer: 'https://automationexercise.com/',
      },
    });
  }
}
