import { type Page, type Locator } from '@playwright/test';
import { type Product } from '../definitions/Product';

export class AddProductPage {
  readonly page: Page;
  readonly productNameTextbox: Locator;
  readonly productSkuTextbox: Locator;
  readonly productPriceSpinbutton: Locator;
  readonly productCategoryCombobox: Locator;
  readonly isProductInStockCheckbox: Locator;
  readonly productDescriptionTextbox: Locator;
  readonly saveButton: Locator;
  readonly resetButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Using exact matching to prevent collisions with the 'Search by name or SKU...' search input
    this.productNameTextbox = page.getByRole('textbox', { name: 'Name *', exact: true });
    this.productSkuTextbox = page.getByRole('textbox', { name: 'SKU *', exact: true });
    this.productPriceSpinbutton = page.getByRole('spinbutton', { name: 'Price' });
    this.productCategoryCombobox = page.getByRole('combobox', { name: 'Category *', exact: true });
    this.isProductInStockCheckbox = page.locator('.toggle-label');
    this.productDescriptionTextbox = page.getByRole('textbox', { name: 'Description' });
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
  }

  async addProduct(product: Product) {
    const {
      productName,
      productSku,
      productPrice,
      productCategory,
      isProductInStock,
      productDescription,
    } = product;

    await this.productNameTextbox.fill(productName);
    await this.productSkuTextbox.fill(productSku);
    await this.productPriceSpinbutton.fill(productPrice);
    await this.productCategoryCombobox.selectOption(productCategory.toString());
    if (isProductInStock) {
      await this.isProductInStockCheckbox.check();
    } else {
      await this.isProductInStockCheckbox.uncheck();
    }
    await this.productDescriptionTextbox.fill(productDescription);
    await this.saveButton.click();
  }
}
