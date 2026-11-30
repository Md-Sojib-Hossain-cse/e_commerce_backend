import { z } from "zod";

export const createSizeChartMeasurementSchema = z.object({
  body: z.object({
    sizeChartId: z
      .string("size chart id is required")
      .uuid("Invalid size chart ID"),

    size: z
      .string()
      .min(1, "Size is required")
      .max(20, "Size cannot exceed 20 characters"),

    measurements: z
      .record(z.string(), z.union([z.string(), z.number()]))
      .refine(
        (data) => Object.keys(data).length > 0,
        "At least one measurement is required",
      ),

    sortOrder: z
      .number()
      .int("Sort order must be an integer")
      .min(-32768)
      .max(32767),
  }),
});

export const updateSizeChartMeasurementSchema = z.object({
  body: z
    .object({
      size: z
        .string()
        .min(1, "Size cannot be empty")
        .max(20, "Size cannot exceed 20 characters")
        .optional(),

      measurements: z
        .record(z.string(), z.union([z.string(), z.number()]))
        .refine(
          (data) => Object.keys(data).length > 0,
          "At least one measurement is required",
        )
        .optional(),

      sortOrder: z
        .number()
        .int("Sort order must be an integer")
        .min(-32768)
        .max(32767)
        .optional(),
    })
    .refine(
      (data) => Object.keys(data).length > 0,
      "Please provide at least one field to update",
    ),
});
