import { test, expect } from '@playwright/test';
import { AmazonHomePage } from '../../pages/AmazonHomePage';
import { AmazonSearchResultsPage } from '../../pages/AmazonSearchResultsPage';
import { products } from '../fixtures/testData';

test.describe('Amazon public shopping flow', () => {
  test('should search for a product and show relevant results', async ({ page }) => {
    const homePage = new AmazonHomePage(page);
    const resultsPage = new AmazonSearchResultsPage(page);

    await homePage.open();
    await homePage.searchFor(products.laptop);
    await resultsPage.expectResultsFor(products.laptop);
  });

  test('should display product links in search results', async ({ page }) => {
    const homePage = new AmazonHomePage(page);
    const resultsPage = new AmazonSearchResultsPage(page);

    await homePage.open();
    await homePage.searchFor(products.headphones);
    await resultsPage.expectResultsFor(products.headphones);
    await resultsPage.expectProductLinksVisible();
  });

  test('should handle a no-results search without crashing', async ({ page }) => {
    const homePage = new AmazonHomePage(page);

    await homePage.open();
    // Deliberately obscure term unlikely to match any product
    await homePage.searchFor('zxqwvbnmkjhgfdsa99887766');

    // Page must remain on the search results route — not error out
    await expect(page).toHaveURL(/s\?k=/);
    // Top-level search container must always be present, even when empty
    await expect(page.locator('#search')).toBeVisible();
  });
});
