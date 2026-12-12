import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import { ProductVariantServices } from "./productVariant.service";
import AppError from "../../errors/appError";
import type { TGetProductVariantsQuery } from "./productVariant.interface";
import type {
  TCreateProductVariantsRequest,
  TUpdateProductVariantRequest,
} from "./productVariant.validations";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};



const createProductVariant = catchAsync(async (req: Request, res: Response) => {
  const files = Array.isArray(req.files) ? req.files : [];
  const result = await ProductVariantServices.createProductVariantOnDB(
    req.user?.id,
    req.body as TCreateProductVariantsRequest,
    files,
  );

  sendResponse(res, {
    success: true,
    message: "Product variant created successfully!",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});

const getAllProductVariants = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductVariantServices.getAllProductVariantsFromDB(
      req.query as unknown as TGetProductVariantsQuery,
    );

    sendResponse(res, {
      success: true,
      message: "Product variants retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getSpecificProductVariant = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductVariantServices.getSpecificProductVariantFromDB(
      getRouteParam(req, "id"),
    );

    sendResponse(res, {
      success: true,
      message: "Product variant retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateProductVariant = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductVariantServices.updateProductVariantOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateProductVariantRequest,
    req.file,
  );

  sendResponse(res, {
    success: true,
    message: "Product variant updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteProductVariant = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductVariantServices.deleteProductVariantFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Product variant soft-deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const ProductVariantController = {
  createProductVariant,
  getAllProductVariants,
  getSpecificProductVariant,
  updateProductVariant,
  deleteProductVariant,
};
