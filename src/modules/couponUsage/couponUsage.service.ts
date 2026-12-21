import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type { TGetCouponUsagesQuery } from "../coupon/coupon.interface";

const couponUsageSelect = {
  id: true,
  couponId: true,
  userId: true,
  orderId: true,
  usedAt: true,
  couponCode: true,
  discountAmount: true,
  createdAt: true,
  updatedAt: true,
  coupon: {
    select: { id: true, code: true, name: true, type: true },
  },
  user: {
    select: { id: true, name: true, email: true },
  },
  order: {
    select: { id: true, orderNumber: true, userId: true, status: true },
  },
} satisfies Prisma.CouponUsagesSelect;

const requireUser = async (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  return user;
};

const requireManager = async (userId: string | undefined) => {
  const user = await requireUser(userId);
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You cannot access coupon usage reports.",
    );
  }
  return user;
};

const makeUsageWhere = (
  query: TGetCouponUsagesQuery,
): Prisma.CouponUsagesWhereInput => ({
  isDeleted: false,
  ...(query.couponId && { couponId: query.couponId }),
  ...(query.userId && { userId: query.userId }),
  ...(query.orderId && { orderId: query.orderId }),
  ...(query.couponCode && {
    couponCode: { contains: query.couponCode, mode: "insensitive" },
  }),
  ...(query.usedAtFrom || query.usedAtTo
    ? {
        usedAt: {
          ...(query.usedAtFrom && { gte: new Date(query.usedAtFrom) }),
          ...(query.usedAtTo && { lte: new Date(query.usedAtTo) }),
        },
      }
    : {}),
});

const findUsages = async (
  where: Prisma.CouponUsagesWhereInput,
  query: TGetCouponUsagesQuery,
) => {
  const [result, total] = await Promise.all([
    prisma.couponUsages.findMany({
      where,
      select: couponUsageSelect,
      orderBy: { usedAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.couponUsages.count({ where }),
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

const getCouponUsagesFromDB = async (
  userId: string | undefined,
  query: TGetCouponUsagesQuery,
) => {
  await requireManager(userId);
  return findUsages(makeUsageWhere(query), query);
};

const getMyCouponUsagesFromDB = async (
  userId: string | undefined,
  query: TGetCouponUsagesQuery,
) => {
  const customer = await requireUser(userId);
  return findUsages(
    { ...makeUsageWhere(query), userId: customer.id },
    query,
  );
};

const getCouponUsageByIdFromDB = async (
  userId: string | undefined,
  usageId: string,
) => {
  const actor = await requireUser(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const usage = await prisma.couponUsages.findFirst({
    where: {
      id: usageId,
      isDeleted: false,
      ...(!isManager && {
        OR: [
          { userId: actor.id },
          { order: { is: { userId: actor.id } } },
        ],
      }),
    },
    select: couponUsageSelect,
  });
  if (!usage) {
    throw new AppError(httpStatus.NOT_FOUND, "Coupon usage record not found.");
  }
  return usage;
};

const getCouponUsagesByCouponIdFromDB = async (
  userId: string | undefined,
  couponId: string,
  query: TGetCouponUsagesQuery,
) => {
  await requireManager(userId);
  return findUsages(
    { ...makeUsageWhere(query), couponId },
    query,
  );
};

const getCouponUsagesByUserIdFromDB = async (
  userId: string | undefined,
  customerId: string,
  query: TGetCouponUsagesQuery,
) => {
  await requireManager(userId);
  return findUsages(
    { ...makeUsageWhere(query), userId: customerId },
    query,
  );
};

const getCouponUsagesByOrderIdFromDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  const actor = await requireUser(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const usage = await prisma.couponUsages.findFirst({
    where: {
      orderId,
      isDeleted: false,
      ...(!isManager && { order: { is: { userId: actor.id } } }),
    },
    select: couponUsageSelect,
  });
  if (!usage) {
    throw new AppError(httpStatus.NOT_FOUND, "Coupon usage record not found.");
  }
  return usage;
};

const getCouponUsageStatsFromDB = async (
  userId: string | undefined,
  query: TGetCouponUsagesQuery,
  couponId?: string,
) => {
  await requireManager(userId);
  const where: Prisma.CouponUsagesWhereInput = {
    ...makeUsageWhere(query),
    ...(couponId && { couponId }),
  };
  const [total, aggregate, byCoupon] = await Promise.all([
    prisma.couponUsages.count({ where }),
    prisma.couponUsages.aggregate({
      where,
      _sum: { discountAmount: true },
    }),
    prisma.couponUsages.groupBy({
      by: ["couponId"],
      where,
      _count: { _all: true },
      _sum: { discountAmount: true },
      orderBy: { couponId: "asc" },
    }),
  ]);
  return {
    total,
    totalDiscount: aggregate._sum.discountAmount ?? new Prisma.Decimal(0),
    byCoupon,
  };
};

const getCouponUsageCountFromDB = async (
  userId: string | undefined,
  couponId: string,
  customerId?: string,
) => {
  const actor = await requireUser(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  if (!isManager && customerId !== undefined && customerId !== actor.id) {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot view another user's usage count.");
  }
  const where: Prisma.CouponUsagesWhereInput = {
    couponId,
    isDeleted: false,
    ...(!isManager && { userId: actor.id }),
    ...(isManager && customerId && { userId: customerId }),
  };
  const count = await prisma.couponUsages.count({ where });
  return { couponId, ...(customerId && { userId: customerId }), count };
};

export const CouponUsageServices = {
  getCouponUsagesFromDB,
  getMyCouponUsagesFromDB,
  getCouponUsageByIdFromDB,
  getCouponUsagesByCouponIdFromDB,
  getCouponUsagesByUserIdFromDB,
  getCouponUsagesByOrderIdFromDB,
  getCouponUsageStatsFromDB,
  getCouponUsageCountFromDB,
};
