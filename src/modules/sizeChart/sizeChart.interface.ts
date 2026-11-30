import type { MeasurementUnit } from "../../../generated/prisma/enums";

export type TCreateSizeChart = {
  name: string;
  description?: string;
  categoryId?: string;
  unit?: MeasurementUnit;
  isActive?: boolean;
};

export type TUpdateSizeChart = {
  name?: string;
  description?: string;
  categoryId?: string;
  unit?: MeasurementUnit;
  isActive?: boolean;
};

export type TGetAllSizeChartQuery = {
  searchTerm?: string;
  page?: number;
  limit?: number;
  sortBy?:
    | "name"
    | "description"
    | "unit"
    | "isActive"
    | "createdAt"
    | "updatedAt";
  sortOrder?: "asc" | "desc";
  isActive?: boolean;
  unit?: MeasurementUnit;
  createdAtFrom?: Date;
  createdAtTo?: Date;
};
