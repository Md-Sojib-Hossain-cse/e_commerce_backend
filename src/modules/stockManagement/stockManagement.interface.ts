export type TStockOperationQuery = {
  page: number;
  limit: number;
  sortBy: (typeof import("./stockManagement.consts").stockOperationSortableFields)[number];
  sortOrder: "asc" | "desc";
  searchTerm?: string;
  status?: string;
  warehouseId?: string;
  variantId?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
};

export type TStockMovementQuery = {
  page: number;
  limit: number;
  sortBy: "createdAt";
  sortOrder: "asc" | "desc";
  searchTerm?: string;
  movementType?: string;
  productId?: string;
  variantId?: string;
  warehouseId?: string;
  createdAtFrom?: string;
  createdAtTo?: string;
};