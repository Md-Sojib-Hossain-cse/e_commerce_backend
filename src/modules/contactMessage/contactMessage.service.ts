import type { Prisma } from "../../../generated/prisma/client";
import type {
  ContactMessagesCreateInput,
  ContactMessagesUpdateInput,
} from "../../../generated/prisma/models";
import AppError from "../../errors/appError";
import { toBoolean } from "../../helper";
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
  if (performer.role !== "CUSTOMER") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only customers can submit contact messages.",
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
  performerId: string,
  query: TGetAllContactMessagesQuery,
) => {
  const {
    page,
    limit,
    sortBy,
    sortOrder,
    status,
    category,
    userId,
    searchTerm,
    isDeleted,
    createdAtFrom,
    createdAtTo,
  } = query;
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
      "Only Admin can submit contact messages.",
    );
  }

  const andConditions: Prisma.ContactMessagesWhereInput[] = [
    { isDeleted: toBoolean(isDeleted) ?? false },
  ];
  if (status) andConditions.push({ status });
  if (category) andConditions.push({ category });
  if (searchTerm) {
    andConditions.push({
      OR: [
        { email: { contains: searchTerm, mode: "insensitive" } },
        { name: { contains: searchTerm, mode: "insensitive" } },
        { message: { contains: searchTerm, mode: "insensitive" } },
      ],
    });
  }
  if (userId) andConditions.push({ userId });

  if (createdAtFrom || createdAtTo) {
    andConditions.push({
      createdAt: {
        ...(createdAtFrom && { gte: new Date(createdAtFrom) }),
        ...(createdAtTo && { lte: new Date(createdAtTo) }),
      },
    });
  }

  const where: Prisma.ContactMessagesWhereInput = { AND: andConditions };
  const [result, total] = await Promise.all([
    prisma.contactMessages.findMany({
      where,
      orderBy: { [sortBy || "createdAt"]: sortOrder || "desc" },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    }),
    prisma.contactMessages.count({ where }),
  ]);
  return {
    result,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
    },
  };
};

const GetSpecificContactMessageFromDB = async (
  performerId: string,
  messageId: string,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  console.log({ performerId, messageId });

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
      "Only Admin can submit contact messages.",
    );
  }

  const result = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      category: true,
      subject: true,
      message: true,
      phone: true,
      adminNote: true,
      repliedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true,
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  return result;
};

const UpdateSpecificContactMessageInDB = async (
  performerId: string,
  messageId: string,
  updateData: TUpdateContactMessagePayload,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  if (!messageId || !Object.keys(updateData).length) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Message ID and update data are required.",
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
      "Only Admin can submit contact messages.",
    );
  }

  const safePayload: ContactMessagesUpdateInput = {
    ...(updateData.name !== undefined && {
      name: updateData.name,
    }),

    ...(updateData.email !== undefined && {
      email: updateData.email,
    }),

    ...(updateData.phone !== undefined && {
      phone: updateData.phone,
    }),

    ...(updateData.subject !== undefined && {
      subject: updateData.subject,
    }),

    ...(updateData.message !== undefined && {
      message: updateData.message,
    }),

    ...(updateData.category !== undefined && {
      category: updateData.category,
    }),

    ...(updateData.adminNote !== undefined && {
      adminNote: updateData.adminNote,
    }),

    ...(updateData.repliedAt !== undefined && {
      repliedAt: updateData.repliedAt,
    }),
  };

  // Use safePayload in your Prisma update query.

  const result = await prisma.contactMessages.update({
    where: {
      id: messageId,
    },
    data: safePayload,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      category: true,
      adminNote: true,
      repliedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  return result;
};

const ChangeContactMessageStatusInDB = async (
  performerId: string,
  messageId: string,
  payload: TUpdateContactMessageStatusPayload,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  if (!messageId || !payload.status) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Message ID and status are required.",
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
      "Only Admin can submit contact messages.",
    );
  }

  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
    },
    select: {
      status: true,
    },
  });

  if (!isMessageExists) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  if (isMessageExists.status === payload.status) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Contact message status is already set to the requested value.",
    );
  }

  const result = await prisma.contactMessages.update({
    where: {
      id: messageId,
    },
    data: { status: payload.status },
    select: {
      id: true,
      status: true,
      updatedAt: true,
    },
  });

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  return result;
};

const MarkMessageAsReadInDB = async (
  performerId: string,
  messageId: string,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  if (!messageId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Message ID is required.");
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
      "Only Admin can submit contact messages.",
    );
  }

  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
    },
    select: {
      status: true,
    },
  });

  if (!isMessageExists) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }
};

const DeleteContactMessageFromDB = async (
  performerId: string,
  messageId: string,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  if (!messageId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Message ID is required.");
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
      "Only Admin can submit contact messages.",
    );
  }

  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
      isDeleted: false,
    },
  });

  if (!isMessageExists) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  const result = await prisma.contactMessages.update({
    where: {
      id: messageId,
    },
    data: {
      isDeleted: true,
    },
    select: {
      isDeleted: true,
    },
  });

  if (!result.isDeleted) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to delete contact message.",
    );
  }

  return result;
};

const RestoreContactMessageInDB = async (
  performerId: string,
  messageId: string,
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Authentication required to submit a contact message.",
    );
  }

  if (!messageId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Message ID is required.");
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
      "Only Admin can restore contact messages.",
    );
  }

  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
      isDeleted: true,
    },
  });

  if (!isMessageExists) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact message not found.");
  }

  const result = await prisma.contactMessages.update({
    where: {
      id: messageId,
    },
    data: {
      isDeleted: false,
    },
    select: {
      isDeleted: true,
    },
  });

  if (!result.isDeleted) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to restore contact message.",
    );
  }

  return result;
};

export const ContactMessageServices = {
  SubmitAMessageOnDB,
  GetAllContactMessagesFromDB,
  GetSpecificContactMessageFromDB,
  UpdateSpecificContactMessageInDB,
  ChangeContactMessageStatusInDB,
  MarkMessageAsReadInDB,
  DeleteContactMessageFromDB,
  RestoreContactMessageInDB,
};
