import type { ProductVariantStatus } from "../../../generated/prisma/enums";

export type TProductVariantInput = {
  sku: string;
  barcode?: string | null;
  color?: string | null;
  colorCode?: string | null;
  size?: string | null;
  unit_cost?: number | null;
  price: number;
  salePrice?: number | null;
  stock: number;
  reservedStock?: number;
  lowStockThreshold?: number;
  status?: ProductVariantStatus;
};

export type TCreateProductVariantsPayload = {
  productId: string;
  variants: TProductVariantInput[];
};

export type TUpdateProductVariantPayload = {
  sku?: string;
  barcode?: string | null;
  color?: string | null;
  colorCode?: string | null;
  size?: string | null;
  unit_cost?: number | null;
  price?: number;
  salePrice?: number | null;
  stock?: number;
  reservedStock?: number;
  lowStockThreshold?: number;
  status?: ProductVariantStatus;
};

export type TGetProductVariantsQuery = {
  page?: number;
  limit?: number;
  sortBy?: "sku" | "price" | "stock" | "status" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
  productId?: string;
  sku?: string;
  size?: string;
  color?: string;
  priceFrom?: number;
  priceTo?: number;
  status?: ProductVariantStatus;
  availability?: "IN_STOCK" | "OUT_OF_STOCK";
  searchTerm?: string;
};
