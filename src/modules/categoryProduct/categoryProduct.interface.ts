export type TCreateCategoryProduct = {
  productId: string;
  categoryId: string;
};

export type TDeleteBulkProduct = {
  ids: string[];
};


export type { TGetAllCategoryProductsQuery } from "./categoryProduct.validations.ts";
