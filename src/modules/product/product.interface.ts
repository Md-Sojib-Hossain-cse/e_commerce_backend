import type { Prisma } from "../../../generated/prisma/client";
import type { ProductStatus } from "../../../generated/prisma/enums";
import type { TCreateProductImage } from "../productImage/productImage.interface";
import type { TCreateProductVariant } from "../variant/variant.interface";

export type TProduct = {
  brandId?: string;
  sizeChartId?: string;
  name: string;
  slug?: string;
  shortDescription: string;
  description: string;
  price: number;
  salePrice?: number;
  image?: string;
  imagePublicId?: string;
  status?: ProductStatus;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  publishedAt?: Date;
};

export type TProductSafePayload = {
  brandId?: string;
  sizeChartId?: string;
  name: string;
  slug?: string;
  shortDescription: string;
  price: number;
  salePrice?: number;
  image: string;
  imagePublicId: string;
  status?: ProductStatus;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  metaTittle?: string;
  metaDescription?: string;
  publishedAt?: Date;
};

export type TCreateProduct = {
  product: Prisma.ProductsUncheckedCreateInput;
  gallery?: Omit<TCreateProductImage, "productId">[];
  variants?: Omit<
    TCreateProductVariant,
    "productId" | "imagePublicId" | "url"
  >[];
  categories?: string[];
};

export type TProductImages = {
  image?: Express.Multer.File[];
  variant?: Express.Multer.File[];
  gallery?: Express.Multer.File[];
};

export type TVariantUploadData = Omit<
  TCreateProductVariant,
  "productId" | "url" | "imagePublicId"
> & {
  image: string;
  imagePublicId: string;
};

export type TGalleryUploadData = Omit<TCreateProductImage, "productId"> & {
  url: string;
  imagePublicId: string;
};

export type TGetAllProductQuery = {
  searchTerm?: string;
  page?: number;
  limit?: number;
  sortBy?:
    | "name"
    | "price"
    | "salePrice"
    | "status"
    | "isFeatured"
    | "isNewArrival"
    | "isBestSeller"
    | "publishedAt"
    | "createdAt"
    | "updatedAt";
  sortOrder?: "asc" | "desc";
  priceFrom?: number;
  priceTo?: number;
  status?: ProductStatus;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isDiscounted?: boolean;
  brandId?: string;
  categorySlug?: string;
  categoryId?: string;
  sizeChartId?: string;
  publishedAtFrom?: Date;
  publishedAtTo?: Date;
  createdAtFrom?: Date;
  createdAtTo?: Date;
};
