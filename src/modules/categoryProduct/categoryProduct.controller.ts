import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { CategoryProductServices } from "./categoryProduct.service";
import httpStatus from "http-status";
import { sendResponse } from "../../utils/sendResponse";
import type { TGetAllCategoryProductsQuery } from "./categoryProduct.validations";
import type { TDeleteBulkProduct } from "./categoryProduct.interface";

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

const GetAllCategoryProducts = catchAsync(
  async (req: Request, res: Response) => {
    const query = req.query;
    const result = await CategoryProductServices.GetAllCategoryProductsFromDB(
      query as unknown as TGetAllCategoryProductsQuery,
    );

    sendResponse(res, {
      success: true,
      message: result && "All category products retrieve successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

const GetSpecificCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    const result =
      await CategoryProductServices.GetSpecificCategoryProductFromDB(
        id as string,
      );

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
    const performerId = req.user?.id;
    const id = req.params.id;
    const payload = req.body;
    const result =
      await CategoryProductServices.UpdateSpecificCategoryProductInDB(
        performerId as string,
        id as string,
        payload,
      );

    sendResponse(res, {
      success: true,
      message: result && "Cart item quantity updated successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

const DeleteSpecificCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const performerId = req.user?.id;
    const id = req.params.id;
    const result =
      await CategoryProductServices.DeleteSpecificCategoryProductFromDB(
        performerId as string,
        id as string,
      );

    sendResponse(res, {
      success: true,
      message: result && "Category product deleted successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

const DeleteBulkCategoryProduct = catchAsync(
  async (req: Request, res: Response) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result =
      await CategoryProductServices.DeleteBulkCategoryProductFromDB(
        performerId as string,
        payload as TDeleteBulkProduct,
      );

    sendResponse(res, {
      success: true,
      message: result && "Category products deleted successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

const GetAllProductsOfSpecificCategory = catchAsync(
  async (req: Request, res: Response) => {
    const slug = req.params.categorySlug;
    const query = req.query;

    const result =
      await CategoryProductServices.GetAllProductsOfSpecificCategoryFromDB(
        slug as string,
        query as unknown as TGetAllCategoryProductsQuery,
      );

    sendResponse(res, {
      success: true,
      message:
        result && "Specific category all products retrieve successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

const GetCategoriesAssignedToSpecificProduct = catchAsync(
  async (req: Request, res: Response) => {
    const productId = req.params.productId;
    const query = req.query;
    const result =
      await CategoryProductServices.GetCategoriesAssignedToSpecificProductFromDB(
        productId as string,
        query as unknown as TGetAllCategoryProductsQuery,
      );

    sendResponse(res, {
      success: true,
      message: result && "Assigned categories retrieve successfully.",
      statusCode: result && httpStatus.OK,
      data: result,
    });
  },
);

export const CategoryProductController = {
  AssignAProductToCategory,
  AssignMultipleProductsToCategory,
  GetAllCategoryProducts,
  GetSpecificCategoryProduct,
  UpdateSpecificCategoryProduct,
  DeleteSpecificCategoryProduct,
  DeleteBulkCategoryProduct,
  GetAllProductsOfSpecificCategory,
  GetCategoriesAssignedToSpecificProduct,
};
