import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import { ProductImageServices } from "./productImage.service";
import AppError from "../../errors/appError";
import type {
  TGetProductImagesQuery,
  TProductImageMetadata,
  TUpdateProductImage,
} from "./productImage.interface";
import type { TCreateProductImagePayload } from "./productImage.validations";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createProductImage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body as TCreateProductImagePayload;
    const routeProductId = req.params.productId;
    const productId =
      typeof routeProductId === "string" ? routeProductId : payload.productId;

    if (
      !productId ||
      (typeof routeProductId === "string" &&
        payload.productId !== undefined &&
        payload.productId !== routeProductId)
    ) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
    }

    const result = await ProductImageServices.createProductImageOnDB(
      performerId,
      productId,
      payload.metadata as TProductImageMetadata | undefined,
      req.file,
    );

    sendResponse(res, {
      success: true,
      message: "Product image created successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

const getAllProductImages = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductImageServices.getAllProductImagesFromDB(
    getRouteParam(req, "productId"),
    req.query as unknown as TGetProductImagesQuery,
  );

  sendResponse(res, {
    success: true,
    message: "Product images retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getSpecificProductImage = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductImageServices.getSpecificProductImageFromDB(
      getRouteParam(req, "productId"),
      getRouteParam(req, "imageId"),
    );

    sendResponse(res, {
      success: true,
      message: "Product image retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateProductImage = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductImageServices.updateProductImageOnDB(
    req.user?.id,
    getRouteParam(req, "productId"),
    getRouteParam(req, "imageId"),
    req.body as TUpdateProductImage,
    req.file,
  );

  sendResponse(res, {
    success: true,
    message: "Product image updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteProductImage = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductImageServices.deleteProductImageFromDB(
    req.user?.id,
    getRouteParam(req, "productId"),
    getRouteParam(req, "imageId"),
  );

  sendResponse(res, {
    success: true,
    message: "Product image soft-deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const ProductImageController = {
  createProductImage,
  getAllProductImages,
  getSpecificProductImage,
  updateProductImage,
  deleteProductImage,
};
