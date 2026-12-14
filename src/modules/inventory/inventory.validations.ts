import { z } from "zod";
import {
  inventorySortableFields,
  warehouseSortableFields,
} from "./inventory.consts";

const uuid = z.string().uuid();
const dateQuery = z.string().datetime({ offset: true });

const dateRange = (shape: z.ZodRawShape) =>
  z
    .object(shape)
    .strict()
    .refine(
      (query) => {
        const from = query["createdAtFrom"];
        const to = query["createdAtTo"];
        return (
          typeof from !== "string" ||
          typeof to !== "string" ||
          new Date(from).getTime() <= new Date(to).getTime()
        );
      },
      {
        message: "createdAtFrom cannot exceed createdAtTo.",
        path: ["createdAtTo"],
      },
    );

export const inventoryIdParamsSchema = z.object({ id: uuid }).strict();
export const productIdParamsSchema = z.object({ productId: uuid }).strict();
export const variantIdParamsSchema = z.object({ variantId: uuid }).strict();
export const warehouseIdParamsSchema = z.object({ id: uuid }).strict();

export const createInventorySchema = z
  .object({
    variantId: uuid,
    warehouseId: uuid.optional(),
    reOrderLevel: z.coerce.number().int().min(0).max(1_000_000).optional(),
  })
  .strict();

export const updateInventorySchema = z
  .object({
    reOrderLevel: z.coerce.number().int().min(0).max(1_000_000).optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "Provide at least one field to update.",
  });

const inventoryQueryShape = {
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(inventorySortableFields).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  productId: uuid.optional(),
  variantId: uuid.optional(),
  warehouseId: uuid.optional(),
  lowStock: z.preprocess((value) => {
    if (value === "true" || value === true) return true;
    if (value === "false" || value === false) return false;
    return value;
  }, z.boolean().optional()),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
};

export const inventoryQuerySchema = dateRange(inventoryQueryShape);

const warehouseQueryShape = {
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(warehouseSortableFields).default("name"),
  sortOrder: z.enum(["asc", "desc"]).default("asc"),
  searchTerm: z.string().trim().max(100).optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
};

export const warehouseQuerySchema = dateRange(warehouseQueryShape);

export const createWarehouseSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    code: z
      .string()
      .trim()
      .min(2)
      .max(30)
      .regex(/^[A-Za-z0-9_-]+$/),
  })
  .strict();

export const updateWarehouseSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    code: z
      .string()
      .trim()
      .min(2)
      .max(30)
      .regex(/^[A-Za-z0-9_-]+$/)
      .optional(),
  })
  .strict()
  .refine((value) => Object.keys(value).length > 0, {
    message: "Provide at least one field to update.",
  });

export type TCreateInventory = z.infer<typeof createInventorySchema>;
export type TUpdateInventory = z.infer<typeof updateInventorySchema>;
export type TCreateWarehouse = z.infer<typeof createWarehouseSchema>;
export type TUpdateWarehouse = z.infer<typeof updateWarehouseSchema>;
