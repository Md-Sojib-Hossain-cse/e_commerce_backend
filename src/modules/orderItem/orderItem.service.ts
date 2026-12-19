import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TGetOrderItemsQuery,
} from "./orderItem.interface";

const orderItemInclude = {
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      createdAt: true,
    },
  },
  variant: {
    select: {
      id: true,
      sku: true,
      color: true,
      size: true,
      product: { select: { id: true, name: true, slug: true } },
    },
  },
} satisfies Prisma.OrderItemsInclude;

const requireUserId = (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};

const ensureOrderExists = async (orderId: string) => {
  const order = await prisma.orders.findUnique({
    where: { id: orderId },
    select: { id: true },
  });
  if (!order) throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
};

const getWhere = (
  query: TGetOrderItemsQuery,
  userId?: string,
): Prisma.OrderItemsWhereInput => ({
  ...(query.orderId && { orderId: query.orderId }),
  ...(query.variantId && { variantId: query.variantId }),
  ...(query.orderStatus || userId
    ? {
        order: {
          is: {
            ...(query.orderStatus && { status: query.orderStatus }),
            ...(userId && { userId }),
          },
        },
      }
    : {}),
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
      { productName: { contains: query.searchTerm, mode: "insensitive" } },
      { productSlug: { contains: query.searchTerm, mode: "insensitive" } },
      { sku: { contains: query.searchTerm, mode: "insensitive" } },
      { variantName: { contains: query.searchTerm, mode: "insensitive" } },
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

const listItems = async (
  query: TGetOrderItemsQuery,
  userId?: string,
) => {
  const where = getWhere(query, userId);
  const [result, total] = await Promise.all([
    prisma.orderItems.findMany({
      where,
      include: orderItemInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.orderItems.count({ where }),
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

const getMyOrderItemsFromDB = async (
  userId: string | undefined,
  orderId: string,
  query: TGetOrderItemsQuery,
) => {
  const ownerId = requireUserId(userId);
  const order = await prisma.orders.findFirst({
    where: { id: orderId, userId: ownerId },
    select: { id: true },
  });
  if (!order) throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  return listItems({ ...query, orderId }, ownerId);
};

const getAllOrderItemsFromDB = (query: TGetOrderItemsQuery) =>
  listItems(query);

const getOrderItemsByOrderIdFromDB = async (
  orderId: string,
  query: TGetOrderItemsQuery,
) => {
  await ensureOrderExists(orderId);
  return listItems({ ...query, orderId });
};

const getMyOrderItemDetailsFromDB = async (
  userId: string | undefined,
  id: string,
) => {
  const item = await prisma.orderItems.findFirst({
    where: {
      id,
      order: { is: { userId: requireUserId(userId) } },
    },
    include: orderItemInclude,
  });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, "Order item not found.");
  return item;
};

const getOrderItemByIdFromDB = async (id: string) => {
  const item = await prisma.orderItems.findUnique({
    where: { id },
    include: orderItemInclude,
  });
  if (!item) throw new AppError(httpStatus.NOT_FOUND, "Order item not found.");
  return item;
};

export const OrderItemServices = {
  getMyOrderItemsFromDB,
  getAllOrderItemsFromDB,
  getOrderItemsByOrderIdFromDB,
  getMyOrderItemDetailsFromDB,
  getOrderItemByIdFromDB,
};