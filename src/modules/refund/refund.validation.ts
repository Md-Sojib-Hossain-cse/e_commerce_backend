import { z } from "zod";
import { RefundStatus } from "../../../generated/prisma/enums";
import {
  REFUND_DEFAULT_LIMIT,
  REFUND_DEFAULT_PAGE,
  REFUND_MAX_AMOUNT,
  REFUND_MAX_LIMIT,
} from "./refund.consts";

const uuid = z.string().uuid();

export const refundIdParamsSchema = z.object({ id: uuid }).strict();
export const refundOrderIdParamsSchema = z.object({ orderId: uuid }).strict();
export const refundUserIdParamsSchema = z.object({ userId: uuid }).strict();

export const createRefundSchema = z
  .object({
    amount: z.coerce.number().positive().max(REFUND_MAX_AMOUNT).optional(),
    description: z.string().trim().max(255).optional(),
  })
  .strict();

export const updateRefundSchema = z
  .object({
    description: z.string().trim().max(255).nullable(),
  })
  .strict();

export const getRefundsQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(REFUND_DEFAULT_PAGE)
      .default(REFUND_DEFAULT_PAGE),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(REFUND_MAX_LIMIT)
      .default(REFUND_DEFAULT_LIMIT),
    status: z.enum(RefundStatus).optional(),
    orderId: uuid.optional(),
    userId: uuid.optional(),
    searchTerm: z.string().trim().min(1).max(100).optional(),
    createdAtFrom: z.string().datetime({ offset: true }).optional(),
    createdAtTo: z.string().datetime({ offset: true }).optional(),
  })
  .strict()
  .refine(
    (query) =>
      !query.createdAtFrom ||
      !query.createdAtTo ||
      new Date(query.createdAtFrom) <= new Date(query.createdAtTo),
    {
      message: "Start date must not be later than end date.",
      path: ["createdAtTo"],
    },
  );

export const refundStatsQuerySchema = z
  .object({
    createdAtFrom: z.string().datetime({ offset: true }).optional(),
    createdAtTo: z.string().datetime({ offset: true }).optional(),
  })
  .strict()
  .refine(
    (query) =>
      !query.createdAtFrom ||
      !query.createdAtTo ||
      new Date(query.createdAtFrom) <= new Date(query.createdAtTo),
    {
      message: "Start date must not be later than end date.",
      path: ["createdAtTo"],
    },
  );

export type TGetRefundsQuery = z.infer<typeof getRefundsQuerySchema>;
export type TRefundStatsQuery = z.infer<typeof refundStatsQuerySchema>;
export type TCreateRefundRequest = z.infer<typeof createRefundSchema>;
export type TUpdateRefundRequest = z.infer<typeof updateRefundSchema>;
