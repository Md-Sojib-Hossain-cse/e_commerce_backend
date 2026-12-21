import { randomBytes } from "node:crypto";
import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TCreateRefundRequest,
  TGetRefundsQuery,
  TRefundStatsQuery,
  TUpdateRefundRequest,
} from "./refund.interface";
import {
  REFUND_MAX_AMOUNT,
  REFUND_NUMBER_LENGTH,
  REFUND_NUMBER_PREFIX,
  REFUND_TRANSITIONS,
} from "./refund.consts";

const refundSelect = {
  id: true,
  orderId: true,
  paymentId: true,
  refundNumber: true,
  amount: true,
  currency: true,
  description: true,
  status: true,
  gatewayRefundId: true,
  transactionReference: true,
  processedBy: true,
  requestedBy: true,
  processedAt: true,
  completedAt: true,
  createdAt: true,
  updatedAt: true,
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      totalAmount: true,
    },
  },
  payment: {
    select: {
      id: true,
      status: true,
      amount: true,
      currency: true,
      method: true,
    },
  },
} satisfies Prisma.RefundsSelect;

const requireUser = async (
  userId: string | undefined,
  db: typeof prisma | Prisma.TransactionClient = prisma,
) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await db.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  return user;
};

const requireManager = async (
  userId: string | undefined,
  db: typeof prisma | Prisma.TransactionClient = prisma,
) => {
  const user = await requireUser(userId, db);
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage refunds.");
  }
  return user.id;
};

const makeRefundNumber = () =>
  `${REFUND_NUMBER_PREFIX}${randomBytes(7)
    .toString("hex")
    .toUpperCase()
    .slice(0, REFUND_NUMBER_LENGTH)}`;

const createRefundRequestOnDB = async (
  userId: string | undefined,
  orderId: string,
  payload: TCreateRefundRequest,
) => {
  const customerId = (await requireUser(userId)).id;
  try {
    return await prisma.$transaction(async (tx) => {
      const order = await tx.orders.findFirst({
        where: { id: orderId, userId: customerId, isDeleted: false },
        select: {
          id: true,
          payment: {
            select: {
              id: true,
              status: true,
              amount: true,
              currency: true,
              updatedAt: true,
            },
          },
        },
      });
      if (!order) {
        throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
      }
      const payment = order.payment;
      if (!payment) {
        throw new AppError(
          httpStatus.CONFLICT,
          "A refund requires a recorded payment.",
        );
      }
      const locked = await tx.payments.updateMany({
        where: { id: payment.id, updatedAt: payment.updatedAt },
        data: { status: payment.status },
      });
      if (locked.count !== 1) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Payment changed concurrently. Please retry.",
        );
      }
      const currentPayment = await tx.payments.findUnique({
        where: { id: payment.id },
      });
      if (!currentPayment) {
        throw new AppError(httpStatus.NOT_FOUND, "Payment not found.");
      }
      if (currentPayment.status !== "PAID") {
        throw new AppError(
          httpStatus.CONFLICT,
          "Only a fully paid order can receive a refund request.",
        );
      }
      const existing = await tx.refunds.findUnique({
        where: { orderId },
        select: { id: true },
      });
      if (existing) {
        throw new AppError(
          httpStatus.CONFLICT,
          "A refund request already exists for this order.",
        );
      }
      const refundAmount = new Prisma.Decimal(
        payload.amount ?? currentPayment.amount,
      );
      if (
        refundAmount.lessThanOrEqualTo(0) ||
        refundAmount.greaterThan(REFUND_MAX_AMOUNT) ||
        refundAmount.greaterThan(currentPayment.amount)
      ) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Refund amount must be positive and no greater than the original payment.",
        );
      }
      return tx.refunds.create({
        data: {
          orderId,
          paymentId: currentPayment.id,
          refundNumber: makeRefundNumber(),
          amount: refundAmount,
          currency: currentPayment.currency,
          ...(payload.description !== undefined && {
            description: payload.description,
          }),
          status: "PENDING",
          requestedBy: customerId,
        },
        select: refundSelect,
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A refund request already exists for this order or payment.",
      );
    }
    throw error;
  }
};

const getRefundsFromDB = async (query: TGetRefundsQuery) => {
  const and: Prisma.RefundsWhereInput[] = [{ isDeleted: false }];
  if (query.status) and.push({ status: query.status });
  if (query.orderId) and.push({ orderId: query.orderId });
  if (query.userId) {
    and.push({
      OR: [
        { requestedBy: query.userId },
        { order: { is: { userId: query.userId } } },
      ],
    });
  }
  if (query.searchTerm) {
    and.push({
      OR: [
        { refundNumber: { contains: query.searchTerm, mode: "insensitive" } },
        { description: { contains: query.searchTerm, mode: "insensitive" } },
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
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    and.push({
      createdAt: {
        ...(query.createdAtFrom && { gte: new Date(query.createdAtFrom) }),
        ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
      },
    });
  }
  const where: Prisma.RefundsWhereInput = { AND: and };
  const [result, total] = await Promise.all([
    prisma.refunds.findMany({
      where,
      select: refundSelect,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.refunds.count({ where }),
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

const getMyRefundsFromDB = async (
  userId: string | undefined,
  query: TGetRefundsQuery,
) => {
  const customerId = (await requireUser(userId)).id;
  const filters = await getRefundsFromDB({
    ...query,
    userId: customerId,
  });
  return filters;
};

const getRefundByIdFromDB = async (
  userId: string | undefined,
  refundId: string,
) => {
  const actor = await requireUser(userId);
  const refund = await prisma.refunds.findFirst({
    where: { id: refundId, isDeleted: false },
    select: refundSelect,
  });
  if (!refund) {
    throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
  }
  if (
    actor.role !== "ADMIN" &&
    actor.role !== "SUPER_ADMIN" &&
    refund.requestedBy !== actor.id &&
    refund.order.userId !== actor.id
  ) {
    throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
  }
  return refund;
};

const getRefundsByOrderIdFromDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  const actor = await requireUser(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const refund = await prisma.refunds.findFirst({
    where: {
      orderId,
      isDeleted: false,
      ...(!isManager && {
        OR: [{ requestedBy: actor.id }, { order: { is: { userId: actor.id } } }],
      }),
    },
    select: refundSelect,
  });
  if (!refund) {
    throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
  }
  return refund;
};

const getRefundsByUserIdFromDB = async (
  userId: string | undefined,
  customerId: string,
  query: TGetRefundsQuery,
) => {
  await requireManager(userId);
  return getRefundsFromDB({ ...query, userId: customerId });
};

const updateRefundOnDB = async (
  userId: string | undefined,
  refundId: string,
  payload: TUpdateRefundRequest,
) =>
  prisma.$transaction(async (tx) => {
    const customerId = (await requireUser(userId, tx)).id;
    const refund = await tx.refunds.findFirst({
      where: {
        id: refundId,
        isDeleted: false,
        status: "PENDING",
        OR: [
          { requestedBy: customerId },
          { order: { is: { userId: customerId } } },
        ],
      },
      select: { id: true, updatedAt: true },
    });
    if (!refund) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Pending refund request not found.",
      );
    }
    const locked = await tx.refunds.updateMany({
      where: {
        id: refund.id,
        status: "PENDING",
        updatedAt: refund.updatedAt,
        isDeleted: false,
      },
      data: { status: "PENDING" },
    });
    if (locked.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Refund changed concurrently. Please retry.",
      );
    }
    return tx.refunds.update({
      where: { id: refund.id },
      data: { description: payload.description },
      select: refundSelect,
    });
  });

const transitionRefundOnDB = async (
  userId: string | undefined,
  refundId: string,
  status: "APPROVED" | "REJECTED" | "PROCESSING" | "FAILED",
) =>
  prisma.$transaction(async (tx) => {
    const managerId = await requireManager(userId, tx);
    const existing = await tx.refunds.findFirst({
      where: { id: refundId, isDeleted: false },
      select: { id: true, status: true, updatedAt: true },
    });
    if (!existing) {
      throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
    }
    const locked = await tx.refunds.updateMany({
      where: { id: refundId, updatedAt: existing.updatedAt, isDeleted: false },
      data: { status: existing.status },
    });
    if (locked.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Refund changed concurrently. Please retry.",
      );
    }
    const refund = await tx.refunds.findFirst({
      where: { id: refundId, isDeleted: false },
      select: { id: true, status: true, processedAt: true },
    });
    if (!refund) {
      throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
    }
    const transitions: readonly string[] = REFUND_TRANSITIONS[refund.status];
    if (!transitions.includes(status)) {
      throw new AppError(
        httpStatus.CONFLICT,
        `Refund cannot transition from ${refund.status} to ${status}.`,
      );
    }
    return tx.refunds.update({
      where: { id: refundId },
      data: {
        status,
        ...(status === "PROCESSING" && {
          processedBy: managerId,
          processedAt: new Date(),
        }),
      },
      select: refundSelect,
    });
  });

const cancelMyRefundOnDB = async (
  userId: string | undefined,
  refundId: string,
) =>
  prisma.$transaction(async (tx) => {
    const customerId = (await requireUser(userId, tx)).id;
    const existing = await tx.refunds.findFirst({
      where: {
        id: refundId,
        isDeleted: false,
        OR: [
          { requestedBy: customerId },
          { order: { is: { userId: customerId } } },
        ],
      },
      select: { id: true, status: true, updatedAt: true },
    });
    if (!existing) {
      throw new AppError(httpStatus.NOT_FOUND, "Refund not found.");
    }
    if (existing.status !== "PENDING") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Only a pending refund request can be cancelled.",
      );
    }
    const updated = await tx.refunds.updateMany({
      where: {
        id: refundId,
        status: "PENDING",
        updatedAt: existing.updatedAt,
        isDeleted: false,
      },
      data: { status: "CANCELLED" },
    });
    if (updated.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Refund changed concurrently. Please retry.",
      );
    }
    return tx.refunds.findUniqueOrThrow({
      where: { id: refundId },
      select: refundSelect,
    });
  });

const getRefundStatsFromDB = async (
  userId: string | undefined,
  query: TRefundStatsQuery,
) => {
  await requireManager(userId);
  const where: Prisma.RefundsWhereInput = {
    isDeleted: false,
    ...(query.createdAtFrom || query.createdAtTo
      ? {
          createdAt: {
            ...(query.createdAtFrom && {
              gte: new Date(query.createdAtFrom),
            }),
            ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
          },
        }
      : {}),
  };
  const [total, byStatus, amount] = await Promise.all([
    prisma.refunds.count({ where }),
    prisma.refunds.groupBy({
      by: ["status"],
      where,
      _count: { _all: true },
      _sum: { amount: true },
    }),
    prisma.refunds.aggregate({
      where: { ...where, status: "COMPLETED" },
      _sum: { amount: true },
    }),
  ]);
  return {
    total,
    completedAmount: amount._sum.amount ?? new Prisma.Decimal(0),
    byStatus: byStatus.map((row) => ({
      status: row.status,
      count: row._count._all,
      amount: row._sum.amount ?? new Prisma.Decimal(0),
    })),
  };
};

export const RefundServices = {
  createRefundRequestOnDB,
  getRefundsFromDB,
  getMyRefundsFromDB,
  getRefundByIdFromDB,
  getRefundsByOrderIdFromDB,
  getRefundsByUserIdFromDB,
  updateRefundOnDB,
  transitionRefundOnDB,
  cancelMyRefundOnDB,
  getRefundStatsFromDB,
};
