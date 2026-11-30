import { z } from "zod";

export const createSizeChartValidationSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(1, "Size chart name is required")
      .max(150, "Name cannot exceed 150 characters"),

    description: z.string().optional(),

    categoryId: z.string().uuid("Invalid category ID").nullable().optional(),

    unit: z.enum(["CM", "INCH"]).default("CM"),

    isActive: z.boolean().default(true),
  }),
});

export const updateSizeChartValidationSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .min(1, "Name cannot be empty")
        .max(150, "Name cannot exceed 150 characters")
        .optional(),

      description: z.string().nullable().optional(),

      categoryId: z.string().uuid("Invalid category ID").nullable().optional(),

      unit: z.enum(["CM", "INCH"]).optional(),

      isActive: z.boolean().optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "Please provide at least one field to update",
    ),
});
