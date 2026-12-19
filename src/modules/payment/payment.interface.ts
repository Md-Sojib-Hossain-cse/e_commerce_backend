import type { z } from "zod";
import type {
  getPaymentsQuerySchema,
  refundPaymentSchema,
  updateRefundStatusSchema,
  verifyPaymentSchema,
} from "./payment.validation";

export type TGetPaymentsQuery = z.infer<typeof getPaymentsQuerySchema>;
export type TVerifyPaymentRequest = z.infer<typeof verifyPaymentSchema>;
export type TRefundPaymentRequest = z.infer<typeof refundPaymentSchema>;
export type TUpdateRefundStatusRequest = z.infer<
  typeof updateRefundStatusSchema
>;

