import type { Prisma } from "../../../generated/prisma/client";

export const MAX_PRODUCT_VARIANT_IMAGE_COUNT = 5;
export const PRODUCT_VARIANT_UPLOAD_BATCH_SIZE = 3;
export const MAX_PRODUCT_VARIANT_PRICE = 99_999_999.99;

export const allowedProductVariantSortableFields = [
  "sku",
  "price",
  "stock",
  "status",
  "createdAt",
  "updatedAt",
] as const;

export const productVariantUuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const publicProductVariantSelect = {
  id: true,
  productId: true,
  sku: true,
  barcode: true,
  color: true,
  colorCode: true,
  size: true,
  price: true,
  salePrice: true,
  stock: true,
  reservedStock: true,
  lowStockThreshold: true,
  image: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  product: {
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
    },
  },
} satisfies Prisma.ProductVariantsSelect;
