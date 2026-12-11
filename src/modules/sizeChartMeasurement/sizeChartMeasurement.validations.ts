import { z } from "zod";
import { jsonParser } from "../../utils/jsonParser";

export const createSizeChartMeasurementSchema = z.object({
  sizeChartId: z
    .string("size chart id is required")
    .uuid("Invalid size chart ID"),

  size: z
    .string()
    .min(1, "Size is required")
    .max(20, "Size cannot exceed 20 characters"),

  measurements: jsonParser(
    z
      .record(z.string(), z.union([z.string(), z.number()]))
      .refine(
        (data) => Object.keys(data).length > 0,
        "At least one measurement is required",
      ),
  ),

  sortOrder: z.preprocess((value) => {
    if (typeof value === "string" && value.trim() !== "") {
      return Number(value);
    }

    return value;
  }, z.number().int("Sort order must be an integer").min(-32768).max(32767)),
});

export const updateSizeChartMeasurementSchema = z
  .object({
    size: z
      .string()
      .min(1, "Size cannot be empty")
      .max(20, "Size cannot exceed 20 characters")
      .optional(),

    measurements: jsonParser(
      z
        .record(z.string(), z.union([z.string(), z.number()]))
        .refine(
          (data) => Object.keys(data).length > 0,
          "At least one measurement is required",
        )
        .optional(),
    ).optional(),

    sortOrder: z
      .preprocess((value) => {
        if (typeof value === "string" && value.trim() !== "") {
          return Number(value);
        }

        return value;
      }, z.number().int("Sort order must be an integer").min(-32768).max(32767))
      .optional(),
    isActive: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "Please provide at least one field to update",
  );

export const getAllSizeChartMeasurementRowQueryValidationSchema = z.object({
  searchTerm: z.string().optional(),

  page: z.coerce.number().int().positive().optional(),

  limit: z.coerce.number().int().positive().optional(),

  sortBy: z.enum(["size", "sortOrder"]).optional(),

  sortOrder: z.enum(["asc", "desc"]).optional(),

  isActive: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),

  // createdAtFrom: z.coerce.date().optional(),

  // createdAtTo: z.coerce.date().optional(),
});

export const changeSizeChartMeasurementRowStatusValidationSchema = z
  .object({
    isActive: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "Please provide at least one field to update",
  );
