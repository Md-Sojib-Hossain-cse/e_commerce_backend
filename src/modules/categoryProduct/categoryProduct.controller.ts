import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { CategoryProductServices } from "./categoryProduct.service";
import httpStatus from "http-status";
import { sendResponse } from "../../utils/sendResponse";

const AssignAProductToCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await CategoryProductServices.AssignAProductToCategoryOnDB(
      performerId as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: result && "Product assigned to category successfully.",
      statusCode: result && httpStatus.CREATED,
      data: result,
    });
  },
);

const AssignMultipleProductsToCategory = catchAsync(
  async (req: Request, res: Response) => {
    const performerId = req.user?.id;
    const payload = req.body;

    const result =
      await CategoryProductServices.AssignMultipleProductsToCategoryOnDB(
        performerId as string,
        payload.items,
      );

    sendResponse(res, {
      success: true,
      message: result && "All product assigned to category successfully.",
      statusCode: result && httpStatus.CREATED,
      data: result,
    });
  },
);

const GetAllCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result = await CategoryProductServices.GetAllCategoryProductFromDB();

    sendResponse(res, {
      success: true,
      message: result
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

const GetSpecificCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.GetSpecificCategoryProductFromDB();

    sendResponse(res, {
      success: true,
      message: result
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

const UpdateSpecificCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.UpdateSpecificCategoryProductInDB();

    sendResponse(res, {
      success: true,
      message: result
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

const DeleteSpecificCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.DeleteSpecificCategoryProductFromDB();

    sendResponse(res, {
      success: true,
      message: result
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result.created ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

const DeleteBulkCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.DeleteBulkCategoryProductFromDB();

    sendResponse(res, {
      success: true,
      message: result.created
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result.created ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

const GetAllProductsOfSpecificCategory = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.GetAllProductsOfSpecificCategoryFromDB(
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
  },
);

const GetCategoriesAssignedToSpecificProduct = catchAsync(
  async (req: Request, res: Response) => {
    const result =
      await CategoryProductServices.GetCategoriesAssignedToSpecificProductFromDB();

    sendResponse(res, {
      success: true,
      message: result.created
        ? "Cart item added successfully."
        : "Cart item quantity updated successfully.",
      statusCode: result.created ? httpStatus.CREATED : httpStatus.OK,
      data: result,
    });
  },
);

export const CategoryProductController = {
  AssignAProductToCategory,
  AssignMultipleProductsToCategory,
  GetAllCategoryProduct,
  GetSpecificCategoryProduct,
  UpdateSpecificCategoryProduct,
  DeleteSpecificCategoryProduct,
  DeleteBulkCategoryProduct,
  GetAllProductsOfSpecificCategory,
  GetCategoriesAssignedToSpecificProduct,
};
