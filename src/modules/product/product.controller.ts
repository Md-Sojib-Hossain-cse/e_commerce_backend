import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import httpStatus from "http-status";
import { ProductServices } from "./product.service";
import { sendResponse } from "../../utils/sendResponse";
import type { TProductImages } from "./product.interface";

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
    const query = req.query;

    const result = await ProductServices.getALlProductsFromDB(query);

    sendResponse(res, {
      success: true,
      message: "Products retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const ProductControllers = {
  createProduct,
  getAllProducts,
};
