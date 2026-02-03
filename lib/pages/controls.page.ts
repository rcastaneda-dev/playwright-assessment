import { type Page, type Locator } from '@playwright/test';
import { type Product } from '../definitions/Product';

export class ControlsPage {
  readonly page: Page;
  readonly searchByProductNameOrSkuTextbox: Locator;
  readonly filterByCategoryCombobox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.filterByCategoryCombobox = page.getByRole('combobox', { name: /filter by category/i });
    this.searchByProductNameOrSkuTextbox = page.getByRole('textbox', {
      name: /search by product name or SKU/i,
    });
  }

  async deleteProduct(product: Product): Promise<void> {
    await this.page.getByRole('button', { name: `Delete ${product.productName}` }).click();
  }
}
