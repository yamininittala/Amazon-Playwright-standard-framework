import { test } from '@playwright/test';
import { AmazonHomePage } from '../../pages/AmazonHomePage';
import { AmazonSearchResultsPage } from '../../pages/AmazonSearchResultsPage';
import { AmazonProductPage } from '../../pages/AmazonProductPage';
import { products } from '../fixtures/testData';

test.describe('Amazon E2E – Search to Cart', () => {
  test('should navigate from search results to product page and confirm Add to Cart is available', async ({
    page
  }) => {
    const homePage = new AmazonHomePage(page);
    const resultsPage = new AmazonSearchResultsPage(page);
    const productPage = new AmazonProductPage(page);

    await test.step('Navigate to Amazon home page', async () => {
      await homePage.open();
    });

    await test.step('Search for a laptop', async () => {
      await homePage.searchFor(products.laptop);
      await resultsPage.expectResultsFor(products.laptop);
    });

    await test.step('Open the first search result', async () => {
      await resultsPage.openFirstResult();
    });

    await test.step('Assert product title and price are displayed', async () => {
      await productPage.expectProductDetailsVisible();
      await productPage.expectPriceVisible();
    });

    await test.step('Assert Add to Cart button is visible and enabled', async () => {
      await productPage.expectAddToCartAvailable();
    });
  });
});
