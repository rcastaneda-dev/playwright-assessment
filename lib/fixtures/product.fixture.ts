import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import ProductFactory from '../factories/product';
import { AddProductPage } from '../pages/add-product.page';
import { LoginPage } from '../pages/login.page';
import { CategoryEnum } from '../definitions/CategoryEnum';
import { type Product } from '../definitions/Product';

/**
 * This fixture will take care of the product creation based on the product definition in the "practical test assessment requirements".
 * - Fill out the "Add New Product" form.
 * - Name: "Automation Laptop [RandomID]"
 * - Price: "1500"
 * - Category: "Electronics"
 * - In Stock: Checked (True)
 * - Click "Save Product".
 */
export const test = base.extend<{
  createdProduct: Product;
}>({
  createdProduct: async ({ page }, use) => {
    // Retrieve credentials from environment - fail fast if not configured
    const username = process.env.DEMO_USERNAME;
    const password = process.env.DEMO_PASSWORD;

    // Validate credentials are available before proceeding
    if (!username || !password) {
      throw new Error('Environment variables DEMO_USERNAME and DEMO_PASSWORD must be set');
    }

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.signIn(username, password);
    await expect(page).toHaveURL('/index.html');

    const addProductPage = new AddProductPage(page);
    const product = ProductFactory.build({
      productName: `Automation Laptop [${faker.string.alphanumeric({ casing: 'upper' })}]`,
      productPrice: '1500',
      productCategory: CategoryEnum.ELECTRONICS,
      isProductInStock: true,
    });
    await addProductPage.addProduct(product);

    await expect(
      page.getByText(`Success product "${product.productName}" created successfully`)
    ).toBeVisible();

    await use(product);
  },
});

export { expect } from '@playwright/test';
