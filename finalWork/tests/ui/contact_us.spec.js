import { test, expect } from '../../fixtures/fixtures.js';
import { messages, urls } from '../../test-data/testData.js';
import { generateTestUser } from '../../helpers/helpers.js';

test.describe('Contact form test', () => {
  test('TC-UI-011 - should submit contact form successfully', async ({
    contactPage,
    blockAds,
    page,
  }) => {
    const user = generateTestUser();
    await contactPage.open(urls.contact);
    await contactPage.expectContactFormVisible();
    await contactPage.fillContactForm(user);
    await contactPage.submitContactForm();
    await contactPage.expectSuccessfulSubmission(messages.contactFormSuccess);
    await contactPage.contactGoHome.click();
    await expect(page).toHaveURL(urls.home);
  });
});
