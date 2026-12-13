import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { CartItemServices } from "./cartItems.service";
import type { TGetCartItemsQuery } from "./cartItems.interface";
import type {
  TAddCartItemRequest,
  TUpdateCartItemRequest,
} from "./cartItems.validations";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createCartItem = catchAsync(async (req: Request, res: Response) => {
  const result = await CartItemServices.createCartItemOnDB(
    req.user?.id,
    req.body as TAddCartItemRequest,
  );

  sendResponse(res, {
    success: true,
    message: result.created
      ? "Cart item added successfully."
      : "Cart item quantity updated successfully.",
    statusCode: result.created ? httpStatus.CREATED : httpStatus.OK,
    data: result,
  });
});

const getCartItems = catchAsync(async (req: Request, res: Response) => {
  const result = await CartItemServices.getCartItemsFromDB(
    req.user?.id,
    req.query as unknown as TGetCartItemsQuery,
  );

  sendResponse(res, {
    success: true,
    message: "Cart items retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const getCartItem = catchAsync(async (req: Request, res: Response) => {
  const result = await CartItemServices.getCartItemFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Cart item retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const updateCartItem = catchAsync(async (req: Request, res: Response) => {
  const result = await CartItemServices.updateCartItemOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateCartItemRequest,
  );

  sendResponse(res, {
    success: true,
    message: "Cart item updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteCartItem = catchAsync(async (req: Request, res: Response) => {
  const result = await CartItemServices.deleteCartItemFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Cart item deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const CartItemController = {
  createCartItem,
  getCartItems,
  getCartItem,
  updateCartItem,
  deleteCartItem,
};
