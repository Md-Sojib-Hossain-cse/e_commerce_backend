import { z } from "zod";
import { jsonParser } from "../../utils/jsonParser";

export const productIdParamsSchema = z
  .object({
    productId: z.string().uuid("Invalid product ID."),
  })
  .strict();

export const getProductImageParamsSchema = productIdParamsSchema.extend({
  imageId: z.string().uuid("Invalid product image ID."),
});

export const deleteProductImageParamsSchema = getProductImageParamsSchema;

const productImageMetadataSchema = z
  .object({
    alt: z.string().trim().max(150).nullable().optional(),
    logo: z.string().nullable().optional(),
    isPrimary: z.boolean().optional(),
    sortOrder: z.number().int().min(0).max(32_767).optional(),
  })
  .strict();

export const createProductImageValidationSchema = z
  .object({
    productId: z.string().uuid("Invalid product ID.").optional(),
    metadata: jsonParser(productImageMetadataSchema.optional()).optional(),
  })
  .strict();

export const getProductImagesQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).max(1_000_000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    sortBy: z.enum(["sortOrder", "createdAt", "updatedAt"]).default("sortOrder"),
    sortOrder: z.enum(["asc", "desc"]).default("asc"),
  })
  .strict();

export const updateProductImageValidationSchema = z
  .object({
    alt: z.string().trim().max(150).nullable().optional(),
    logo: z.string().nullable().optional(),
    isPrimary: z
      .union([z.boolean(), z.enum(["true", "false"])])
      .transform((value) => value === true || value === "true")
      .optional(),
    sortOrder: z.coerce.number().int().min(0).max(32_767).optional(),
  })
  .strict();

export type TCreateProductImagePayload = z.infer<
  typeof createProductImageValidationSchema
>;
export type TUpdateProductImagePayload = z.infer<
  typeof updateProductImageValidationSchema
>;
export type TProductIdParams = z.infer<typeof productIdParamsSchema>;
export type TProductImageParams = z.infer<
  typeof getProductImageParamsSchema
>;