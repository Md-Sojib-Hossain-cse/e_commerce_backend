import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { SizeMeasurementServices } from "./sizeChartMeasurement.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const createMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body;

    const result = await SizeMeasurementServices.createMeasurementRow(
      performerId as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Measurement Row created Successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

export const SizeChartMeasurementController = {
  createMeasurementRow,
};
