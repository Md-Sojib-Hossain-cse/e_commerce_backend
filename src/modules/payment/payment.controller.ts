import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TGetPaymentsQuery,
  TRefundPaymentRequest,
  TUpdateRefundStatusRequest,
  TVerifyPaymentRequest,
} from "./payment.interface";
import { PaymentServices } from "./payment.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const getMyPaymentByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await PaymentServices.getMyPaymentByOrderIdFromDB(
      req.user?.id,
      getRouteParam(req, "orderId"),
    );
    sendResponse(res, {
      success: true,
      message: "Payment retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const getAllPayments = catchAsync(async (req: Request, res: Response) => {
  const data = await PaymentServices.getAllPaymentsFromDB(
    req.query as unknown as TGetPaymentsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Payments retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getPaymentById = catchAsync(async (req: Request, res: Response) => {
  const data = await PaymentServices.getPaymentByIdFromDB(
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Payment retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getPaymentByOrderId = catchAsync(async (req: Request, res: Response) => {
  const data = await PaymentServices.getPaymentByOrderIdFromDB(
    getRouteParam(req, "orderId"),
  );
  sendResponse(res, {
    success: true,
    message: "Payment retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const initiatePayment = catchAsync(async (req: Request, res: Response) => {
  const data = await PaymentServices.initiatePaymentOnDB(
    req.user?.id,
    getRouteParam(req, "orderId"),
  );
  sendResponse(res, {
    success: true,
    message: "Payment initiated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const verifyPayment = catchAsync(async (req: Request, res: Response) => {
  const body = req.body as TVerifyPaymentRequest;
  const data = await PaymentServices.verifyPaymentOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    body.status,
    body.transactionReference,
  );
  sendResponse(res, {
    success: true,
    message: "Payment verification updated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const refundPayment = catchAsync(async (req: Request, res: Response) => {
  const body = req.body as TRefundPaymentRequest;
  const data = await PaymentServices.refundPaymentOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    body.amount,
    body.description,
  );
  sendResponse(res, {
    success: true,
    message: "Refund initiated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const updateRefundStatus = catchAsync(
  async (req: Request, res: Response) => {
    const body = req.body as TUpdateRefundStatusRequest;
    const data = await PaymentServices.updateRefundStatusOnDB(
      req.user?.id,
      getRouteParam(req, "id"),
      body.status,
    );
    sendResponse(res, {
      success: true,
      message: "Refund status updated successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

export const PaymentController = {
  getMyPaymentByOrderId,
  getAllPayments,
  getPaymentById,
  getPaymentByOrderId,
  initiatePayment,
  verifyPayment,
  refundPayment,
  updateRefundStatus,
};
