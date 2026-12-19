import { z } from "zod";
import { PaymentStatus } from "../../../generated/prisma/enums";
import {
  PAYMENT_DEFAULT_LIMIT,
  PAYMENT_DEFAULT_PAGE,
  PAYMENT_MAX_AMOUNT,
  PAYMENT_MAX_LIMIT,
  PAYMENT_VERIFICATION_STATUSES,
  REFUND_STATUS_UPDATE_VALUES,
} from "./payment.consts";

const uuid = z.string().uuid();

export const paymentIdParamsSchema = z.object({ id: uuid }).strict();
export const paymentOrderIdParamsSchema = z.object({ orderId: uuid }).strict();
export const getPaymentsQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .min(PAYMENT_DEFAULT_PAGE)
    .default(PAYMENT_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(PAYMENT_MAX_LIMIT)
    .default(PAYMENT_DEFAULT_LIMIT),
  status: z.enum(PaymentStatus).optional(),
  method: z.enum(["CASH_ON", "CARD", "MOBILE_BANKING"]).optional(),
  orderId: uuid.optional(),
  searchTerm: z.string().trim().max(100).optional(),
});
export const initiatePaymentSchema = z.object({}).strict();
export const verifyPaymentSchema = z
  .object({
    status: z.enum(PAYMENT_VERIFICATION_STATUSES),
    transactionReference: z.string().trim().min(1).max(200).optional(),
  })
  .strict();
export const refundPaymentSchema = z
  .object({
    amount: z.coerce.number().positive().max(PAYMENT_MAX_AMOUNT).optional(),
    description: z.string().trim().max(255).optional(),
  })
  .strict();

export const updateRefundStatusSchema = z
  .object({
    status: z.enum(REFUND_STATUS_UPDATE_VALUES),
  })
  .strict();
