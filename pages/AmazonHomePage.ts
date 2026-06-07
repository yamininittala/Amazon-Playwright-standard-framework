import { expect, Locator, Page } from '@playwright/test';

export class AmazonHomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly searchSubmitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('#twotabsearchtextbox');
    this.searchSubmitButton = page.locator('#nav-search-submit-button');
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await expect(this.searchBox).toBeVisible();
  }

  async searchFor(productName: string): Promise<void> {
    await this.searchBox.click();
    await this.searchBox.fill(productName);
    await this.searchSubmitButton.click();
  }
}
