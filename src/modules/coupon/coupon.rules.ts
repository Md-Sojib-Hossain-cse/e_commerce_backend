import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";

type CouponDb = typeof prisma | Prisma.TransactionClient;
type Coupon = Prisma.CouponsGetPayload<Record<string, never>>;

export const calculateCouponDiscount = async (
  db: CouponDb,
  coupon: Coupon,
  userId: string | undefined,
  subtotal: Prisma.Decimal,
) => {
  const now = new Date();
  if (
    coupon.isDeleted ||
    coupon.status !== "ACTIVE" ||
    (coupon.startsAt && coupon.startsAt > now) ||
    (coupon.expiresAt && coupon.expiresAt < now)
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "This coupon is not currently available.",
    );
  }
  if (coupon.minOrderAmount && subtotal.lessThan(coupon.minOrderAmount)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "The order does not meet this coupon's minimum amount.",
    );
  }
  const recordedUsageCount = await db.couponUsages.count({
    where: { couponId: coupon.id },
  });
  const currentUsageCount = Math.max(
    coupon.usedCount ?? 0,
    recordedUsageCount,
  );
  if (
    coupon.usageLimit !== null &&
    currentUsageCount >= coupon.usageLimit
  ) {
    throw new AppError(
      httpStatus.CONFLICT,
      "This coupon has reached its limit.",
    );
  }
  if (!userId && coupon.usagePerUser !== null) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "This coupon requires a customer account.",
    );
  }
  if (userId && coupon.usagePerUser !== null) {
    const usedByCustomer = await db.couponUsages.count({
      where: { couponId: coupon.id, userId },
    });
    if (usedByCustomer >= coupon.usagePerUser) {
      throw new AppError(
        httpStatus.CONFLICT,
        "You have already reached this coupon's usage limit.",
      );
    }
  }
  if (!userId && coupon.firstOrderOnly) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "This coupon requires a customer account.",
    );
  }
  if (userId && coupon.firstOrderOnly) {
    const previousOrder = await db.orders.findFirst({
      where: {
        userId,
        status: { notIn: ["CANCELLED", "FAILED"] },
      },
      select: { id: true },
    });
    if (previousOrder) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "This coupon is only valid for a customer's first order.",
      );
    }
  }
  let discount =
    coupon.type === "PERCENTAGE"
      ? subtotal.mul(coupon.value).div(100)
      : new Prisma.Decimal(coupon.value);
  if (coupon.maxDiscount && discount.greaterThan(coupon.maxDiscount)) {
    discount = new Prisma.Decimal(coupon.maxDiscount);
  }
  if (discount.greaterThan(subtotal)) {
    discount = subtotal;
  }
  return {
    discountAmount: discount.toDecimalPlaces(2),
    currentUsageCount,
  };
};
