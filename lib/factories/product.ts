import { Factory } from 'fishery';
import { type Product } from '../definitions/Product';
import { faker } from '@faker-js/faker';
import { CategoryEnumValues } from '../definitions/CategoryEnum';
import { generateSKU } from '../helpers/main';

const ProductFactory = Factory.define<Product>(({ params }) => ({
  productName: params.productName ?? faker.commerce.productName(),
  productSku: params.productSku ?? generateSKU(),
  productPrice: params.productPrice ?? faker.commerce.price(),
  productCategory: params.productCategory ?? faker.helpers.arrayElement(CategoryEnumValues),
  isProductInStock: params.isProductInStock ?? faker.datatype.boolean(),
  productDescription: params.productDescription ?? faker.commerce.productDescription(),
}));

export default ProductFactory;
