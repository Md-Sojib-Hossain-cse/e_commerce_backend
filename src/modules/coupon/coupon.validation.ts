import { z } from "zod";
import { CouponStatus, CouponType } from "../../../generated/prisma/enums";
import {
  COUPON_DEFAULT_LIMIT,
  COUPON_DEFAULT_PAGE,
  COUPON_MAX_AMOUNT,
  COUPON_MAX_LIMIT,
} from "./coupon.consts";
import { jsonParser } from "../../utils/jsonParser";

const uuid = z.string().uuid();
const amount = z.coerce.number().finite().min(0).max(COUPON_MAX_AMOUNT);
const positiveAmount = z.coerce
  .number()
  .finite()
  .positive()
  .max(COUPON_MAX_AMOUNT);
const dateTime = z.string().datetime({ offset: true }).nullable().optional();

const couponFields = {
  code: z.string().trim().min(1).max(30),
  name: z.string().trim().min(1).max(50),
  description: z.string().trim().max(255).nullable().optional(),
  type: z.enum(CouponType),
  value: positiveAmount,
  maxDiscount: positiveAmount.nullable().optional(),
  minOrderAmount: amount.nullable().optional(),
  usageLimit: z.coerce.number().int().positive().nullable().optional(),
  usagePerUser: z.coerce.number().int().positive().nullable().optional(),
  startsAt: dateTime,
  expiresAt: dateTime,
  firstOrderOnly: jsonParser(z.boolean().optional()),
  status: z.enum(CouponStatus).optional(),
};

const validateCouponDatesAndValue = (
  coupon: {
    type: "PERCENTAGE" | "FIXED_AMOUNT";
    value: number;
    startsAt?: string | null | undefined;
    expiresAt?: string | null | undefined;
  },
  ctx: z.RefinementCtx,
) => {
  if (
    coupon.startsAt &&
    coupon.expiresAt &&
    new Date(coupon.startsAt) > new Date(coupon.expiresAt)
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Start date must not be later than expiration date.",
      path: ["expiresAt"],
    });
  }
  if (coupon.type === "PERCENTAGE" && coupon.value > 100) {
    ctx.addIssue({
      code: "custom",
      message: "Percentage coupon value cannot exceed 100.",
      path: ["value"],
    });
  }
};

export const createCouponSchema = z
  .object({
    ...couponFields,
    status: z.enum(CouponStatus).optional().default("INACTIVE"),
  })
  .strict()
  .superRefine(validateCouponDatesAndValue);

export const updateCouponSchema = z
  .object(couponFields)
  .partial()
  .strict()
  .superRefine((coupon, ctx) => {
    if (Object.keys(coupon).length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "At least one coupon field must be provided.",
      });
    }
    if (coupon.type !== undefined && coupon.value !== undefined) {
      validateCouponDatesAndValue(
        {
          type: coupon.type,
          value: coupon.value,
          ...(coupon.startsAt !== undefined && { startsAt: coupon.startsAt }),
          ...(coupon.expiresAt !== undefined && {
            expiresAt: coupon.expiresAt,
          }),
        },
        ctx,
      );
    }
    if (
      coupon.startsAt &&
      coupon.expiresAt &&
      new Date(coupon.startsAt) > new Date(coupon.expiresAt)
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Start date must not be later than expiration date.",
        path: ["expiresAt"],
      });
    }
  });

export const updateCouponStatusSchema = z
  .object({ status: z.enum(CouponStatus) })
  .strict();

export const couponIdParamsSchema = z.object({ id: uuid }).strict();
export const userIdParamsSchema = z.object({ userId: uuid }).strict();
export const couponCodeParamsSchema = z
  .object({ code: z.string().trim().min(1).max(30) })
  .strict();
export const couponIdQueryParamsSchema = z.object({ couponId: uuid }).strict();
export const couponUserParamsSchema = z
  .object({ couponId: uuid, userId: uuid })
  .strict();
export const orderIdParamsSchema = z.object({ orderId: uuid }).strict();

export const getCouponsQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(COUPON_DEFAULT_PAGE)
      .default(COUPON_DEFAULT_PAGE),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(COUPON_MAX_LIMIT)
      .default(COUPON_DEFAULT_LIMIT),
    status: z.enum(CouponStatus).optional(),
    type: z.enum(CouponType).optional(),
    searchTerm: z.string().trim().min(1).max(100).optional(),
  })
  .strict();

export const validateCouponSchema = z
  .object({
    code: z.string().trim().min(1).max(30),
    orderAmount: z.coerce.number().positive().max(COUPON_MAX_AMOUNT),
  })
  .strict();

export const getCouponUsagesQuerySchema = z
  .object({
    page: z.coerce
      .number()
      .int()
      .min(COUPON_DEFAULT_PAGE)
      .default(COUPON_DEFAULT_PAGE),
    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(COUPON_MAX_LIMIT)
      .default(COUPON_DEFAULT_LIMIT),
    couponId: uuid.optional(),
    userId: uuid.optional(),
    orderId: uuid.optional(),
    couponCode: z.string().trim().min(1).max(30).optional(),
    usedAtFrom: z.string().datetime({ offset: true }).optional(),
    usedAtTo: z.string().datetime({ offset: true }).optional(),
  })
  .strict()
  .refine(
    (query) =>
      !query.usedAtFrom ||
      !query.usedAtTo ||
      new Date(query.usedAtFrom) <= new Date(query.usedAtTo),
    {
      message: "Start date must not be later than end date.",
      path: ["usedAtTo"],
    },
  );

export type TCreateCouponRequest = z.infer<typeof createCouponSchema>;
export type TUpdateCouponRequest = z.infer<typeof updateCouponSchema>;
export type TGetCouponsQuery = z.infer<typeof getCouponsQuerySchema>;
export type TValidateCouponRequest = z.infer<typeof validateCouponSchema>;
export type TGetCouponUsagesQuery = z.infer<typeof getCouponUsagesQuerySchema>;
