import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TCreateCouponRequest,
  TGetCouponsQuery,
  TUpdateCouponRequest,
  TValidateCouponRequest,
} from "./coupon.interface";
import { CouponServices } from "./coupon.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createCoupon = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.createCouponOnDB(
    req.user?.id,
    req.body as TCreateCouponRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon created successfully.",
    statusCode: httpStatus.CREATED,
    data,
  });
});

const getCoupons = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.getCouponsFromDB(
    req.query as unknown as TGetCouponsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Coupons retrieved successfully.",
    statusCode: httpStatus.OK,
    data: data.result,
    meta: data.meta,
  });
});

const getCouponsByAvailability = (
  availability: "active" | "expired" | "upcoming",
  message: string,
) =>
  catchAsync(async (req: Request, res: Response) => {
    const data = await CouponServices.getCouponsFromDB(
      req.query as unknown as TGetCouponsQuery,
      availability,
    );
    sendResponse(res, {
      success: true,
      message,
      statusCode: httpStatus.OK,
      data: data.result,
      meta: data.meta,
    });
  });

const getActiveCoupons = getCouponsByAvailability(
  "active",
  "Active coupons retrieved successfully.",
);
const getExpiredCoupons = getCouponsByAvailability(
  "expired",
  "Expired coupons retrieved successfully.",
);
const getUpcomingCoupons = getCouponsByAvailability(
  "upcoming",
  "Upcoming coupons retrieved successfully.",
);

const getCouponById = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.getCouponByIdFromDB(
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getCouponByCode = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.getCouponByCodeFromDB(
    getRouteParam(req, "code"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const updateCoupon = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.updateCouponOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateCouponRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon updated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const updateCouponStatus = catchAsync(async (req: Request, res: Response) => {
  const body = req.body as { status: "ACTIVE" | "INACTIVE" | "EXPIRES" };
  const data = await CouponServices.updateCouponStatusOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    body.status,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon status updated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const deleteCoupon = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.deleteCouponOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon deleted successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const validateCoupon = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.validateCouponOnDB(
    req.user?.id,
    req.body as TValidateCouponRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon is valid.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getCouponStats = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponServices.getCouponStatsFromDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: "Coupon statistics retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

export const CouponController = {
  createCoupon,
  getCoupons,
  getActiveCoupons,
  getExpiredCoupons,
  getUpcomingCoupons,
  getCouponById,
  getCouponByCode,
  updateCoupon,
  updateCouponStatus,
  deleteCoupon,
  validateCoupon,
  getCouponStats,
};
