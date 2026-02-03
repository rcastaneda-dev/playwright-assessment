import { type CategoryEnum } from './CategoryEnum';

export interface Product {
  productName: string;
  productSku: string;
  productPrice: string;
  productCategory: CategoryEnum;
  isProductInStock: boolean;
  productDescription: string;
}
