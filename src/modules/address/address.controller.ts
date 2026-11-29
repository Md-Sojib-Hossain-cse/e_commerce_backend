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

const getMyAddresses = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;

    const result = await AddressServices.getMyAddressesFromDB(id as string);

    sendResponse(res, {
      success: true,
      message: "Addresses retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const getSpecificAddress = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const addressId = req.params.id;

    const result = await AddressServices.getSpecificAddress(
      id as string,
      addressId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Address retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const AddressControllers = {
  createAddress,
  getMyAddresses,
  getSpecificAddress,
};
