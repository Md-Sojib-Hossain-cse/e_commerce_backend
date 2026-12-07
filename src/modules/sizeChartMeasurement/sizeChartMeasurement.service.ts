import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type { TCreateSizeChartMeasurement } from "./sizeChartMeasurement.interface";
import httpStatus from "http-status";
import { validate as isValidUUID } from "uuid";

const createMeasurementRow = async (
  performerId: string,
  payload: TCreateSizeChartMeasurement,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication Required!");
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

  if (payload.sizeChartId && !isValidUUID(payload.sizeChartId)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide a valid size chart ID!",
    );
  }

  if (payload.sizeChartId) {
    const isSizeChartExists = await prisma.sizeCharts.findUnique({
      where: {
        id: payload.sizeChartId,
        isDeleted: false,
      },
    });

    if (!isSizeChartExists) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Please provide a valid size chart!",
      );
    }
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
