import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TCreateRefundRequest,
  TGetRefundsQuery,
  TRefundStatsQuery,
  TUpdateRefundRequest,
} from "./refund.interface";
import { RefundServices } from "./refund.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createRefundRequest = catchAsync(
  async (req: Request, res: Response) => {
    const data = await RefundServices.createRefundRequestOnDB(
      req.user?.id,
      getRouteParam(req, "orderId"),
      req.body as TCreateRefundRequest,
    );
    sendResponse(res, {
      success: true,
      message: "Refund request created successfully.",
      statusCode: httpStatus.CREATED,
      data,
    });
  },
);

const getRefunds = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.getRefundsFromDB(
    req.query as unknown as TGetRefundsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Refunds retrieved successfully.",
    statusCode: httpStatus.OK,
    data: data.result,
    meta: data.meta,
  });
});

const getMyRefunds = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.getMyRefundsFromDB(
    req.user?.id,
    req.query as unknown as TGetRefundsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Your refunds retrieved successfully.",
    statusCode: httpStatus.OK,
    data: data.result,
    meta: data.meta,
  });
});

const getRefundById = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.getRefundByIdFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Refund retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getRefundsByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await RefundServices.getRefundsByOrderIdFromDB(
      req.user?.id,
      getRouteParam(req, "orderId"),
    );
    sendResponse(res, {
      success: true,
      message: "Refund retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const getRefundsByUserId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await RefundServices.getRefundsByUserIdFromDB(
      req.user?.id,
      getRouteParam(req, "userId"),
      req.query as unknown as TGetRefundsQuery,
    );
    sendResponse(res, {
      success: true,
      message: "User refunds retrieved successfully.",
      statusCode: httpStatus.OK,
      data: data.result,
      meta: data.meta,
    });
  },
);

const updateRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.updateRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateRefundRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Refund request updated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const approveRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    "APPROVED",
  );
  sendResponse(res, {
    success: true,
    message: "Refund request approved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const rejectRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    "REJECTED",
  );
  sendResponse(res, {
    success: true,
    message: "Refund request rejected successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const processRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    "PROCESSING",
  );
  sendResponse(res, {
    success: true,
    message: "Refund processing started.",
    statusCode: httpStatus.OK,
    data,
  });
});

const failRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    "FAILED",
  );
  sendResponse(res, {
    success: true,
    message: "Refund marked as failed.",
    statusCode: httpStatus.OK,
    data,
  });
});

const cancelMyRefund = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.cancelMyRefundOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Refund request cancelled successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getRefundStats = catchAsync(async (req: Request, res: Response) => {
  const data = await RefundServices.getRefundStatsFromDB(
    req.user?.id,
    req.query as unknown as TRefundStatsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Refund statistics retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

export const RefundController = {
  createRefundRequest,
  getRefunds,
  getMyRefunds,
  getRefundById,
  getRefundsByOrderId,
  getRefundsByUserId,
  updateRefund,
  approveRefund,
  rejectRefund,
  processRefund,
  failRefund,
  cancelMyRefund,
  getRefundStats,
};
