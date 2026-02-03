import { type Page, type Locator } from '@playwright/test';

export class ProductsGridPage {
  readonly page: Page;
  readonly gridRegion: Locator;

  constructor(page: Page) {
    this.page = page;
    this.gridRegion = page.getByRole('region', { name: 'Products' });
  }

  async navigate() {
    await this.page.goto('/index.html');
  }

  /**
   * Dynamically locates a product card by its name
   * @param productName - The name of the product to locate
   * @returns The locator for the product card
   */
  getProductCard(productName: string): Locator {
    return this.gridRegion.locator('.product-card', { hasText: productName });
  }
}
