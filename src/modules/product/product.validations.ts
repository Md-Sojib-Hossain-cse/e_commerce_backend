import { z } from "zod";
import {
  ProductStatus,
  ProductVariantStatus,
} from "../../../generated/prisma/enums";
import { jsonParser } from "../../utils/jsonParser";

// Product information
const productValidationSchema = z
  .object({
    brandId: z.string().uuid("Invalid brand ID.").optional(),

    sizeChartId: z.string().uuid("Invalid size chart ID.").optional(),

    name: z
      .string()
      .trim()
      .min(2, "Product name must be at least 2 characters.")
      .max(100, "Product name cannot exceed 100 characters."),

    slug: z.string().trim().max(120).optional(),

    shortDescription: z
      .string()
      .trim()
      .min(10, "Short Description must be at least 10 characters.")
      .max(200, "Short Description cannot exceed 255 characters."),
    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters.")
      .max(255, "Description cannot exceed 255 characters."),

    price: z.coerce.number().positive(),

    salePrice: z.coerce.number().positive().optional(),

    status: z.enum(ProductStatus).optional(),

    isFeatured: z.coerce.boolean().optional(),

    isNewArrival: z.coerce.boolean().optional(),

    isBestSeller: z.coerce.boolean().optional(),

    metaTittle: z.string().max(150).optional(),

    metaDescription: z.string().max(255).optional(),

    publishedAt: z.coerce.date().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.salePrice !== undefined && data.price !== undefined) {
      if (data.salePrice >= data.price) {
        ctx.addIssue({
          code: "custom",
          path: ["salePrice"],
          message: "Sale price must be less than regular price.",
        });
      }
    }
  });

// Product gallery
const productGalleryValidationSchema = z.object({
  alt: z.string().trim().max(150).optional(),

  logo: z.string().optional(),

  isPrimary: z.coerce.boolean().optional(),

  sortOrder: z.coerce.number().int().min(0, "Sort order cannot be negative."),
});

// Product variants
const productVariantValidationSchema = z
  .object({
    sku: z.string().trim().min(2).max(50),

    barcode: z.string().trim().max(50).optional(),

    color: z.string().trim().max(30).optional(),

    colorCode: z
      .string()
      .trim()
      .regex(/^#[0-9A-Fa-f]{6}$/, "Invalid HEX color code.")
      .optional(),

    size: z.string().trim().max(20).optional(),

    price: z.coerce.number().positive(),

    salePrice: z.coerce.number().positive().optional(),

    stock: z.coerce.number().int().min(0),

    reservedStock: z.coerce.number().int().min(0).default(0),

    lowStockThreshold: z.coerce.number().int().min(0).default(10),

    status: z.enum(ProductVariantStatus).default(ProductVariantStatus.ACTIVE),

    alt: z.string().trim().max(150).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.salePrice !== undefined && data.salePrice >= data.price) {
      ctx.addIssue({
        code: "custom",
        path: ["salePrice"],
        message: "Sale price must be less than regular price.",
      });
    }

    if (data.reservedStock > data.stock) {
      ctx.addIssue({
        code: "custom",
        path: ["reservedStock"],
        message: "Reserved stock cannot exceed total stock.",
      });
    }
  });

// Complete product creation
export const createProductValidationSchema = jsonParser(
  z.object({
    product: jsonParser(productValidationSchema),

    gallery: jsonParser(
      z
        .array(productGalleryValidationSchema)
        .max(5, "Maximum 5 gallery images are allowed.")
        .optional(),
    ),

    variants: jsonParser(
      z
        .array(productVariantValidationSchema)
        .max(5, "Maximum 5 variants are allowed.")
        .optional(),
    ),

    categories: jsonParser(
      z.array(z.string().uuid("Invalid category ID.")).optional(),
    ),
  }),
);

export type TCreateProductPayload = z.infer<
  typeof createProductValidationSchema
>;

export const getAllProductQuerySchema = z
  .object({
    searchTerm: z.string().trim().optional(),

    page: z.coerce.number().int().positive().optional().default(1),

    limit: z.coerce.number().int().positive().max(100).optional().default(10),

    sortBy: z
      .enum([
        "name",
        "price",
        "salePrice",
        "status",
        "isFeatured",
        "isNewArrival",
        "isBestSeller",
        "publishedAt",
        "createdAt",
        "updatedAt",
      ])
      .optional()
      .default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).optional().default("desc"),

    priceFrom: z.coerce.number().nonnegative().optional(),

    priceTo: z.coerce.number().nonnegative().optional(),

    status: z.nativeEnum(ProductStatus).optional(),

    isFeatured: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    isNewArrival: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    isBestSeller: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    publishedAtFrom: z.coerce.date().optional(),

    publishedAtTo: z.coerce.date().optional(),

    createdAtFrom: z.coerce.date().optional(),

    createdAtTo: z.coerce.date().optional(),
  })
  .refine(
    (data) =>
      data.priceFrom === undefined ||
      data.priceTo === undefined ||
      data.priceFrom <= data.priceTo,
    {
      message: "priceFrom cannot be greater than priceTo",
      path: ["priceTo"],
    },
  )
  .refine(
    (data) =>
      !data.publishedAtFrom ||
      !data.publishedAtTo ||
      data.publishedAtFrom <= data.publishedAtTo,
    {
      message: "publishedAtFrom cannot be greater than publishedAtTo",
      path: ["publishedAtTo"],
    },
  )
  .refine(
    (data) =>
      !data.createdAtFrom ||
      !data.createdAtTo ||
      data.createdAtFrom <= data.createdAtTo,
    {
      message: "createdAtFrom cannot be greater than createdAtTo",
      path: ["createdAtTo"],
    },
  );

export type TGetAllProductQuery = z.infer<typeof getAllProductQuerySchema>;
