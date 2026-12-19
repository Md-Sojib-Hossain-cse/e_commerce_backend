import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TGetShippingsQuery,
  TUpdateShippingRequest,
  TUpdateShippingStatusRequest,
} from "./shipping.interface";
import { ShippingServices } from "./shipping.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const getMyShippingByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await ShippingServices.getMyShippingByOrderIdFromDB(
      req.user?.id,
      getRouteParam(req, "orderId"),
    );
    sendResponse(res, {
      success: true,
      message: "Shipment retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const getAllShippings = catchAsync(async (req: Request, res: Response) => {
  const data = await ShippingServices.getAllShippingsFromDB(
    req.query as unknown as TGetShippingsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Shipments retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getShippingById = catchAsync(async (req: Request, res: Response) => {
  const data = await ShippingServices.getShippingByIdFromDB(
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Shipment retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const getShippingByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const data = await ShippingServices.getShippingByOrderIdFromDB(
      getRouteParam(req, "orderId"),
    );
    sendResponse(res, {
      success: true,
      message: "Shipment retrieved successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

const trackShipment = catchAsync(async (req: Request, res: Response) => {
  const data = await ShippingServices.trackShipmentFromDB(
    getRouteParam(req, "trackingNumber"),
  );
  sendResponse(res, {
    success: true,
    message: "Shipment tracking retrieved successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const updateShipping = catchAsync(async (req: Request, res: Response) => {
  const data = await ShippingServices.updateShippingOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateShippingRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Shipment updated successfully.",
    statusCode: httpStatus.OK,
    data,
  });
});

const updateShippingStatus = catchAsync(
  async (req: Request, res: Response) => {
    const body = req.body as TUpdateShippingStatusRequest;
    const data = await ShippingServices.updateShippingStatusOnDB(
      req.user?.id,
      getRouteParam(req, "id"),
      body.status,
      body.deliveryNote,
    );
    sendResponse(res, {
      success: true,
      message: "Shipment status updated successfully.",
      statusCode: httpStatus.OK,
      data,
    });
  },
);

export const ShippingController = {
  getMyShippingByOrderId,
  getAllShippings,
  getShippingById,
  getShippingByOrderId,
  trackShipment,
  updateShipping,
  updateShippingStatus,
};
