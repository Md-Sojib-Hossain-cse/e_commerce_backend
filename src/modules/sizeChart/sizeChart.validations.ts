import { z } from "zod";
import { MeasurementUnit } from "../../../generated/prisma/enums";

export const createSizeChartValidationSchema = z.object({
  name: z
    .string()
    .min(1, "Size chart name is required")
    .max(150, "Name cannot exceed 150 characters"),

  description: z.string().optional(),

  categoryId: z.string().uuid("Invalid category ID").nullable().optional(),

  unit: z.enum(["CM", "INCH"]).default("CM"),

  isActive: z.enum(["true", "false"]).default("true"),
});

export const updateSizeChartValidationSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name cannot be empty")
      .max(150, "Name cannot exceed 150 characters")
      .optional(),

    description: z.string().nullable().optional(),

    categoryId: z.string().uuid("Invalid category ID").nullable().optional(),

    unit: z.enum(["CM", "INCH"]).optional(),

    isActive: z.enum(["true", "false"]).optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    "Please provide at least one field to update",
  );

export const getAllSizeChartQueryValidationSchema = z.object({
  searchTerm: z.string().optional(),

  page: z.coerce.number().int().positive().optional(),

  limit: z.coerce.number().int().positive().optional(),

  sortBy: z
    .enum(["name", "description", "unit", "isActive", "createdAt", "updatedAt"])
    .optional(),

  sortOrder: z.enum(["asc", "desc"]).optional(),

  isActive: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),

  unit: z.nativeEnum(MeasurementUnit).optional(),

  createdAtFrom: z.coerce.date().optional(),

  createdAtTo: z.coerce.date().optional(),
});
