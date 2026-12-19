import { z } from "zod";
import { ShippingStatus } from "../../../generated/prisma/enums";
import {
  SHIPPING_DEFAULT_LIMIT,
  SHIPPING_DEFAULT_PAGE,
  SHIPPING_MAX_LIMIT,
} from "./shipping.consts";

const uuid = z.string().uuid();

export const shippingIdParamsSchema = z.object({ id: uuid }).strict();
export const shippingOrderIdParamsSchema = z.object({ orderId: uuid }).strict();
export const shippingTrackingParamsSchema = z
  .object({ trackingNumber: z.string().trim().min(1).max(500) })
  .strict();

export const getShippingsQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(SHIPPING_DEFAULT_PAGE)
    .default(SHIPPING_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(SHIPPING_MAX_LIMIT)
    .default(SHIPPING_DEFAULT_LIMIT),
  status: z.enum(ShippingStatus).optional(),
  orderId: uuid.optional(),
  trackingNumber: z.string().trim().max(500).optional(),
  courierName: z.string().trim().max(30).optional(),
  searchTerm: z.string().trim().max(100).optional(),
});

export const updateShippingSchema = z
  .object({
    courierName: z.string().trim().max(30).nullable().optional(),
    courierService: z.string().trim().max(30).nullable().optional(),
    trackingNumber: z.string().trim().max(500).nullable().optional(),
    consignmentId: z.string().trim().max(500).nullable().optional(),
    trackingUrl: z.string().trim().url().max(500).nullable().optional(),
    estimatedDelivery: z
      .string()
      .datetime({ offset: true })
      .nullable()
      .optional(),
  })
  .strict()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "Provide at least one shipping field.",
  });

export const updateShippingStatusSchema = z
  .object({
    status: z.enum(ShippingStatus),
    deliveryNote: z.string().trim().max(200).nullable().optional(),
  })
  .strict();
