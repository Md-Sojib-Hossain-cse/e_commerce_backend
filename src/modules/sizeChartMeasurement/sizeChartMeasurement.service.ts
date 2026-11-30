import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type { TCreateSizeChartMeasurement } from "./sizeChartMeasurement.interface";
import httpStatus from "http-status";

const createMeasurementRow = async (
  performerId: string,
  payload: TCreateSizeChartMeasurement,
) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You do not have permission to create a Size chart measurement row!",
    );
  }

  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
    },
    select: {
      status: true,
      role: true,
    },
  });

  if (!performer) {
    throw new AppError(httpStatus.NOT_FOUND, "User not Found!");
  }

  if (
    performer.status !== "ACTIVE" ||
    (performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN")
  ) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to create a Size chart measurement.",
    );
  }

  const createSizeChartSafePayload = {
    sizeChartId: payload.sizeChartId,
    size: payload.size,
    measurements: payload.measurements,
    sortOrder: payload.sortOrder ?? 0,
  };

  const result = await prisma.sizeChartMeasurements.create({
    data: createSizeChartSafePayload,
  });
  return result;
};

export const SizeMeasurementServices = {
  createMeasurementRow,
};
