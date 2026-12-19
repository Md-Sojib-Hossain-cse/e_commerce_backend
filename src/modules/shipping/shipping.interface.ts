import type { z } from "zod";
import type { ShippingStatus } from "../../../generated/prisma/enums";
import type {
  getShippingsQuerySchema,
  updateShippingSchema,
  updateShippingStatusSchema,
} from "./shipping.validation";

export type TGetShippingsQuery = z.infer<typeof getShippingsQuerySchema>;
export type TUpdateShippingRequest = z.infer<typeof updateShippingSchema>;
export type TUpdateShippingStatusRequest = z.infer<
  typeof updateShippingStatusSchema
>;
export type TShippingStatus = ShippingStatus;

