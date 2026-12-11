import type { ProductVariantStatus } from "../../../generated/prisma/enums";

export type TCreateProductVariant = {
  productId: string;
  sku: string;
  barcode?: string;
  color?: string;
  colorCode?: string;
  size?: string;
  price: number;
  salePrice?: number;
  stock: number;
  reservedStock: number;
  lowStockThreshold: number;
  image: string;
  imagePublicId: string;
  status: ProductVariantStatus;
};
