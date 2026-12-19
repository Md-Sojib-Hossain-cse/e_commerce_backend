export const STOCK_TRANSACTION_MAX_WAIT_MS = 10_000;
export const STOCK_TRANSACTION_TIMEOUT_MS = 15_000;

export const STOCK_OUT_REASONS = [
  "ORDER_FULFILLMENT",
  "DAMAGED",
  "LOST",
  "EXPIRED",
  "INTERNAL_USE",
  "OTHER",
] as const;

export const STOCK_MOVEMENT_TYPES = [
  "PURCHASE",
  "SALE",
  "RETURN",
  "RESTOCK",
  "ADJUSTMENT",
  "RESERVED",
  "RELEASED",
  "STOCK_IN",
  "STOCK_OUT",
  "TRANSFER_IN",
  "TRANSFER_OUT",
  "RESERVATION",
  "RESERVATION_RELEASE",
  "ORDER_DEDUCTION",
] as const;

export const stockOperationSortableFields = [
  "createdAt",
  "updatedAt",
  "status",
  "type",
] as const;