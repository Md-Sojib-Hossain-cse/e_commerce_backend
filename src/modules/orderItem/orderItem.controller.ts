import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { OrderItemServices } from "./orderItem.service";
import type { TGetOrderItemsQuery } from "./orderItem.interface";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const getMyOrderItems = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderItemServices.getMyOrderItemsFromDB(
    req.user?.id,
    getRouteParam(req, "orderId"),
    req.query as unknown as TGetOrderItemsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Your order items retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getMyOrderItemDetails = catchAsync(
  async (req: Request, res: Response) => {
    const result = await OrderItemServices.getMyOrderItemDetailsFromDB(
      req.user?.id,
      getRouteParam(req, "id"),
    );
    sendResponse(res, {
      success: true,
      message: "Order item retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getAllOrderItems = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderItemServices.getAllOrderItemsFromDB(
    req.query as unknown as TGetOrderItemsQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Order items retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrderItemsByOrderId = catchAsync(
  async (req: Request, res: Response) => {
    const orderId = getRouteParam(req, "orderId");
    const query = req.query as unknown as TGetOrderItemsQuery;
    const result =
      req.user?.role === "CUSTOMER"
        ? await OrderItemServices.getMyOrderItemsFromDB(
            req.user?.id,
            orderId,
            query,
          )
        : await OrderItemServices.getOrderItemsByOrderIdFromDB(orderId, query);
    sendResponse(res, {
      success: true,
      message: "Order items retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getOrderItemDetails = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderItemServices.getOrderItemByIdFromDB(
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order item retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const OrderItemController = {
  getMyOrderItems,
  getMyOrderItemDetails,
  getAllOrderItems,
  getOrderItemsByOrderId,
  getOrderItemDetails,
};