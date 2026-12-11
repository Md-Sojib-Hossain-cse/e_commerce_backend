export type TCreateSizeChartMeasurement = {
  sizeChartId: string;
  size: string;
  measurements: Record<string, number | string>;
  sortOrder: number;
};

export type TSizeChartMeasurementQuery = {
  searchTerm?: string | undefined;
  page?: number | undefined;
  limit?: number | undefined;
  sortBy?: "size" | "sortOrder" | undefined;
  sortOrder?: "asc" | "desc" | undefined;
  isActive?: boolean | undefined;
};

export type TUpdateSizeChartMeasurement = {
  sizeChartId?: string;
  size?: string;
  measurements?: Record<string, number | string>;
  sortOrder?: number;
  isActive?: boolean;
};

export type TUpdateSizeChartMeasurementStatus = {
  isActive: boolean;
};
