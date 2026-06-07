import { expect, Locator, Page } from '@playwright/test';

export class AmazonProductPage {
  readonly page: Page;
  readonly productTitle: Locator;
  readonly priceBlock: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitle = page.locator('#productTitle');
    this.priceBlock = page.locator(
      '#corePriceDisplay_desktop_feature_div, #corePrice_feature_div'
    );
    this.addToCartButton = page.locator('#add-to-cart-button');
  }

  async expectProductDetailsVisible(): Promise<void> {
    await expect(this.productTitle).toBeVisible();
    await expect(this.productTitle).not.toHaveText('');
  }

  async expectPriceVisible(): Promise<void> {
    await expect(this.priceBlock).toBeVisible();
  }

  async expectAddToCartAvailable(): Promise<void> {
    await expect(this.addToCartButton).toBeVisible();
    await expect(this.addToCartButton).toBeEnabled();
  }
}
