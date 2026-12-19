import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type { TGetOrderAddressesQuery } from "./orderAddress.interface";

const orderAddressInclude = {
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      createdAt: true,
    },
  },
} satisfies Prisma.OrderAddressesInclude;

const requireUserId = (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};

const getWhere = (
  query: TGetOrderAddressesQuery,
): Prisma.OrderAddressesWhereInput => ({
  ...(query.orderId && { orderId: query.orderId }),
  ...(query.city && {
    city: { contains: query.city, mode: "insensitive" },
  }),
  ...(query.district && {
    district: { contains: query.district, mode: "insensitive" },
  }),
  ...(query.country && {
    country: { contains: query.country, mode: "insensitive" },
  }),
  ...(query.createdAtFrom || query.createdAtTo
    ? {
        createdAt: {
          ...(query.createdAtFrom && { gte: new Date(query.createdAtFrom) }),
          ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
        },
      }
    : {}),
  ...(query.searchTerm && {
    OR: [
      { name: { contains: query.searchTerm, mode: "insensitive" } },
      { phone: { contains: query.searchTerm, mode: "insensitive" } },
      { addressLine: { contains: query.searchTerm, mode: "insensitive" } },
      { city: { contains: query.searchTerm, mode: "insensitive" } },
      { district: { contains: query.searchTerm, mode: "insensitive" } },
      {
        order: {
          is: {
            orderNumber: {
              contains: query.searchTerm,
              mode: "insensitive",
            },
          },
        },
      },
    ],
  }),
});

const getAllOrderAddressesFromDB = async (
  query: TGetOrderAddressesQuery,
) => {
  const where = getWhere(query);
  const [result, total] = await Promise.all([
    prisma.orderAddresses.findMany({
      where,
      include: orderAddressInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.orderAddresses.count({ where }),
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit),
    },
  };
};

const getMyOrderAddressFromDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  const address = await prisma.orderAddresses.findFirst({
    where: {
      orderId,
      order: { is: { userId: requireUserId(userId) } },
    },
    include: orderAddressInclude,
  });
  if (!address) {
    throw new AppError(httpStatus.NOT_FOUND, "Order address not found.");
  }
  return address;
};

const getOrderAddressByIdFromDB = async (id: string) => {
  const address = await prisma.orderAddresses.findUnique({
    where: { id },
    include: orderAddressInclude,
  });
  if (!address) {
    throw new AppError(httpStatus.NOT_FOUND, "Order address not found.");
  }
  return address;
};

const getOrderAddressByOrderIdFromDB = async (orderId: string) => {
  const address = await prisma.orderAddresses.findUnique({
    where: { orderId },
    include: orderAddressInclude,
  });
  if (!address) {
    throw new AppError(httpStatus.NOT_FOUND, "Order address not found.");
  }
  return address;
};

const updateOrderAddressOnDB = async (
  userId: string | undefined,
  id: string,
  payload: {
    name?: string;
    phone?: string;
    addressLine?: string;
    city?: string;
    district?: string;
    postalCode?: string;
    country?: string;
    landmark?: string;
    deliveryInstructions?: string | null;
  },
) =>
  prisma.$transaction(async (tx) => {
    if (!userId) {
      throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
    }
    const address = await tx.orderAddresses.findUnique({
      where: { id },
      include: { order: { select: { id: true, userId: true, status: true } } },
    });
    if (!address) throw new AppError(httpStatus.NOT_FOUND, "Order address not found.");
    const actor = await tx.users.findUnique({
      where: { id: userId },
      select: { role: true },
    });
    const isManager = actor?.role === "ADMIN" || actor?.role === "SUPER_ADMIN";
    if (!isManager && address.order.userId !== userId) {
      throw new AppError(httpStatus.NOT_FOUND, "Order address not found.");
    }
    if (
      address.order.status !== "PENDING" &&
      address.order.status !== "CONFIRMED"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Order address cannot be changed after shipment preparation.",
      );
    }
    return tx.orderAddresses.update({
      where: { id },
      data: payload,
    });
  });

export const OrderAddressServices = {
  getAllOrderAddressesFromDB,
  getMyOrderAddressFromDB,
  getOrderAddressByIdFromDB,
  getOrderAddressByOrderIdFromDB,
  updateOrderAddressOnDB,
};