import { test } from '../../fixtures/fixtures.js';
import { urls, titles } from '../../test-data/testData.js';

test.describe('Home page @smoke', () => {
  test('TC-UI-001 - should display home page successfully', async ({ homePage, blockAds }) => {
    await homePage.open(urls.home);
    await homePage.expectUrl(urls.home);
    await homePage.expectPageTitle(titles.featuresItems);
    await homePage.expectPageTitle(titles.recommendedItems, 1);
    await homePage.expectHomePageVisible();
  });
});
