import type { Request, Response } from "express";
import httpStatus from "http-status";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { ProductReviewServices } from "./productReview.service";
import type { TCreateProductReviewRequest } from "./productReview.validations";
import type {
  TGetProductReviewsQuery,
  TModerateProductReviewPayload,
  TUpdateProductReviewPayload,
} from "./productReview.interface";

const getRouteParam = (req: Request, name: string) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};

const createProductReview = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductReviewServices.createProductReviewOnDB(
    req.user?.id,
    req.body as TCreateProductReviewRequest,
  );

  sendResponse(res, {
    success: true,
    message: "Product review created and submitted for moderation.",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});

const getAllProductReviews = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductReviewServices.getAllProductReviewsFromDB(
    req.query as unknown as TGetProductReviewsQuery,
  );

  sendResponse(res, {
    success: true,
    message: "Product reviews retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getSpecificProductReview = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductReviewServices.getSpecificProductReviewFromDB(
      getRouteParam(req, "id"),
    );

    sendResponse(res, {
      success: true,
      message: "Product review retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateProductReview = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductReviewServices.updateProductReviewOnDB(
    req.user?.id,
    getRouteParam(req, "id"),
    req.body as TUpdateProductReviewPayload,
  );

  sendResponse(res, {
    success: true,
    message: "Product review updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteProductReview = catchAsync(async (req: Request, res: Response) => {
  const result = await ProductReviewServices.deleteProductReviewFromDB(
    req.user?.id,
    getRouteParam(req, "id"),
  );

  sendResponse(res, {
    success: true,
    message: "Product review deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getProductReviewStatistics = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductReviewServices.getProductReviewStatisticsFromDB(
      getRouteParam(req, "productId"),
    );

    sendResponse(res, {
      success: true,
      message: "Product review statistics retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getPendingProductReviews = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductReviewServices.getPendingProductReviewsFromDB(
      req.query as unknown as TGetProductReviewsQuery,
    );

    sendResponse(res, {
      success: true,
      message: "Pending product reviews retrieved successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const moderateProductReview = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ProductReviewServices.moderateProductReviewOnDB(
      req.user?.id,
      getRouteParam(req, "id"),
      req.body as TModerateProductReviewPayload,
    );

    sendResponse(res, {
      success: true,
      message: "Product review moderated successfully.",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const ProductReviewController = {
  createProductReview,
  getAllProductReviews,
  getSpecificProductReview,
  updateProductReview,
  deleteProductReview,
  getProductReviewStatistics,
  getPendingProductReviews,
  moderateProductReview,
};
