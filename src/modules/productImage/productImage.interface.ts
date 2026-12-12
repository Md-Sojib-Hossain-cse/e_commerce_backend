export type TCreateProductImage = {
  productId: string;
  url: string;
  imagePublicId: string;
  alt?: string;
  logo?: string;
  isPrimary?: boolean;
  sortOrder: number;
};

export type TProductImageMetadata = {
  alt?: string | null;
  logo?: string | null;
  isPrimary?: boolean;
  sortOrder?: number;
};

export type TUpdateProductImage = {
  alt?: string | null;
  logo?: string | null;
  isPrimary?: boolean;
  sortOrder?: number;
};

export type TGetProductImagesQuery = {
  page?: number;
  limit?: number;
  sortBy?: "sortOrder" | "createdAt" | "updatedAt";
  sortOrder?: "asc" | "desc";
};
