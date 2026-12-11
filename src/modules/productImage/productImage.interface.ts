export type TCreateProductImage = {
  productId: string;
  url: string;
  imagePublicId: string;
  alt?: string;
  logo?: string;
  isPrimary?: boolean;
  sortOrder: number;
};
