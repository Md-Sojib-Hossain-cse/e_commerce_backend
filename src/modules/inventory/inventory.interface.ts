export type TInventoryQuery = {
  page: number;
  limit: number;
  sortBy: (typeof import("./inventory.consts").inventorySortableFields)[number];
  sortOrder: "asc" | "desc";
  searchTerm?: string;
  productId?: string;
  variantId?: string;
  warehouseId?: string;
  lowStock?: boolean;
  createdAtFrom?: string;
  createdAtTo?: string;
};

export type TWarehouseQuery = {
  page: number;
  limit: number;
  sortBy: (typeof import("./inventory.consts").warehouseSortableFields)[number];
  sortOrder: "asc" | "desc";
  searchTerm?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
};