import type { NextFunction, Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import { AddressServices } from "./address.service";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";

const createAddress = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const payload = req.body;

    const result = await AddressServices.createAddressOnDB(
      id as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Address created successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

export const AddressControllers = {
  createAddress,
};
