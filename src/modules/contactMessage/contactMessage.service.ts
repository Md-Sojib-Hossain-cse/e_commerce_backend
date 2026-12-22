import type { ContactMessagesCreateInput } from "../../../generated/prisma/models";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TCreateContactMessagePayload,
  TGetAllContactMessagesQuery,
  TUpdateContactMessagePayload,
  TUpdateContactMessageStatusPayload,
} from "./contactMessage.interface";

import httpStatus from "http-status";

const SubmitAMessageOnDB = async (
  performerId: string,
  messageData: TCreateContactMessagePayload,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  // 2. Find performer
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
    },
    select: {
      role: true,
      status: true,
    },
  });

  if (!performer) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  // 3. Account status verification
  if (performer.status !== "ACTIVE") {
    throw new AppError(httpStatus.FORBIDDEN, "Your account is not active.");
  }

  // 4. Role authorization
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only admins and super admins can submit contact messages.",
    );
  }

  // 5. Construct safe payload
  const submitContactMessageSafePayload: ContactMessagesCreateInput = {
    user: {
      connect: {
        id: performerId,
      },
    },
    name: messageData.name,
    email: messageData.email,
    subject: messageData.subject,
    message: messageData.message,
    category: messageData.category,

    ...(messageData.phone !== undefined && {
      phone: messageData.phone,
    }),
  };

  // 6. Create contact message
  const result = await prisma.contactMessages.create({
    data: submitContactMessageSafePayload,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      category: true,
      status: true,
      createdAt: true,
    },
  });

  return result;
};

const GetAllContactMessagesFromDB = async (
  userId: string,
  query: TGetAllContactMessagesQuery,
) => {
  
};

const GetSpecificContactMessageFromDB = async (
  userId: string,
  messageId: string,
) => {};

const UpdateSpecificContactMessageInDB = async (
  userId: string,
  messageId: string,
  updateData: TUpdateContactMessagePayload,
) => {};

const ChangeContactMessageStatusInDB = async (
  userId: string,
  messageId: string,
  status: TUpdateContactMessageStatusPayload,
) => {};

const MarkMessageAsSpamInDB = async (userId: string, messageId: string) => {};

const DeleteContactMessageFromDB = async (
  userId: string,
  messageId: string,
) => {};

const RestoreContactMessageInDB = async (
  userId: string,
  messageId: string,
) => {};

export const ContactMessageServices = {
  SubmitAMessageOnDB,
  GetAllContactMessagesFromDB,
  GetSpecificContactMessageFromDB,
  UpdateSpecificContactMessageInDB,
  ChangeContactMessageStatusInDB,
  MarkMessageAsSpamInDB,
  DeleteContactMessageFromDB,
  RestoreContactMessageInDB,
};
