import { UserApi } from '../../api/UserApi.js';
import { updateInfo, invalidUser, messages } from '../../test-data/testData.js';
import { generateTestUser } from '../../helpers/helpers.js';
import { test, expect } from '../../fixtures/fixtures.js';

test.describe('Positive API test', () => {
  let userApi;
  test.beforeEach(async ({ request }) => {
    userApi = new UserApi(request);
  });

  test('TC-API-001 - should create user successfully via API @api', async () => {
    const user = generateTestUser();
    const response = await userApi.createUser(user);
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(201);
    expect(body).toHaveProperty('responseCode');
    expect(body).toHaveProperty('message');
    expect(typeof body.responseCode).toBe('number');
    expect(typeof body.message).toBe('string');
    expect(response.headers()['content-type']).toContain('text/html');
    expect(body.message).toBe(messages.userCreated);
    await userApi.deleteUser(user);
  });
  test('TC-API-002 - should delete user successfully via API @api', async () => {
    const user = generateTestUser();
    await userApi.createUser(user);
    const response = await userApi.deleteUser(user);
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe(messages.accountDeleted);
  });
  test('TC-API-003 - should get user by email successfully via API @api', async ({ user }) => {
    const response = await userApi.getUserByEmail(user.email);
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.user.email).toBe(user.email);
    expect(body.user.first_name).toBe(user.firstname);
    expect(body.user.last_name).toBe(user.lastname);
  });
  test('TC-API-004 - should update user successfully via API @api', async () => {
    const user = generateTestUser();
    const updatedUser = {
      ...user,
      ...updateInfo,
    };
    await userApi.createUser(user);
    const response = await userApi.updateUser(updatedUser);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe(messages.userUpdated);
    await userApi.verifyUserUpdated(updatedUser.email, updatedUser);
    await userApi.deleteUser(updatedUser);
  });
});
test.describe('Negative API test', () => {
  let userApi;
  test.beforeEach(async ({ request }) => {
    userApi = new UserApi(request);
  });
  test('TC-API-005 -  should reject login with invalid credentials via API @api @negative', async () => {
    const response = await userApi.verifyLogin(invalidUser);
    const body = await response.json();
    expect(response.status()).toBe(200);
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe(messages.userNotFound);
  });
});
