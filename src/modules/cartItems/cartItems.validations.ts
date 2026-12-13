import { z } from "zod";

const quantitySchema = z.coerce
  .number()
  .int("Quantity must be a whole number.")
  .min(1, "Quantity must be at least 1.")
  .max(2_147_483_647, "Quantity is too large.");

export const addCartItemValidationSchema = z
  .object({
    variantId: z.string().uuid("Invalid product variant ID."),
    quantity: quantitySchema,
  })
  .strict();

export const updateCartItemValidationSchema = z
  .object({
    quantity: quantitySchema,
  })
  .strict();

export const cartItemIdParamsSchema = z
  .object({
    id: z.string().uuid("Invalid cart item ID."),
  })
  .strict();

export const getCartItemsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).max(1_000_000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    variantId: z.string().uuid("Invalid product variant ID.").optional(),
  })
  .strict();

export type TAddCartItemRequest = z.infer<typeof addCartItemValidationSchema>;
export type TUpdateCartItemRequest = z.infer<
  typeof updateCartItemValidationSchema
>;
