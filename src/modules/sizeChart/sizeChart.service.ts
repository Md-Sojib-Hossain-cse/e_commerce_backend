import httpStatus from "http-status";
import AppError from "../../errors/appError";
import type { TCreateSizeChart } from "./sizeChart.interface";
import { prisma } from "../../lib/prisma";
import { toBoolean } from "../../helper";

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
        id: true,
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

export const SizeChartServices = {
  createSizeChartOnDB,
};
