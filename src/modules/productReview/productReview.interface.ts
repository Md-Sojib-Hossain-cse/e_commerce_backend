import type { ProductReviewStatus } from "../../../generated/prisma/enums";

export type TProductReviewRating = 1 | 2 | 3 | 4 | 5;

export type TCreateProductReviewPayload = {
  productId: string;
  rating: TProductReviewRating;
  title?: string | null;
  comment: string;
};

export type TUpdateProductReviewPayload = {
  rating?: TProductReviewRating;
  title?: string | null;
  comment?: string;
};

export type TGetProductReviewsQuery = {
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "updatedAt" | "rating";
  sortOrder?: "asc" | "desc";
  productId?: string;
  userId?: string;
  rating?: TProductReviewRating;
  status?: ProductReviewStatus;
  searchTerm?: string;
};

export type TModerateProductReviewPayload = {
  status: "APPROVED" | "REJECTED";
};