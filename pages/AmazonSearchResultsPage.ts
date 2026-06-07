import { expect, Locator, Page } from '@playwright/test';

export class AmazonSearchResultsPage {
  readonly page: Page;
  readonly results: Locator;
  readonly productLinks: Locator;
  readonly searchKeyword: Locator;

  constructor(page: Page) {
    this.page = page;
    this.results = page.locator('[data-component-type="s-search-result"]');
    this.productLinks = page.locator(
      '[data-component-type="s-search-result"] a[href*="/dp/"], [data-component-type="s-search-result"] a[href*="/gp/product/"]'
    );
    this.searchKeyword = page.locator('.a-color-state').first();
  }

  async expectResultsFor(productName: string): Promise<void> {
    await expect(this.page).toHaveURL(
      new RegExp(`k=${encodeURIComponent(productName).replace(/%20/g, '\\+')}`)
    );
    await expect(this.results.first()).toBeVisible();
  }

  async openFirstResult(): Promise<void> {
    await expect(this.productLinks.first()).toBeVisible();
    await this.productLinks.first().click();
  }

  async expectProductLinksVisible(): Promise<void> {
    await expect(this.productLinks.first()).toBeVisible();
    await expect(this.productLinks.first()).toHaveAttribute('href', /\/dp\/|\/gp\/product\//);
  }
}
