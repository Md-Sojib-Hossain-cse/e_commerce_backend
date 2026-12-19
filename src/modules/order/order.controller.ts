import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { OrderServices } from "./order.service";
import type {
  TCreateOrderRequest,
  TGetOrdersQuery,
  TGuestOrderLookupRequest,
  TGuestOrderRequest,
  TUpdateOrderRequest,
  TUpdateOrderStatusRequest,
} from "./order.interface";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const placeOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.placeOrderOnDB(
    req.user?.id,
    req.body as TCreateOrderRequest,
  );

  sendResponse(res, {
    success: true,
    message: "Order placed successfully.",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});
const placeGuestOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.placeGuestOrderOnDB(
    req.body as TGuestOrderRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Guest order placed successfully.",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});

const getGuestOrderDetails = catchAsync(
  async (req: Request, res: Response) => {
    const result = await OrderServices.getGuestOrderDetailsFromDB(
      req.body as TGuestOrderLookupRequest,
    );
    sendResponse(res, {
      success: true,
      message: "Guest order retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getMyOrders = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getMyOrdersFromDB(
    req.user?.id,
    req.query as unknown as TGetOrdersQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Your orders retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrders = catchAsync(async (req: Request, res: Response) => {
  const query = req.query as unknown as TGetOrdersQuery;
  const result =
    req.user?.role === "CUSTOMER"
      ? await OrderServices.getMyOrdersFromDB(req.user?.id, query)
      : await OrderServices.getAllOrdersFromDB(query);
  sendResponse(res, {
    success: true,
    message: "Orders retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getMyOrderDetails = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getMyOrderDetailsFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getMyOrderByNumber = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getMyOrderByNumberFromDB(
    req.user?.id,
    getRouteParam(req, "orderNumber"),
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const cancelMyOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.cancelMyOrderOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order cancelled successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getAllOrders = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getAllOrdersFromDB(
    req.query as unknown as TGetOrdersQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Orders retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrderDetails = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getOrderDetailsForActorFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getOrderByNumber = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.getOrderByNumberForActorFromDB(
    req.user?.id,
    getRouteParam(req, "orderNumber"),
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const updateOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.updateOrderOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateOrderRequest,
  );
  sendResponse(res, {
    success: true,
    message: "Order updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const updateOrderStatus = catchAsync(async (req: Request, res: Response) => {
  const { status } = req.body as TUpdateOrderStatusRequest;
  const result = await OrderServices.updateOrderStatusOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    status,
  );
  sendResponse(res, {
    success: true,
    message: "Order status updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const confirmOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.confirmOrderOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order confirmed successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const cancelOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.cancelOrderForActorOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order cancelled successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteOrder = catchAsync(async (req: Request, res: Response) => {
  const result = await OrderServices.deleteOrderFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );
  sendResponse(res, {
    success: true,
    message: "Order deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const OrderController = {
  placeOrder,
  placeGuestOrder,
  getGuestOrderDetails,
  getOrders,
  getMyOrders,
  getMyOrderDetails,
  getMyOrderByNumber,
  cancelMyOrder,
  getAllOrders,
  getOrderDetails,
  getOrderByNumber,
  updateOrder,
  updateOrderStatus,
  confirmOrder,
  cancelOrder,
  deleteOrder,
};
