import { randomBytes } from "node:crypto";
import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  PAYMENT_REFUND_NUMBER_LENGTH,
  PAYMENT_REFUND_NUMBER_PREFIX,
  REFUND_STATUS_TRANSITIONS,
} from "./payment.consts";
import type {
  TGetPaymentsQuery,
  TUpdateRefundStatusRequest,
  TVerifyPaymentRequest,
} from "./payment.interface";

const paymentSelect = {
  id: true,
  orderId: true,
  method: true,
  status: true,
  description: true,
  amount: true,
  currency: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.PaymentsSelect;

const requireManager = async (
  userId: string | undefined,
  db: typeof prisma | Prisma.TransactionClient = prisma,
) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const actor = await db.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!actor || (actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN")) {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage payments.");
  }
  return actor.id;
};

const lockPaymentById = async (tx: Prisma.TransactionClient, id: string) => {
  const existing = await tx.payments.findUnique({ where: { id } });
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
  }
  const locked = await tx.payments.updateMany({
    where: { id, updatedAt: existing.updatedAt },
    data: { status: existing.status },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Payment changed concurrently. Please retry.",
    );
  }
  const payment = await tx.payments.findUnique({ where: { id } });
  if (!payment) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
  }
  return payment;
};

const lockPaymentByOrderId = async (
  tx: Prisma.TransactionClient,
  orderId: string,
) => {
  const existing = await tx.payments.findUnique({ where: { orderId } });
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment record not found.");
  }
  return lockPaymentById(tx, existing.id);
};

const getMyPaymentByOrderIdFromDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const result = await prisma.payments.findFirst({
    where: { orderId, order: { is: { userId } } },
    select: paymentSelect,
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
  }
  return result;
};

const getAllPaymentsFromDB = async (query: TGetPaymentsQuery) => {
  const where: Prisma.PaymentsWhereInput = {
    ...(query.status && { status: query.status }),
    ...(query.method && { method: query.method }),
    ...(query.orderId && { orderId: query.orderId }),
    ...(query.searchTerm && {
      OR: [
        {
          description: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          order: {
            is: {
              orderNumber: {
                contains: query.searchTerm,
                mode: "insensitive",
              },
            },
          },
        },
      ],
    }),
  };
  const [result, total] = await Promise.all([
    prisma.payments.findMany({
      where,
      select: {
        ...paymentSelect,
        order: { select: { id: true, orderNumber: true, status: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.payments.count({ where }),
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit),
    },
  };
};

const getPaymentByIdFromDB = async (id: string) => {
  const result = await prisma.payments.findUnique({
    where: { id },
    select: paymentSelect,
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
  }
  return result;
};

const getPaymentByOrderIdFromDB = async (orderId: string) => {
  const result = await prisma.payments.findUnique({
    where: { orderId },
    select: paymentSelect,
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
  }
  return result;
};

const initiatePaymentOnDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return prisma.$transaction(async (tx) => {
    const order = await tx.orders.findFirst({
      where: { id: orderId, userId },
      select: { id: true, status: true },
    });
    if (!order) {
      throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
    }
    if (
      order.status === "CANCELLED" ||
      order.status === "FAILED" ||
      order.status === "DELIVERED"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Payment cannot be initiated for this order.",
      );
    }
    const payment = await lockPaymentByOrderId(tx, orderId);
    if (payment.method === "CASH_ON") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Cash-on-delivery payments do not require initiation.",
      );
    }
    if (payment.status === "PAID" || payment.status === "REFUNDED") {
      throw new AppError(httpStatus.CONFLICT, "Payment is already finalized.");
    }
    return tx.payments.update({
      where: { id: payment.id },
      data: { status: "PROCESSING" },
      select: paymentSelect,
    });
  });
};

const verifyPaymentOnDB = async (
  userId: string | undefined,
  id: string,
  status: TVerifyPaymentRequest["status"],
  transactionReference?: string,
) =>
  prisma.$transaction(async (tx) => {
    await requireManager(userId, tx);
    const payment = await lockPaymentById(tx, id);
    if (payment.method === "CASH_ON") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Cash-on-delivery payments are marked paid when delivery is completed.",
      );
    }
    if (payment.status !== "PROCESSING") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Only a processing payment can be verified.",
      );
    }
    const gatewayInfo =
      payment.gatewayInfo &&
      typeof payment.gatewayInfo === "object" &&
      !Array.isArray(payment.gatewayInfo)
        ? { ...payment.gatewayInfo }
        : {};
    if (transactionReference !== undefined) {
      gatewayInfo["transactionReference"] = transactionReference;
    }
    return tx.payments.update({
      where: { id },
      data: { status, gatewayInfo },
      select: paymentSelect,
    });
  });

const refundPaymentOnDB = async (
  userId: string | undefined,
  id: string,
  amount?: number,
  description?: string,
) =>
  prisma.$transaction(async (tx) => {
    const managerId = await requireManager(userId, tx);
    const lockedPayment = await lockPaymentById(tx, id);
    const payment = await tx.payments.findUnique({
      where: { id: lockedPayment.id },
      include: { refunds: true },
    });
    if (!payment) {
      throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
    }
    if (payment.status !== "PAID" && payment.status !== "PARTIALLY_REFUNDED") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Only a paid or partially refunded payment can be refunded.",
      );
    }
    if (payment.refunds) {
      throw new AppError(
        httpStatus.CONFLICT,
        "This payment is already fully refunded.",
      );
    }
    const refundAmount = new Prisma.Decimal(amount ?? payment.amount);
    if (refundAmount.greaterThan(payment.amount)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Refund amount exceeds payment amount.",
      );
    }
    const refundNumber = `${PAYMENT_REFUND_NUMBER_PREFIX}${randomBytes(7)
      .toString("hex")
      .toUpperCase()
      .slice(0, PAYMENT_REFUND_NUMBER_LENGTH)}`;
    const refund = await tx.refunds.create({
      data: {
        orderId: payment.orderId,
        paymentId: payment.id,
        refundNumber,
        amount: refundAmount,
        currency: payment.currency,
        ...(description !== undefined && { description }),
        status: "PENDING",
        processedBy: managerId,
      },
    });
    return refund;
  });

const updateRefundStatusOnDB = async (
  userId: string | undefined,
  refundId: string,
  status: TUpdateRefundStatusRequest["status"],
) =>
  prisma.$transaction(async (tx) => {
    await requireManager(userId, tx);
    const existing = await tx.refunds.findUnique({
      where: { id: refundId },
      select: { id: true, status: true, updatedAt: true },
    });
    if (!existing) {
      throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
    }
    const locked = await tx.refunds.updateMany({
      where: { id: refundId, updatedAt: existing.updatedAt },
      data: { status: existing.status },
    });
    if (locked.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Refund changed concurrently. Please retry.",
      );
    }
    const refund = await tx.refunds.findUnique({
      where: { id: refundId },
      include: { payment: true },
    });
    if (!refund || refund.isDeleted) {
      throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
    }
    const allowedTransitions: readonly string[] =
      REFUND_STATUS_TRANSITIONS[refund.status];
    if (!allowedTransitions.includes(status)) {
      throw new AppError(
        httpStatus.CONFLICT,
        `Refund cannot transition from ${refund.status} to ${status}.`,
      );
    }
    const updatedRefund = await tx.refunds.update({
      where: { id: refundId },
      data: {
        status,
        ...(status === "PROCESSING" &&
          refund.processedAt === null && { processedAt: new Date() }),
        ...(status === "COMPLETED" && { completedAt: new Date() }),
      },
    });
    if (status === "COMPLETED") {
      await tx.payments.update({
        where: { id: refund.paymentId },
        data: {
          status: refund.amount.greaterThanOrEqualTo(refund.payment.amount)
            ? "REFUNDED"
            : "PARTIALLY_REFUNDED",
        },
      });
    }
    return updatedRefund;
  });

export const PaymentServices = {
  getMyPaymentByOrderIdFromDB,
  getAllPaymentsFromDB,
  getPaymentByIdFromDB,
  getPaymentByOrderIdFromDB,
  initiatePaymentOnDB,
  verifyPaymentOnDB,
  refundPaymentOnDB,
  updateRefundStatusOnDB,
};
