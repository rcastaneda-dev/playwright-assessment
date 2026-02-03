import { test, expect } from '../lib/fixtures/product.fixture';
import { LoginPage } from '../lib/pages/login.page';
import ProductFactory from '../lib/factories/product';
import { AddProductPage } from '../lib/pages/add-product.page';
import { ProductsGridPage } from '../lib/pages/products-grid.page';
import { CategoryEnum } from '../lib/definitions/CategoryEnum';
import { faker } from '@faker-js/faker';
import { ControlsPage } from '../lib/pages/controls.page';

test.describe('Part IV: CRUD Flow', { tag: ['@CRUD', '@product-management'] }, () => {
  test('TC004: Create Product', { tag: ['@TC004'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.signIn(process.env.DEMO_USERNAME!, process.env.DEMO_PASSWORD!);
    await expect(page).toHaveURL('/index.html');

    const addProductPage = new AddProductPage(page);

    // Build a product using factory with deterministic values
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

    // Validate product is displayed in the products grid
    const productsGridPage = new ProductsGridPage(page);
    await productsGridPage.navigate();
    await expect(productsGridPage.getProductCard(product.productName)).toBeVisible();
  });

  test('TC005: Filter Products', { tag: ['@TC005'] }, async ({ page, createdProduct }) => {
    // Call the createdProduct fixture
    const product = createdProduct;

    const productsGridPage = new ProductsGridPage(page);
    const controlsPage = new ControlsPage(page);

    // Validate product is visible before filtering
    await expect(productsGridPage.getProductCard(product.productName)).toBeVisible();

    // Filter products by category
    await controlsPage.filterByCategoryCombobox.selectOption(CategoryEnum.ELECTRONICS.toString());

    // Validate product is still visible
    await expect(productsGridPage.getProductCard(product.productName)).toBeVisible();
  });

  test('TC006: Delete Product', { tag: ['@TC006'] }, async ({ page, createdProduct }) => {
    const product = createdProduct;

    // Validate product is visible before deleting
    const productsGridPage = new ProductsGridPage(page);
    await expect(productsGridPage.getProductCard(product.productName)).toBeVisible();

    const controlsPage = new ControlsPage(page);

    // Trigger the delete action (opens the modal)
    await controlsPage.deleteProduct(product);

    // Wait for the modal to appear and click the confirm delete button
    const modal = page.locator('#modal[role="dialog"]');
    await expect(modal).toBeVisible();
    await page.locator('#modal-confirm-btn').click();

    await expect(
      page.getByText(`Success product "${product.productName}" deleted successfully`)
    ).toBeVisible();

    // Verify product is removed from the grid
    await expect(productsGridPage.getProductCard(product.productName)).toBeHidden();
  });
});
