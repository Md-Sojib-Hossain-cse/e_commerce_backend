import type { OrderStatus } from "../../../generated/prisma/enums";

export const ORDER_DEFAULT_PAGE = 1;
export const ORDER_DEFAULT_LIMIT = 10;
export const ORDER_MAX_LIMIT = 100;
export const ORDER_MAX_TOTAL = 99_999_999.99;
export const ORDER_TRANSACTION_MAX_WAIT_MS = 10_000;
export const ORDER_TRANSACTION_TIMEOUT_MS = 15_000;

export const ORDER_SORTABLE_FIELDS = [
  "createdAt",
  "updatedAt",
  "orderNumber",
  "status",
  "totalAmount",
] as const;

export const ORDER_STATUS_TRANSITIONS: Record<
  OrderStatus,
  readonly OrderStatus[]
> = {
  PENDING: ["CONFIRMED", "CANCELLED", "FAILED"],
  CONFIRMED: ["PROCESSING", "CANCELLED", "FAILED"],
  PROCESSING: ["READY_TO_SHIP"],
  READY_TO_SHIP: ["SHIPPED"],
  SHIPPED: ["OUT_FOR_DELIVERY"],
  OUT_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: ["RETURNED"],
  RETURNED: [],
  CANCELLED: [],
  FAILED: [],
};

export const ORDER_STOCK_RELEASE_STATUSES = [
  "CANCELLED",
  "FAILED",
] as const satisfies readonly OrderStatus[];