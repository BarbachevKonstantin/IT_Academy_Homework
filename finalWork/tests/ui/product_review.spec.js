import { test } from '../../fixtures/fixtures.js';
import { messages, titles, urls } from '../../test-data/testData.js';
import { generateTestUser } from '../../helpers/helpers.js';

test.describe('Product review test', () => {
  test('TC-UI-019 - should submit product review successfully', async ({
    productsPage,
    productDetailsPage,
    blockAds,
  }) => {
    const user = generateTestUser();
    await productsPage.open(urls.products);
    await productsPage.expectPageTitle(titles.allProducts);
    await productsPage.productCards.viewProductDetails();
    await productDetailsPage.expectReviewFormVisible();
    await productDetailsPage.fillReviewForm(user);
    await productDetailsPage.reviewSubmitButton.click();
    await productDetailsPage.expectSuccessMessage(messages.reviewFormSuccess);
  });
});
