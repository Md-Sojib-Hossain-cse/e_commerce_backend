import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { SizeMeasurementServices } from "./sizeChartMeasurement.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const createMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const payload = req.body;

    const result = await SizeMeasurementServices.createMeasurementRowOnDB(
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

const getAllMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const query = req.query;

    const result = await SizeMeasurementServices.getAllMeasurementRowsFromDB(
      performerId as string,
      query,
    );

    sendResponse(res, {
      success: true,
      message: "Measurement Rows retrieve Successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getSpecificMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;

    const result =
      await SizeMeasurementServices.getSpecificMeasurementRowFromDB(
        performerId as string,
        measurementId as string,
      );

    sendResponse(res, {
      success: true,
      message: "Measurement Row retrieve Successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const updateSpecificMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const payload = req.body;

    const result =
      await SizeMeasurementServices.updateSpecificMeasurementRowOnDB(
        performerId as string,
        measurementId as string,
        payload,
      );

    sendResponse(res, {
      success: true,
      message: "Measurement Row updated Successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const deleteSpecificMeasurementRow = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;

    const result =
      await SizeMeasurementServices.deleteSpecificMeasurementRowFromDB(
        performerId as string,
        measurementId as string,
      );

    sendResponse(res, {
      success: true,
      message: "Measurement Row deleted Successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const changeSpecificMeasurementRowStatus = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const payload = req.body;

    const result =
      await SizeMeasurementServices.changeSpecificMeasurementRowStatusOnDB(
        performerId as string,
        measurementId as string,
        payload,
      );

    sendResponse(res, {
      success: true,
      message: "Measurement Row status changed Successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const SizeChartMeasurementController = {
  createMeasurementRow,
  getAllMeasurementRow,
  getSpecificMeasurementRow,
  updateSpecificMeasurementRow,
  deleteSpecificMeasurementRow,
  changeSpecificMeasurementRowStatus,
};
