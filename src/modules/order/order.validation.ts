import { OrderStatus } from "../../../generated/prisma/enums";
import { z } from "zod";
import {
  ORDER_DEFAULT_LIMIT,
  ORDER_DEFAULT_PAGE,
  ORDER_MAX_LIMIT,
  ORDER_SORTABLE_FIELDS,
} from "./order.consts";
import { jsonParser } from "../../utils/jsonParser";

const uuid = z.string().uuid();
const dateQuery = z.string().datetime({ offset: true });

const dateRange = <T extends z.ZodRawShape>(shape: T) =>
  z
    .object(shape)
    .strict()
    .refine(
      (query) => {
        const values = query as Record<string, unknown>;
        const from = values["createdAtFrom"];
        const to = values["createdAtTo"];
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

export const orderAddressSnapshotSchema = z
  .object({
    name: z.string().trim().min(1).max(50),
    phone: z.string().trim().min(1).max(15),
    addressLine: z.string().trim().min(1).max(100),
    city: z.string().trim().min(1).max(30),
    district: z.string().trim().min(1).max(30),
    postalCode: z.string().trim().max(15),
    country: z.string().trim().min(1).max(30),
    landmark: z.string().trim().max(500),
    deliveryInstructions: z.string().trim().max(200).nullable().optional(),
  })
  .strict();

export const createOrderSchema = z
  .object({
    source: z.enum(["CART", "CHECKOUT"]),
    paymentMethod: z
      .enum(["CASH_ON", "CARD", "MOBILE_BANKING"])
      .default("CASH_ON"),
    addressId: uuid.optional(),
    shippingAddress: jsonParser(orderAddressSnapshotSchema.optional()),
    items: jsonParser(
      z
        .array(
          z
            .object({
              variantId: uuid,
              quantity: z.coerce.number().int().positive().max(1_000_000),
            })
            .strict(),
        )
        .min(1)
        .max(100)
        .refine(
          (items) =>
            new Set(items.map((item) => item.variantId)).size === items.length,
          "A variant can only appear once in a checkout.",
        )
        .optional(),
    ),
    couponCode: z.string().trim().min(1).max(30).optional(),
    customerNote: z.string().trim().max(200).nullable().optional(),
  })
  .strict()
  .superRefine((payload, ctx) => {
    if (
      Number(payload.addressId !== undefined) +
        Number(payload.shippingAddress !== undefined) !==
      1
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Provide either addressId or shippingAddress, but not both.",
        path: ["shippingAddress"],
      });
    }

    if (payload.source === "CART" && payload.items !== undefined) {
      ctx.addIssue({
        code: "custom",
        message: "items must not be provided when source is CART.",
        path: ["items"],
      });
    }
    if (payload.source === "CHECKOUT" && payload.items === undefined) {
      ctx.addIssue({
        code: "custom",
        message: "items are required when source is CHECKOUT.",
        path: ["items"],
      });
    }
  });

export const updateOrderSchema = z
  .object({
    customerName: z.string().trim().min(1).max(50).optional(),
    customerEmail: z.string().trim().email().max(50).optional(),
    customerPhone: z.string().trim().min(1).max(15).optional(),
    customerNote: z.string().trim().max(200).nullable().optional(),
    adminNote: z.string().trim().max(200).nullable().optional(),
  })
  .strict()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "Provide at least one permitted order field to update.",
  });

export const updateOrderStatusSchema = z
  .object({ status: z.enum(OrderStatus) })
  .strict();

export const orderIdParamsSchema = z.object({ id: uuid }).strict();
export const orderByIdParamsSchema = z.object({ orderId: uuid }).strict();
export const orderNumberParamsSchema = z
  .object({ orderNumber: z.string().trim().min(1).max(15) })
  .strict();

export const getOrdersQuerySchema = dateRange({
  page: z.coerce
    .number()
    .int()
    .min(ORDER_DEFAULT_PAGE)
    .max(1_000_000)
    .default(ORDER_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(ORDER_MAX_LIMIT)
    .default(ORDER_DEFAULT_LIMIT),
  sortBy: z.enum(ORDER_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  status: z.enum(OrderStatus).optional(),
  userId: uuid.optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
});

export type TCreateOrderRequest = z.infer<typeof createOrderSchema>;
export type TUpdateOrderRequest = z.infer<typeof updateOrderSchema>;
export type TUpdateOrderStatusRequest = z.infer<typeof updateOrderStatusSchema>;
export type TGetOrdersQuery = z.infer<typeof getOrdersQuerySchema>;
export type TOrderIdParams = z.infer<typeof orderIdParamsSchema>;
export type TOrderByIdParams = z.infer<typeof orderByIdParamsSchema>;
export type TOrderNumberParams = z.infer<typeof orderNumberParamsSchema>;

export const guestOrderSchema = createOrderSchema
  .extend({
    customerName: z.string().trim().min(1).max(50),
    customerEmail: z.string().trim().email().max(50),
    customerPhone: z.string().trim().min(1).max(15),
  })
  .superRefine((payload, ctx) => {
    if (payload.source !== "CHECKOUT") {
      ctx.addIssue({
        code: "custom",
        message: "Guest checkout requires source CHECKOUT.",
        path: ["source"],
      });
    }
    if (!payload.items?.length) {
      ctx.addIssue({
        code: "custom",
        message: "Guest checkout requires at least one item.",
        path: ["items"],
      });
    }
    if (payload.addressId !== undefined) {
      ctx.addIssue({
        code: "custom",
        message: "Guest checkout cannot use a saved address.",
        path: ["addressId"],
      });
    }
    if (payload.shippingAddress === undefined) {
      ctx.addIssue({
        code: "custom",
        message: "shippingAddress is required for guest checkout.",
        path: ["shippingAddress"],
      });
    }
  });

export type TGuestOrderRequest = z.infer<typeof guestOrderSchema>;

export const guestOrderLookupSchema = z
  .object({
    orderNumber: z.string().trim().min(1).max(15),
    customerEmail: z.string().trim().email().max(50),
  })
  .strict();

export type TGuestOrderLookupRequest = z.infer<typeof guestOrderLookupSchema>;
