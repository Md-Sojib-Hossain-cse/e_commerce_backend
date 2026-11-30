export type TCreateSizeChartMeasurement = {
  sizeChartId: string;
  size: string;
  measurements: Record<string, number | string>;
  sortOrder: number;
};
