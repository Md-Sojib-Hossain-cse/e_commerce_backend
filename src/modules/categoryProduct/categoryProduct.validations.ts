import z from "zod";
import { jsonParser } from "../../utils/jsonParser";

const uuidSchema = z.string().uuid();

export const createCategoryProductValidationSchema = z
  .object({
    productId: uuidSchema,
    categoryId: uuidSchema,
  })
  .strict();

export const createCategoryProductInBulkValidationSchema = z
  .object({
    items: jsonParser(
      z
        .array(
          z
            .object({
              productId: uuidSchema,
              categoryId: uuidSchema,
            })
            .strict(),
        )
        .min(1, "At least one category product is required.")
        .max(100, "You can create a maximum of 100 category products at once."),
    ),
  })
  .strict();
