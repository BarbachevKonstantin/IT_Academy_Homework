export function generateTestUser() {
  let date = Date.now();
  let user_data = {
    user_name: "test_user" + date,
    user_email: "test_" + date + "@example.com",
    user_password: "Password1234",
  };
  return user_data;
}
