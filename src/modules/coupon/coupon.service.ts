import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TCreateCouponRequest,
  TGetCouponsQuery,
  TUpdateCouponRequest,
  TValidateCouponRequest,
} from "./coupon.interface";
import { calculateCouponDiscount } from "./coupon.rules";

const requireManager = async (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { role: true },
  });
  if (!user || (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")) {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage coupons.");
  }
};

const toDate = (value: string | null): Date | null =>
  value === null ? null : new Date(value);

const normalizeCode = (code: string) => code.trim().toUpperCase();

const assertDateRange = (
  startsAt: Date | null | undefined,
  expiresAt: Date | null | undefined,
) => {
  if (startsAt && expiresAt && startsAt > expiresAt) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Coupon start date must not be later than expiration date.",
    );
  }
};

const createCouponOnDB = async (
  userId: string | undefined,
  payload: TCreateCouponRequest,
) => {
  await requireManager(userId);
  const code = normalizeCode(payload.code);
  const existing = await prisma.coupons.findFirst({
    where: { code: { equals: code, mode: "insensitive" } },
    select: { id: true },
  });
  if (existing) {
    throw new AppError(
      httpStatus.CONFLICT,
      "A coupon with this code already exists.",
    );
  }
  assertDateRange(
    payload.startsAt === undefined ? undefined : toDate(payload.startsAt),
    payload.expiresAt === undefined ? undefined : toDate(payload.expiresAt),
  );
  try {
    return await prisma.coupons.create({
      data: {
        code,
        name: payload.name,
        type: payload.type,
        value: new Prisma.Decimal(payload.value),
        status: payload.status,
        ...(payload.description !== undefined && {
          description: payload.description,
        }),
        ...(payload.maxDiscount !== undefined && {
          maxDiscount:
            payload.maxDiscount === null
              ? null
              : new Prisma.Decimal(payload.maxDiscount),
        }),
        ...(payload.minOrderAmount !== undefined && {
          minOrderAmount:
            payload.minOrderAmount === null
              ? null
              : new Prisma.Decimal(payload.minOrderAmount),
        }),
        ...(payload.usageLimit !== undefined && {
          usageLimit: payload.usageLimit,
        }),
        ...(payload.usagePerUser !== undefined && {
          usagePerUser: payload.usagePerUser,
        }),
        ...(payload.startsAt !== undefined && {
          startsAt: toDate(payload.startsAt),
        }),
        ...(payload.expiresAt !== undefined && {
          expiresAt: toDate(payload.expiresAt),
        }),
        ...(payload.firstOrderOnly !== undefined && {
          firstOrderOnly: payload.firstOrderOnly,
        }),
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A coupon with this code already exists.",
      );
    }
    throw error;
  }
};

const getCouponsFromDB = async (
  query: TGetCouponsQuery,
  availability?: "active" | "expired" | "upcoming",
) => {
  const now = new Date();
  const and: Prisma.CouponsWhereInput[] = [{ isDeleted: false }];
  if (query.status) and.push({ status: query.status });
  if (query.type) and.push({ type: query.type });
  if (query.searchTerm) {
    and.push({
      OR: [
        { code: { contains: query.searchTerm, mode: "insensitive" } },
        { name: { contains: query.searchTerm, mode: "insensitive" } },
        { description: { contains: query.searchTerm, mode: "insensitive" } },
      ],
    });
  }
  if (availability === "active") {
    and.push(
      { status: "ACTIVE" },
      { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
      { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
    );
  } else if (availability === "expired") {
    and.push({
      OR: [{ status: "EXPIRES" }, { expiresAt: { lt: now } }],
    });
  } else if (availability === "upcoming") {
    and.push({ startsAt: { gt: now } });
  }
  const where: Prisma.CouponsWhereInput = { AND: and };
  const [result, total] = await Promise.all([
    prisma.coupons.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.coupons.count({ where }),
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

const getCouponByIdFromDB = async (id: string) => {
  const coupon = await prisma.coupons.findFirst({
    where: { id, isDeleted: false },
  });
  if (!coupon) {
    throw new AppError(httpStatus.NOT_FOUND, "Coupon not found.");
  }
  return coupon;
};

const getCouponByCodeFromDB = async (code: string) => {
  const coupon = await prisma.coupons.findFirst({
    where: {
      code: { equals: normalizeCode(code), mode: "insensitive" },
      isDeleted: false,
    },
  });
  if (!coupon) {
    throw new AppError(httpStatus.NOT_FOUND, "Coupon not found.");
  }
  return coupon;
};

const updateCouponOnDB = async (
  userId: string | undefined,
  id: string,
  payload: TUpdateCouponRequest,
) => {
  await requireManager(userId);
  const existing = await getCouponByIdFromDB(id);
  if (payload.code !== undefined) {
    const duplicate = await prisma.coupons.findFirst({
      where: {
        id: { not: id },
        code: { equals: normalizeCode(payload.code), mode: "insensitive" },
      },
      select: { id: true },
    });
    if (duplicate) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A coupon with this code already exists.",
      );
    }
  }
  const startsAt =
    payload.startsAt === undefined
      ? existing.startsAt
      : toDate(payload.startsAt);
  const expiresAt =
    payload.expiresAt === undefined
      ? existing.expiresAt
      : toDate(payload.expiresAt);
  assertDateRange(startsAt, expiresAt);
  const type = payload.type ?? existing.type;
  const value =
    payload.value === undefined
      ? existing.value
      : new Prisma.Decimal(payload.value);
  if (type === "PERCENTAGE" && value.greaterThan(100)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Percentage coupon value cannot exceed 100.",
    );
  }
  return prisma.coupons.update({
    where: { id },
    data: {
      ...(payload.code !== undefined && {
        code: normalizeCode(payload.code),
      }),
      ...(payload.name !== undefined && { name: payload.name }),
      ...(payload.description !== undefined && {
        description: payload.description,
      }),
      ...(payload.type !== undefined && { type: payload.type }),
      ...(payload.value !== undefined && {
        value: new Prisma.Decimal(payload.value),
      }),
      ...(payload.maxDiscount !== undefined && {
        maxDiscount:
          payload.maxDiscount === null
            ? null
            : new Prisma.Decimal(payload.maxDiscount),
      }),
      ...(payload.minOrderAmount !== undefined && {
        minOrderAmount:
          payload.minOrderAmount === null
            ? null
            : new Prisma.Decimal(payload.minOrderAmount),
      }),
      ...(payload.usageLimit !== undefined && {
        usageLimit: payload.usageLimit,
      }),
      ...(payload.usagePerUser !== undefined && {
        usagePerUser: payload.usagePerUser,
      }),
      ...(payload.startsAt !== undefined && {
        startsAt: toDate(payload.startsAt),
      }),
      ...(payload.expiresAt !== undefined && {
        expiresAt: toDate(payload.expiresAt),
      }),
      ...(payload.firstOrderOnly !== undefined && {
        firstOrderOnly: payload.firstOrderOnly,
      }),
      ...(payload.status !== undefined && { status: payload.status }),
    },
  });
};

const updateCouponStatusOnDB = async (
  userId: string | undefined,
  id: string,
  status: "ACTIVE" | "INACTIVE" | "EXPIRES",
) => {
  await requireManager(userId);
  await getCouponByIdFromDB(id);
  return prisma.coupons.update({ where: { id }, data: { status } });
};

const deleteCouponOnDB = async (userId: string | undefined, id: string) => {
  await requireManager(userId);
  await getCouponByIdFromDB(id);
  return prisma.coupons.update({
    where: { id },
    data: { isDeleted: true, status: "INACTIVE" },
  });
};

const ensureCouponAvailable = async (
  code: string,
  orderAmount: Prisma.Decimal,
  userId?: string,
) => {
  const coupon = await prisma.coupons.findFirst({
    where: {
      code: { equals: normalizeCode(code), mode: "insensitive" },
      isDeleted: false,
    },
  });
  if (!coupon) {
    throw new AppError(httpStatus.BAD_REQUEST, "Coupon code is not valid.");
  }
  const { discountAmount, currentUsageCount } = await calculateCouponDiscount(
    prisma,
    coupon,
    userId,
    orderAmount,
  );
  return {
    coupon,
    discountAmount,
    currentUsageCount,
  };
};

const validateCouponOnDB = async (
  userId: string | undefined,
  payload: TValidateCouponRequest,
) => {
  const customerId = userId
    ? (
        await prisma.users.findFirst({
          where: { id: userId, status: "ACTIVE", isDeleted: false },
          select: { id: true },
        })
      )?.id
    : undefined;
  if (userId && !customerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  const orderAmount = new Prisma.Decimal(payload.orderAmount);
  const { coupon, discountAmount, currentUsageCount } =
    await ensureCouponAvailable(payload.code, orderAmount, customerId);
  return {
    valid: true,
    couponId: coupon.id,
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    orderAmount,
    discountAmount,
    discountedOrderAmount: orderAmount.minus(discountAmount).toDecimalPlaces(2),
    remainingGlobalUses:
      coupon.usageLimit === null
        ? null
        : Math.max(0, coupon.usageLimit - currentUsageCount),
  };
};

const getCouponStatsFromDB = async (userId: string | undefined) => {
  await requireManager(userId);
  const now = new Date();
  const [total, active, inactive, expired, usageCount, discountTotal] =
    await Promise.all([
      prisma.coupons.count({ where: { isDeleted: false } }),
      prisma.coupons.count({
        where: {
          isDeleted: false,
          status: "ACTIVE",
          AND: [
            { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
            { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] },
          ],
        },
      }),
      prisma.coupons.count({
        where: { isDeleted: false, status: "INACTIVE" },
      }),
      prisma.coupons.count({
        where: {
          isDeleted: false,
          OR: [{ status: "EXPIRES" }, { expiresAt: { lt: now } }],
        },
      }),
      prisma.couponUsages.count({ where: { isDeleted: false } }),
      prisma.couponUsages.aggregate({
        where: { isDeleted: false },
        _sum: { discountAmount: true },
      }),
    ]);
  return {
    total,
    active,
    inactive,
    expired,
    usageCount,
    discountTotal: discountTotal._sum.discountAmount ?? new Prisma.Decimal(0),
  };
};

export const CouponServices = {
  createCouponOnDB,
  getCouponsFromDB,
  getCouponByIdFromDB,
  getCouponByCodeFromDB,
  updateCouponOnDB,
  updateCouponStatusOnDB,
  deleteCouponOnDB,
  validateCouponOnDB,
  ensureCouponAvailable,
  getCouponStatsFromDB,
};
