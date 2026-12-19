export const ORDER_ITEM_DEFAULT_PAGE = 1;
export const ORDER_ITEM_DEFAULT_LIMIT = 10;
export const ORDER_ITEM_MAX_LIMIT = 100;

export const ORDER_ITEM_SORTABLE_FIELDS = [
  "createdAt",
  "updatedAt",
  "productName",
  "quantity",
  "unitPrice",
  "totalPrice",
] as const;