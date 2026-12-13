import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { CartServices } from "./cart.service";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createCart = catchAsync(async (req: Request, res: Response) => {
  const result = await CartServices.createCartOnDB(req.user?.id);

  sendResponse(res, {
    success: true,
    message: result.created
      ? "Cart created successfully."
      : "Cart retrieved successfully.",
    statusCode: result.created ? httpStatus.CREATED : httpStatus.OK,
    data: result.cart,
  });
});

const getMyCart = catchAsync(async (req: Request, res: Response) => {
  const result = await CartServices.getMyCartFromDB(req.user?.id);

  sendResponse(res, {
    success: true,
    message: "Cart retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getCartById = catchAsync(async (req: Request, res: Response) => {
  const result = await CartServices.getCartByIdFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Cart retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteCart = catchAsync(async (req: Request, res: Response) => {
  const result = await CartServices.deleteCartFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Cart deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const clearCartItems = catchAsync(async (req: Request, res: Response) => {
  const result = await CartServices.clearCartItemsFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Cart items cleared successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const CartController = {
  createCart,
  getMyCart,
  getCartById,
  deleteCart,
  clearCartItems,
};
