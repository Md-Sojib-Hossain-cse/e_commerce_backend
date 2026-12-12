export const PRODUCT_REVIEW_MIN_RATING = 1;
export const PRODUCT_REVIEW_MAX_RATING = 5;
export const PRODUCT_REVIEW_COMMENT_MAX_LENGTH = 100;
export const PRODUCT_REVIEW_DEFAULT_PAGE = 1;
export const PRODUCT_REVIEW_DEFAULT_LIMIT = 10;
export const PRODUCT_REVIEW_MAX_LIMIT = 100;

export const PUBLIC_PRODUCT_REVIEW_STATUS = "APPROVED" as const;

export const MODERATABLE_PRODUCT_REVIEW_STATUSES = [
  "APPROVED",
  "REJECTED",
] as const;

export const allowedProductReviewSortableFields = [
  "createdAt",
  "updatedAt",
  "rating",
] as const;
