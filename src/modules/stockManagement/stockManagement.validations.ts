import { z } from "zod";
import {
  STOCK_MOVEMENT_TYPES,
  STOCK_OUT_REASONS,
  stockOperationSortableFields,
} from "./stockManagement.consts";
import { jsonParser } from "../../utils/jsonParser";

const uuid = z.string().uuid();
const dateQuery = z.string().datetime({ offset: true });
const quantity = z.coerce.number().int().positive().max(1_000_000);
const noteSchema = z.string().trim().max(500).optional();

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

const itemsSchema = jsonParser(
  z
    .array(
      z
        .object({
          variantId: uuid,
          quantity,
        })
        .strict(),
    )
    .min(1)
    .max(100)
    .refine(
      (items) =>
        new Set(items.map((item) => item.variantId)).size === items.length,
      "A variant can only appear once in an operation.",
    ),
);

const stockInItemsSchema = z
  .array(
    z
      .object({
        variantId: uuid,
        quantity,
        unitCost: z.coerce.number().nonnegative().max(99_999_999.99).optional(),
      })
      .strict(),
  )
  .min(1)
  .max(100)
  .refine(
    (items) =>
      new Set(items.map((item) => item.variantId)).size === items.length,
    "A variant can only appear once in an operation.",
  );

export const operationIdParamsSchema = z.object({ id: uuid }).strict();
export const productMovementParamsSchema = z
  .object({ productId: uuid })
  .strict();
export const createStockInSchema = z
  .object({
    warehouseId: uuid.optional(),
    supplier: z.string().trim().max(150).optional(),
    reference: z.string().trim().max(100).optional(),
    idempotencyKey: z.string().trim().min(1).max(100).optional(),
    note: noteSchema,
    items: jsonParser(stockInItemsSchema),
  })
  .strict();
export const createStockOutSchema = z
  .object({
    warehouseId: uuid.optional(),
    reason: z.enum(STOCK_OUT_REASONS),
    reference: z.string().trim().max(100).optional(),
    orderId: uuid.optional(),
    idempotencyKey: z.string().trim().min(1).max(100).optional(),
    note: noteSchema,
    items: jsonParser(itemsSchema),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.reason === "ORDER_FULFILLMENT" && !data.orderId) {
      ctx.addIssue({
        code: "custom",
        path: ["orderId"],
        message: "orderId is required for order fulfillment.",
      });
    }
  });
export const createAdjustmentSchema = z
  .object({
    warehouseId: uuid.optional(),
    reason: z.string().trim().min(1).max(255),
    idempotencyKey: z.string().trim().min(1).max(100).optional(),
    note: noteSchema,
    items: jsonParser(
      z
        .array(
          z
            .object({
              variantId: uuid,
              adjustmentType: z.enum(["INCREASE", "DECREASE", "CORRECTION"]),
              quantity: z.coerce.number().int().min(0).max(1_000_000),
            })
            .strict(),
        )
        .min(1)
        .max(100)
        .refine(
          (items) =>
            new Set(items.map((item) => item.variantId)).size === items.length,
          "A variant can only appear once in an operation.",
        ),
    ),
  })
  .strict()
  .superRefine((data, ctx) => {
    data.items.forEach((item, index) => {
      if (item.adjustmentType !== "CORRECTION" && item.quantity === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["items", index, "quantity"],
          message: "Increase and decrease quantities must be positive.",
        });
      }
    });
  });
export const createTransferSchema = z
  .object({
    sourceWarehouseId: uuid,
    destinationWarehouseId: uuid,
    reason: z.string().trim().min(1).max(255),
    reference: z.string().trim().max(100).optional(),
    idempotencyKey: z.string().trim().min(1).max(100).optional(),
    note: noteSchema,
    items: itemsSchema,
  })
  .strict()
  .refine((data) => data.sourceWarehouseId !== data.destinationWarehouseId, {
    message: "Source and destination warehouses must differ.",
    path: ["destinationWarehouseId"],
  });
export const createReservationSchema = z
  .object({
    warehouseId: uuid.optional(),
    orderId: uuid.optional(),
    idempotencyKey: z.string().trim().min(1).max(100).optional(),
    note: noteSchema,
    items: jsonParser(itemsSchema),
  })
  .strict()
  .refine(
    (data) => data.orderId !== undefined || data.idempotencyKey !== undefined,
    "Provide orderId or idempotencyKey for safe retry handling.",
  );
export const updateOperationSchema = z
  .object({
    supplier: z.string().trim().max(150).nullable().optional(),
    reference: z.string().trim().max(100).nullable().optional(),
    reason: z.string().trim().min(1).max(255).nullable().optional(),
    note: z.string().trim().max(500).nullable().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update.",
  });
export const updateStockOutSchema = z
  .object({
    supplier: z.string().trim().max(150).nullable().optional(),
    reference: z.string().trim().max(100).nullable().optional(),
    reason: z.enum(STOCK_OUT_REASONS).optional(),
    note: z.string().trim().max(500).nullable().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Provide at least one field to update.",
  });
export const transferStatusSchema = z
  .object({
    status: z.enum(["APPROVED", "IN_TRANSIT", "COMPLETED", "CANCELLED"]),
  })
  .strict();
export const stockOperationQuerySchema = dateRange({
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(stockOperationSortableFields).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  status: z
    .enum([
      "PENDING",
      "APPROVED",
      "IN_TRANSIT",
      "COMPLETED",
      "CANCELLED",
      "RESERVED",
      "RELEASED",
    ])
    .optional(),
  warehouseId: uuid.optional(),
  variantId: uuid.optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
});
export const stockMovementQuerySchema = dateRange({
  page: z.coerce.number().int().min(1).max(1_000_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  sortBy: z.enum(["createdAt"] as const).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  movementType: z.enum(STOCK_MOVEMENT_TYPES).optional(),
  productId: uuid.optional(),
  variantId: uuid.optional(),
  warehouseId: uuid.optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
});

export type TCreateStockIn = z.infer<typeof createStockInSchema>;
export type TCreateStockOut = z.infer<typeof createStockOutSchema>;
export type TCreateAdjustment = z.infer<typeof createAdjustmentSchema>;
export type TCreateTransfer = z.infer<typeof createTransferSchema>;
export type TCreateReservation = z.infer<typeof createReservationSchema>;
export type TUpdateOperation = z.infer<typeof updateOperationSchema>;
export type TUpdateStockOut = z.infer<typeof updateStockOutSchema>;
export type TTransferStatus = z.infer<typeof transferStatusSchema>;
