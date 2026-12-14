export const DEFAULT_WAREHOUSE_CODE = "DEFAULT";
export const DEFAULT_WAREHOUSE_NAME = "Main Warehouse";

export const inventorySortableFields = [
  "createdAt",
  "updatedAt",
  "quantityOnHand",
  "quantityReserved",
  "reOrderLevel",
] as const;

export const warehouseSortableFields = ["name", "code", "createdAt"] as const;