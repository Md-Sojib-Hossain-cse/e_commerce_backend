import type { ShippingStatus } from "../../../generated/prisma/enums";

export const SHIPPING_DEFAULT_PAGE = 1;
export const SHIPPING_DEFAULT_LIMIT = 10;
export const SHIPPING_MAX_LIMIT = 100;

export const SHIPPING_STATUS_TRANSITIONS: Record<
  ShippingStatus,
  readonly ShippingStatus[]
> = {
  PENDING: ["CONFIRMED", "FAILED"],
  CONFIRMED: ["PICKED_UP", "FAILED"],
  PICKED_UP: ["IN_TRANSIT", "FAILED"],
  IN_TRANSIT: ["OUT_FOR_DELIVERY", "FAILED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "FAILED"],
  DELIVERED: ["RETURNED"],
  FAILED: [],
  RETURNED: [],
};

