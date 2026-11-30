import type { MeasurementUnit } from "../../../generated/prisma/enums";

export type TCreateSizeChart = {
  name: string;
  description?: string;
  categoryId?: string;
  unit?: MeasurementUnit;
  isActive?: boolean;
};
