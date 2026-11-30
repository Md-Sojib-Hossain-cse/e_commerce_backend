import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { SizeChartServices } from "./sizeChart.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const createSizeChart = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body;

    const result = await SizeChartServices.createSizeChartOnDB(
      performerId as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Size chart created successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

const getAllSizeCharts = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const query = req.query;

    const result = await SizeChartServices.getAllSizeChartFromDB(
      performerId as string,
      query,
    );

    sendResponse(res, {
      success: true,
      message: "Size charts retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getSpecificSizeChart = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const sizeChartId = req.params.id;

    const result = await SizeChartServices.getSpecificSizeChartFromDB(
      sizeChartId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Size chart retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateSizeChart = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const sizeChartId = req.params.id;
    const payload = req.body;

    const result = await SizeChartServices.updateSizeChartOnDB(
      performerId as string,
      sizeChartId as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Size chart updated successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const deleteSizeChart = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const sizeChartId = req.params.id;
    const payload = req.body;

    const result = await SizeChartServices.deleteSizeChartFromDB(
      performerId as string,
      sizeChartId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Size chart deleted successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const SizeChartControllers = {
  createSizeChart,
  getAllSizeCharts,
  getSpecificSizeChart,
  updateSizeChart,
  deleteSizeChart,
};
