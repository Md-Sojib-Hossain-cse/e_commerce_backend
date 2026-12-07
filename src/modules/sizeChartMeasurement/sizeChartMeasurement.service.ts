import type { SizeChartMeasurementsWhereInput } from "../../../generated/prisma/models";
import AppError from "../../errors/appError";
import { toBoolean } from "../../helper";
import { prisma } from "../../lib/prisma";
import {
  allowedMeasurementSearchableFields,
  allowedMeasurementSortableFields,
} from "./sizeChartMeasurement.consts";
import type {
  TCreateSizeChartMeasurement,
  TSizeChartMeasurementQuery,
} from "./sizeChartMeasurement.interface";
import httpStatus from "http-status";
import { validate as isValidUUID } from "uuid";

const createMeasurementRowOnDB = async (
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

const getAllMeasurementRowsFromDB = async (
  performerId: string,
  query: TSizeChartMeasurementQuery,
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
      "You do not have permission to see all size chart!",
    );
  }

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  type SortField = (typeof allowedMeasurementSortableFields)[number];

  const sortBy: SortField =
    typeof query.sortBy === "string" &&
    allowedMeasurementSortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "createdAt";
  const sortOrder = query.sortOrder;

  const andConditions: SizeChartMeasurementsWhereInput[] = [];
  const orConditions: SizeChartMeasurementsWhereInput[] = [];

  if (query.isActive !== undefined) {
    if (typeof query.isActive === "string") {
      andConditions.push({
        isActive: query.isActive === "true" ? true : false,
      });
    } else {
      andConditions.push({
        isActive: toBoolean(query.isActive) === true ? true : false,
      });
    }
  }

  if (query.searchTerm) {
    allowedMeasurementSearchableFields.forEach((field: string) => {
      orConditions.push({
        [field]: {
          contains: (query.searchTerm as string).trim(),
          mode: "insensitive",
        },
      });
    });

    andConditions.push({
      OR: orConditions,
    });
  }

  const [result, total] = await Promise.all([
    prisma.sizeChartMeasurements.findMany({
      where: {
        AND: andConditions,
      },
      orderBy: {
        [sortBy]: sortOrder,
      },
      skip: skip,
      take: limit,
    }),
    prisma.sizeChartMeasurements.count({
      where: {
        AND: andConditions,
      },
    }),
  ]);

  return {
    result,
    meta: {
      total,
      page,
      limit,
    },
  };
};

const getSpecificMeasurementRowFromDB = async (
  performerId: string,
  measurementRowId: string,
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
      "You do not have permission to see all size chart!",
    );
  }

  const result = await prisma.sizeChartMeasurements.findUnique({
    where: {
      id: measurementRowId,
    },
    select: {
      id: true,
      size: true,
      isActive: true,
      measurements: true,
      sortOrder: true,
    },
  });

  return result;
};

export const SizeMeasurementServices = {
  createMeasurementRowOnDB,
  getAllMeasurementRowsFromDB,
  getSpecificMeasurementRowFromDB,
};
