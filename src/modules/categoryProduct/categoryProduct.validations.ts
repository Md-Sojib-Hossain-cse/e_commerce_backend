import z from "zod";
import { jsonParser } from "../../utils/jsonParser";
import {
  allowedCategoryProductSortableFields,
  CATEGORY_PRODUCT_DEFAULT_LIMIT,
  CATEGORY_PRODUCT_DEFAULT_PAGE,
  CATEGORY_PRODUCT_MAX_LIMIT,
} from "./categoryProduct.consts";

export const bulkDeleteCategoryProductsValidationSchema = z
  .object({
    ids: jsonParser(
      z
        .array(z.string().uuid())
        .min(1, "At least one ID is required.")
        .max(100, "Maximum 100 IDs allowed.")
        .refine(
          (ids) => new Set(ids).size === ids.length,
          "Duplicate IDs are not allowed.",
        ),
    ),
  })
  .strict();

export const categoryProductParamsSchema = z
  .object({
    id: z.string().uuid(),
  })
  .strict();

export const createCategoryProductValidationSchema = z
  .object({
    productId: z.string().uuid(),
    categoryId: z.string().uuid(),
  })
  .strict();

export const updateCategoryProductValidationSchema =
  createCategoryProductValidationSchema;

export const createCategoryProductInBulkValidationSchema = z
  .object({
    items: jsonParser(
      z
        .array(
          z
            .object({
              productId: z.string().uuid(),
              categoryId: z.string().uuid(),
            })
            .strict(),
        )
        .min(1, "At least one category product is required.")
        .max(100, "You can create a maximum of 100 category products at once."),
    ),
  })
  .strict();

export const getAllCategoryProductsQueryValidationSchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .positive()
      .default(CATEGORY_PRODUCT_DEFAULT_PAGE),

    limit: z.coerce
      .number()
      .int()
      .positive()
      .max(CATEGORY_PRODUCT_MAX_LIMIT)
      .default(CATEGORY_PRODUCT_DEFAULT_LIMIT),

    sortBy: z.enum(allowedCategoryProductSortableFields).default("id"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    productId: z.string().uuid().optional(),

    categoryId: z.string().uuid().optional(),

    isDeleted: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .default(false),
  })
  .strict();

export type TGetAllCategoryProductsQuery = z.infer<
  typeof getAllCategoryProductsQueryValidationSchema
>;
