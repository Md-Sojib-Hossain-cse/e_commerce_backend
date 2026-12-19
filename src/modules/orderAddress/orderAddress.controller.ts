import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { OrderAddressServices } from "./orderAddress.service";
import type { TGetOrderAddressesQuery } from "./orderAddress.interface";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const getAllOrderAddresses = catchAsync(
  async (req: Request, res: Response) => {
    const result = await OrderAddressServices.getAllOrderAddressesFromDB(
      req.query as unknown as TGetOrderAddressesQuery,
    );
    sendResponse(res, {
      success: true,
      message: "Order addresses retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getMyOrderAddress = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderAddressServices.getMyOrderAddressFromDB(
    req.user?.id,
    getRouteParam(req, "orderId"),
  );
  sendResponse(res, {
    success: true,
    message: "Order address retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrderAddressById = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderAddressServices.getOrderAddressByIdFromDB(
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order address retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrderAddressByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const orderId = getRouteParam(req, "orderId");
    const result =
      req.user?.role === "CUSTOMER"
        ? await OrderAddressServices.getMyOrderAddressFromDB(
            req.user?.id,
            orderId,
          )
        : await OrderAddressServices.getOrderAddressByOrderIdFromDB(orderId);
    sendResponse(res, {
      success: true,
      message: "Order address retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateOrderAddress = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderAddressServices.updateOrderAddressOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body,
  );
  sendResponse(res, {
    success: true,
    message: "Order address updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const OrderAddressController = {
  getAllOrderAddresses,
  getMyOrderAddress,
  getOrderAddressById,
  getOrderAddressByOrderId,
  updateOrderAddress,
};