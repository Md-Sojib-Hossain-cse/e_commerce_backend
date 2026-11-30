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

export const SizeChartControllers = {
  createSizeChart,
};
