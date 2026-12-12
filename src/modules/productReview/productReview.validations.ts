import { z } from "zod";
import { ProductReviewStatus } from "../../../generated/prisma/enums";
import {
  allowedProductReviewSortableFields,
  MODERATABLE_PRODUCT_REVIEW_STATUSES,
  PRODUCT_REVIEW_COMMENT_MAX_LENGTH,
  PRODUCT_REVIEW_MAX_LIMIT,
  PRODUCT_REVIEW_MAX_RATING,
  PRODUCT_REVIEW_MIN_RATING,
} from "./productReview.consts";

const ratingValidationSchema = z.coerce
  .number()
  .int()
  .min(PRODUCT_REVIEW_MIN_RATING)
  .max(PRODUCT_REVIEW_MAX_RATING)
  .pipe(
    z.union([
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
    ]),
  );

const reviewTitleValidationSchema = z.string().trim().min(1).max(100);

const reviewCommentValidationSchema = z
  .string()
  .trim()
  .min(1)
  .max(PRODUCT_REVIEW_COMMENT_MAX_LENGTH);

export const createProductReviewValidationSchema = z
  .object({
    productId: z.string().uuid("Invalid product ID."),
    rating: ratingValidationSchema,
    title: reviewTitleValidationSchema.nullable().optional(),
    comment: reviewCommentValidationSchema,
  })
  .strict();

export const updateProductReviewValidationSchema = z
  .object({
    rating: ratingValidationSchema.optional(),
    title: reviewTitleValidationSchema.nullable().optional(),
    comment: reviewCommentValidationSchema.optional(),
  })
  .strict()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "Provide at least one review field to update.",
  });

export const getProductReviewsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).max(1_000_000).default(1),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(PRODUCT_REVIEW_MAX_LIMIT)
      .default(10),
    sortBy: z.enum(allowedProductReviewSortableFields).default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
    productId: z.string().uuid().optional(),
    userId: z.string().uuid().optional(),
    rating: ratingValidationSchema.optional(),
    status: z.enum(ProductReviewStatus).optional(),
    searchTerm: z.string().trim().max(100).optional(),
  })
  .strict();

export const productReviewIdParamsSchema = z
  .object({
    id: z.string().uuid("Invalid product review ID."),
  })
  .strict();

export const productReviewProductIdParamsSchema = z
  .object({
    productId: z.string().uuid("Invalid product ID."),
  })
  .strict();

export const moderateProductReviewValidationSchema = z
  .object({
    status: z.enum(MODERATABLE_PRODUCT_REVIEW_STATUSES),
  })
  .strict();

export type TCreateProductReviewRequest = z.infer<
  typeof createProductReviewValidationSchema
>;
export type TUpdateProductReviewRequest = z.infer<
  typeof updateProductReviewValidationSchema
>;
export type TGetProductReviewsRequest = z.infer<
  typeof getProductReviewsQuerySchema
>;
export type TModerateProductReviewRequest = z.infer<
  typeof moderateProductReviewValidationSchema
>;
