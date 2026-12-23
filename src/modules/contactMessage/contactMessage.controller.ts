import type { NextFunction, Request, Response } from "express";
import { ContactMessageServices } from "./contactMessage.service";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import httpStatus from "http-status";
import type { TGetAllContactMessagesQuery } from "./contactMessage.validation";

const SubmitContactMessage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const payload = req.body;

    const result = await ContactMessageServices.SubmitAMessageOnDB(
      id as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Message submitted successfully!",
      statusCode: httpStatus.CREATED,
      data: result,
    });
  },
);

const GetAllContactMessages = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const query = req.query;

    const result = await ContactMessageServices.GetAllContactMessagesFromDB(
      id as string,
      query as unknown as TGetAllContactMessagesQuery,
    );

    sendResponse(res, {
      success: true,
      message: "Messages retrieved successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);
const GetSpecificContactMessage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;

    const result = await ContactMessageServices.GetSpecificContactMessageFromDB(
      id as string,
      messageId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Message retrieve successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const UpdateSpecificContactMessage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const payload = req.body;

    const result =
      await ContactMessageServices.UpdateSpecificContactMessageInDB(
        id as string,
        messageId as string,
        payload,
      );

    sendResponse(res, {
      success: true,
      message: "Message updated successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const MarkMessageAsRead = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;

    const result = await ContactMessageServices.MarkMessageAsReadInDB(
      id as string,
      messageId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Message updated successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);
const ChangeContactMessageStatus = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const payload = req.body;

    const result = await ContactMessageServices.ChangeContactMessageStatusInDB(
      id as string,
      messageId as string,
      payload,
    );

    sendResponse(res, {
      success: true,
      message: "Message status changed successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const DeleteContactMessage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;

    const result = await ContactMessageServices.DeleteContactMessageFromDB(
      id as string,
      messageId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Message deleted successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

const RestoreContactMessage = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const id = req.user?.id;
    const messageId = req.params.id;

    const result = await ContactMessageServices.RestoreContactMessageInDB(
      id as string,
      messageId as string,
    );

    sendResponse(res, {
      success: true,
      message: "Message restored successfully!",
      statusCode: httpStatus.OK,
      data: result,
    });
  },
);

export const ContactMessageController = {
  SubmitContactMessage,
  GetAllContactMessages,
  GetSpecificContactMessage,
  UpdateSpecificContactMessage,
  ChangeContactMessageStatus,
  DeleteContactMessage,
  RestoreContactMessage,
  MarkMessageAsRead,
};
