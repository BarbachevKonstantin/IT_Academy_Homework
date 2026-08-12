export function generateTestUser() {
  const date = Date.now();
  const user = {
    name: 'test_user' + date,
    email: 'test_' + date + '@example.com',
    password: 'Password1234',
    title: 'Mr',
    firstname: 'User',
    lastname: 'Random',
    birth_date: '1',
    birth_month: 'January',
    birth_year: '1991',
    company: 'Random',
    address1: date + 'Street1',
    address2: date + 'Street2',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipcode: '31415',
    mobile_number: '4181337000',
    user_message: 'Hello, World! No bugs found... yet.',
    review: 'Works as expected. LGTM 👍',
  };

  user.addressLines = [user.company, user.address1, user.address2];

  user.cityStatePostcode = [user.city, user.state, user.zipcode];

  user.checkoutAddress = {
    name: `${user.title}. ${user.firstname} ${user.lastname}`,
    addressLines: user.addressLines,
    country: user.country,
    phone: user.mobile_number,
    cityStatePostcode: `${user.city} ${user.state} ${user.zipcode}`,
  };
  return user;
}

export function acceptDialog(page) {
  page.once('dialog', async (dialog) => {
    await dialog.accept();
  });
}
