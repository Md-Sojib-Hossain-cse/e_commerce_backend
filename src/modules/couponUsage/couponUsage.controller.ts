import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type { TGetCouponUsagesQuery } from "../coupon/coupon.interface";
import { CouponUsageServices } from "./couponUsage.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const getCouponUsages = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getCouponUsagesFromDB(
    req.user?.id,
    req.query as unknown as TGetCouponUsagesQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage records retrieved successfully.",
    statusCode: httpStatus.OK,
    data: data.result,
    meta: data.meta,
  });
});

const getMyCouponUsages = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getMyCouponUsagesFromDB(
    req.user?.id,
    req.query as unknown as TGetCouponUsagesQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Your coupon usage history retrieved successfully.",
    statusCode: httpStatus.OK,
    data: data.result,
    meta: data.meta,
  });
});

const getCouponUsageById = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getCouponUsageByIdFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage record retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getCouponUsagesByCouponId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await CouponUsageServices.getCouponUsagesByCouponIdFromDB(
      req.user?.id,
      getRouteParam(req, "couponId"),
      req.query as unknown as TGetCouponUsagesQuery,
    );
    sendResponse(res, {
      success: true,
      message: "Coupon usage history retrieved successfully.",
      statusCode: httpStatus.OK,
      data: data.result,
      meta: data.meta,
    });
  },
);

const getCouponUsagesByUserId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await CouponUsageServices.getCouponUsagesByUserIdFromDB(
      req.user?.id,
      getRouteParam(req, "userId"),
      req.query as unknown as TGetCouponUsagesQuery,
    );
    sendResponse(res, {
      success: true,
      message: "User coupon usage history retrieved successfully.",
      statusCode: httpStatus.OK,
      data: data.result,
      meta: data.meta,
    });
  },
);

const getCouponUsagesByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await CouponUsageServices.getCouponUsagesByOrderIdFromDB(
      req.user?.id,
      getRouteParam(req, "orderId"),
    );
    sendResponse(res, {
      success: true,
      message: "Order coupon usage retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const getCouponUsageStats = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getCouponUsageStatsFromDB(
    req.user?.id,
    req.query as unknown as TGetCouponUsagesQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage statistics retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getCouponStats = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getCouponUsageStatsFromDB(
    req.user?.id,
    req.query as unknown as TGetCouponUsagesQuery,
    getRouteParam(req, "couponId"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage statistics retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getCouponUsageCount = catchAsync(async (req: Request, res: Response) => {
  const data = await CouponUsageServices.getCouponUsageCountFromDB(
    req.user?.id,
    getRouteParam(req, "couponId"),
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage count retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getMyCouponUsageCount = catchAsync(
  async (req: Request, res: Response) => {
    const data = await CouponUsageServices.getCouponUsageCountFromDB(
      req.user?.id,
      getRouteParam(req, "couponId"),
    );
    sendResponse(res, {
      success: true,
      message: "Your coupon usage count retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const getUserCouponUsageCount = catchAsync(
  async (req: Request, res: Response) => {
    const data = await CouponUsageServices.getCouponUsageCountFromDB(
      req.user?.id,
      getRouteParam(req, "couponId"),
      getRouteParam(req, "userId"),
    );
    sendResponse(res, {
      success: true,
      message: "User coupon usage count retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

export const CouponUsageController = {
  getCouponUsages,
  getMyCouponUsages,
  getCouponUsageById,
  getCouponUsagesByCouponId,
  getCouponUsagesByUserId,
  getCouponUsagesByOrderId,
  getCouponUsageStats,
  getCouponStats,
  getCouponUsageCount,
  getMyCouponUsageCount,
  getUserCouponUsageCount,
};
