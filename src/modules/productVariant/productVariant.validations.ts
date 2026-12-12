import { z } from "zod";
import { ProductVariantStatus } from "../../../generated/prisma/enums";
import {
  allowedProductVariantSortableFields,
  MAX_PRODUCT_VARIANT_IMAGE_COUNT,
  MAX_PRODUCT_VARIANT_PRICE,
} from "./productVariant.consts";
import { jsonParser } from "../../utils/jsonParser";

const moneySchema = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE),
);
const nullableMoneySchema = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .union([
      z.null(),
      z.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE),
    ])
    .optional(),
);
const requiredStockSchema = z.preprocess(
  (value) => (value === "" || value === null ? undefined : value),
  z.coerce.number().int().min(0),
);
const defaultStockSchema = (defaultValue: number) =>
  z.preprocess(
    (value) => (value === "" || value === null ? undefined : value),
    z.coerce.number().int().min(0).default(defaultValue),
  );
const optionalMoneyInput = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .union([
      z.null(),
      z.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE),
    ])
    .optional(),
);
const optionalStockInput = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.coerce.number().int().min(0).optional(),
);

const createVariantSchema = z
  .object({
    sku: z.string().trim().min(2).max(20),
    barcode: z.string().nullable().optional(),
    color: z.string().trim().max(15).nullable().optional(),
    colorCode: z
      .string()
      .trim()
      .max(10)
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .optional(),
    size: z.string().trim().max(5).nullable().optional(),
    unit_cost: nullableMoneySchema,
    price: moneySchema,
    salePrice: nullableMoneySchema,
    stock: requiredStockSchema,
    reservedStock: defaultStockSchema(0),
    lowStockThreshold: defaultStockSchema(10),
    status: z.enum(ProductVariantStatus).default("ACTIVE"),
  })
  .strict()
  .superRefine((variant, ctx) => {
    if (
      variant.salePrice !== undefined &&
      variant.salePrice !== null &&
      variant.salePrice >= variant.price
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["salePrice"],
        message: "Sale price must be lower than the regular price.",
      });
    }

    if (variant.reservedStock > variant.stock) {
      ctx.addIssue({
        code: "custom",
        path: ["reservedStock"],
        message: "Reserved stock cannot exceed total stock.",
      });
    }
  });

export const createProductVariantsValidationSchema = z
  .object({
    productId: z.string().uuid("Invalid product ID."),
    variants: jsonParser(
      z.array(createVariantSchema).min(1).max(MAX_PRODUCT_VARIANT_IMAGE_COUNT),
    ),
  })
  .strict();

export const updateProductVariantValidationSchema = z
  .object({
    sku: z.string().trim().min(2).max(20).optional(),
    barcode: z.string().nullable().optional(),
    color: z.string().trim().max(15).nullable().optional(),
    colorCode: z
      .string()
      .trim()
      .max(10)
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .optional(),
    size: z.string().trim().max(5).nullable().optional(),
    unit_cost: optionalMoneyInput,
    price: z.preprocess((value) => {
      if (value === "" || value === undefined) return undefined;
      return Number(value);
    }, moneySchema.optional()),
    salePrice: optionalMoneyInput,
    stock: optionalStockInput,
    reservedStock: optionalStockInput,
    lowStockThreshold: optionalStockInput,
    status: z.enum(ProductVariantStatus).optional(),
  })
  .strict()
  .superRefine((variant, ctx) => {
    if (
      typeof variant.price === "number" &&
      typeof variant.salePrice === "number" &&
      variant.salePrice >= variant.price
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["salePrice"],
        message: "Sale price must be lower than the regular price.",
      });
    }

    if (
      typeof variant.stock === "number" &&
      typeof variant.reservedStock === "number" &&
      variant.reservedStock > variant.stock
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["reservedStock"],
        message: "Reserved stock cannot exceed total stock.",
      });
    }
  });

export const getProductVariantsQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).max(1_000_000).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    sortBy: z.enum(allowedProductVariantSortableFields).default("createdAt"),
    sortOrder: z.enum(["asc", "desc"]).default("desc"),
    productId: z.string().uuid().optional(),
    sku: z.string().trim().max(20).optional(),
    size: z.string().trim().max(5).optional(),
    color: z.string().trim().max(15).optional(),
    priceFrom: z.coerce
      .number()
      .nonnegative()
      .max(MAX_PRODUCT_VARIANT_PRICE)
      .optional(),
    priceTo: z.coerce
      .number()
      .nonnegative()
      .max(MAX_PRODUCT_VARIANT_PRICE)
      .optional(),
    status: z.enum(ProductVariantStatus).optional(),
    availability: z.enum(["IN_STOCK", "OUT_OF_STOCK"]).optional(),
    searchTerm: z.string().trim().max(100).optional(),
  })
  .strict()
  .refine(
    (query) =>
      query.priceFrom === undefined ||
      query.priceTo === undefined ||
      query.priceFrom <= query.priceTo,
    {
      message: "priceFrom cannot exceed priceTo.",
      path: ["priceTo"],
    },
  );

export const productVariantIdParamsSchema = z
  .object({
    id: z.string().uuid("Invalid product variant ID."),
  })
  .strict();

export type TCreateProductVariantsRequest = z.infer<
  typeof createProductVariantsValidationSchema
>;
export type TUpdateProductVariantRequest = z.infer<
  typeof updateProductVariantValidationSchema
>;
