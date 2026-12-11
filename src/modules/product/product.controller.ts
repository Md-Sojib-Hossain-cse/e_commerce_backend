import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import httpStatus from "http-status";
import { ProductServices } from "./product.service";
import { sendResponse } from "../../utils/sendResponse";
import type {
  TGetAllProductQuery,
  TProductImages,
} from "./product.interface";
import type { TUpdateProductPayload } from "./product.validations";
import AppError from "../../errors/appError";

const getProductId = (req: Request) => {
  const productId = req.params.id;
  if (typeof productId !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
  }
  return productId;
};

const createProduct = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const image = req.files as TProductImages | undefined;

    const result = await ProductServices.createProductOnDB(
      performerId as string,
      payload,
      image,
    );

    sendResponse(res, {
      success: true,
      message: "Product created successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

const getAllProducts = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const query = req.query as unknown as TGetAllProductQuery;

    const result = await ProductServices.getALlProductsFromDB(query);

    sendResponse(res, {
      success: true,
      message: "Products retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getSpecificProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductServices.getSpecificProductFromDB(
      getProductId(req),
    );

    sendResponse(res, {
      success: true,
      message: "Product retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateProduct = catchAsync(
  async (req: Request, res: Response) => {
    const performerId = req.user?.id;
    const payload = req.body as TUpdateProductPayload;
    const images = req.files as TProductImages | undefined;

    const result = await ProductServices.updateProductOnDB(
      performerId,
      getProductId(req),
      payload,
      images,
    );

    sendResponse(res, {
      success: true,
      message: "Product updated successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const deleteProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductServices.deleteProductFromDB(
      req.user?.id,
      getProductId(req),
    );

    sendResponse(res, {
      success: true,
      message: "Product soft-deleted successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const ProductControllers = {
  createProduct,
  getAllProducts,
  getSpecificProduct,
  updateProduct,
  deleteProduct,
};
