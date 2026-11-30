import httpStatus from "http-status";
import { validate as isValidUUID } from "uuid";
import AppError from "../../errors/appError";
import type {
  TCreateSizeChart,
  TGetAllSizeChartQuery,
  TUpdateSizeChart,
} from "./sizeChart.interface";
import { prisma } from "../../lib/prisma";
import { toBoolean } from "../../helper";
import {
  allowedSizeChartSearchableFields,
  allowedSizeChartSortableFields,
} from "./sizeChart.consts";
import type { SizeChartsWhereInput } from "../../../generated/prisma/models";

const createSizeChartOnDB = async (
  performerId: string,
  payload: TCreateSizeChart,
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
      "You do not have permission to create a size chart!",
    );
  }

  if (payload.categoryId) {
    const isCategoryExists = await prisma.categories.findUnique({
      where: {
        id: payload.categoryId,
        isDeleted: false,
      },
      select: {
        name: true,
      },
    });

    if (!isCategoryExists) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Please provide a valid category!",
      );
    }
  }

  const createSizeChartSafePayload = {
    name: payload.name,
    ...(payload.description !== undefined && {
      description: payload.description,
    }),
    ...(payload.categoryId !== undefined && {
      categoryId: payload.categoryId,
    }),
    ...(payload.unit !== undefined && {
      unit: payload.unit,
    }),
    ...(payload.isActive !== undefined && {
      isActive: toBoolean(payload.isActive),
    }),
  };

  const result = await prisma.sizeCharts.create({
    data: createSizeChartSafePayload,
  });
  return result;
};

const getAllSizeChartFromDB = async (
  performerId: string,
  query: TGetAllSizeChartQuery,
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

  type SortField = (typeof allowedSizeChartSortableFields)[number];

  const sortBy: SortField =
    typeof query.sortBy === "string" &&
    allowedSizeChartSortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "createdAt";
  const sortOrder = query.sortOrder;

  const andConditions: SizeChartsWhereInput[] = [];
  const orConditions: SizeChartsWhereInput[] = [];

  if (query.isActive !== undefined) {
    if (typeof query.isActive === "string") {
      andConditions.push({
        isActive: query.isActive === "true" ? true : false,
      });
    } else {
      andConditions.push({
        isActive: Boolean(query.isActive) === true ? true : false,
      });
    }
  }

  if (query.unit) {
    andConditions.push({
      unit: query.unit,
    });
  }

  if (query.createdAtFrom || query.createdAtTo) {
    andConditions.push({
      createdAt: {
        ...(query.createdAtFrom && {
          gte: query.createdAtFrom,
        }),
        ...(query.createdAtTo && {
          lte: query.createdAtTo,
        }),
      },
    });
  }

  if (query.searchTerm) {
    allowedSizeChartSearchableFields.forEach((field: string) => {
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

  andConditions.push({ isDeleted: false });

  const result = await prisma.sizeCharts.findMany({
    where: {
      AND: andConditions,
    },
    orderBy: {
      [sortBy]: sortOrder,
    },
    skip: skip,
    take: limit,
  });

  return result;
};

const getSpecificSizeChartFromDB = async (sizeChartId: string) => {
  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide a valid size chart ID!",
    );
  }

  const result = await prisma.sizeCharts.findUnique({
    where: {
      id: sizeChartId,
      isActive: true,
      isDeleted: false,
    },
    select: {
      id: true,
      name: true,
      unit: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      description: true,
      measurements: {
        select: {
          id: true,
          size: true,
          sortOrder: true,
          measurements: true,
        },
      },
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Size chart not found!");
  }
  return result;
};

const updateSizeChartOnDB = async (
  performerId: string,
  sizeChartId: string,
  payload: TUpdateSizeChart,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication Required!");
  }

  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide a valid size chart ID!",
    );
  }

  if (!payload || !Object.keys(payload).length) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide at least one field to update!",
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
      "You do not have permission to update size chart!",
    );
  }

  if (payload.categoryId) {
    const isCategoryExists = await prisma.categories.findFirst({
      where: {
        id: payload.categoryId,
        isDeleted: false,
      },
      select: {
        id: true,
      },
    });

    if (!isCategoryExists) {
      throw new AppError(httpStatus.BAD_REQUEST, "Category not found!");
    }
  }

  const sizeChartUpdateSafePayload = {
    ...(payload.name !== undefined && {
      name: payload.name.trim(),
    }),
    ...(payload.description !== undefined && {
      description: payload.description,
    }),
    ...(payload.categoryId !== undefined && {
      category: {
        connect: {
          id: payload.categoryId,
        },
      },
    }),
    ...(payload.unit !== undefined && {
      unit: payload.unit,
    }),
    ...(payload.isActive !== undefined && {
      isActive: toBoolean(payload.isActive),
    }),
  };

  if (!Object.keys(sizeChartUpdateSafePayload).length) {
    throw new AppError(httpStatus.BAD_REQUEST, "Already updated!");
  }

  const result = await prisma.sizeCharts.update({
    where: {
      id: sizeChartId,
      isDeleted: false,
    },
    data: sizeChartUpdateSafePayload,
    select: {
      id: true,
      name: true,
      unit: true,
      isActive: true,
      description: true,
      category: {
        select: {
          name: true,
          slug: true,
        },
      },
      measurements: {
        select: {
          id: true,
          size: true,
          sortOrder: true,
          measurements: true,
        },
      },
      createdAt: true,
      updatedAt: true,
    },
  });

  return result;
};

const deleteSizeChartFromDB = async (
  performerId: string,
  sizeChartId: string,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication Required!");
  }

  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide a valid size chart ID!",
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
    throw new AppError(httpStatus.NOT_FOUND, "User not found!");
  }

  if (
    performer.status !== "ACTIVE" ||
    (performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN")
  ) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to delete a size chart!",
    );
  }

  const existingSizeChart = await prisma.sizeCharts.findUnique({
    where: {
      id: sizeChartId,
      isDeleted: false,
    },
    select: {
      id: true,
    },
  });

  if (!existingSizeChart) {
    throw new AppError(httpStatus.NOT_FOUND, "Size chart not found!");
  }

  const result = await prisma.sizeCharts.update({
    where: {
      id: sizeChartId,
      isDeleted: false,
    },
    data: {
      isDeleted: true,
    },
  });
  return result;
};

export const SizeChartServices = {
  createSizeChartOnDB,
  getAllSizeChartFromDB,
  getSpecificSizeChartFromDB,
  updateSizeChartOnDB,
  deleteSizeChartFromDB,
};
