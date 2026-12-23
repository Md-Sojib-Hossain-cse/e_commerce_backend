import z from "zod";

const uuidSchema = z.string().uuid();

export const createCategoryProductValidationSchema = z
  .object({
    productId: uuidSchema,
    categoryId: uuidSchema,
  })
  .strict();
