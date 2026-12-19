import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TGetShippingsQuery,
  TUpdateShippingRequest,
  TUpdateShippingStatusRequest,
} from "./shipping.interface";
import { SHIPPING_STATUS_TRANSITIONS } from "./shipping.consts";

const requireManager = async (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const actor = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!actor || (actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN")) {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage shipments.");
  }
  return actor.id;
};

const getMyShippingByOrderIdFromDB = async (
  userId: string | undefined,
  orderId: string,
) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  const shipping = await prisma.shippings.findFirst({
    where: { orderId, order: { is: { userId } }, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } },
    },
  });
  if (!shipping) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
  }
  return shipping;
};

const getAllShippingsFromDB = async (query: TGetShippingsQuery) => {
  const where: Prisma.ShippingsWhereInput = {
    isDeleted: false,
    ...(query.status && { status: query.status }),
    ...(query.orderId && { orderId: query.orderId }),
    ...(query.trackingNumber && {
      trackingNumber: {
        contains: query.trackingNumber,
        mode: "insensitive",
      },
    }),
    ...(query.courierName && {
      courierName: {
        contains: query.courierName,
        mode: "insensitive",
      },
    }),
    ...(query.searchTerm && {
      OR: [
        {
          trackingNumber: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          consignmentId: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          courierName: {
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
    prisma.shippings.findMany({
      where,
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            status: true,
            customerName: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.shippings.count({ where }),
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

const getShippingByIdFromDB = async (id: string) => {
  const result = await prisma.shippings.findFirst({
    where: { id, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } },
    },
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
  }
  return result;
};

const getShippingByOrderIdFromDB = async (orderId: string) => {
  const result = await prisma.shippings.findFirst({
    where: { orderId, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } },
    },
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
  }
  return result;
};

const trackShipmentFromDB = async (trackingNumber: string) => {
  const result = await prisma.shippings.findFirst({
    where: { trackingNumber, isDeleted: false },
    select: {
      courierName: true,
      courierService: true,
      trackingNumber: true,
      status: true,
      estimatedDelivery: true,
      shippingAt: true,
      deliveredAt: true,
      trackingUrl: true,
      deliveryNote: true,
    },
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
  }
  return result;
};

const updateShippingOnDB = async (
  userId: string | undefined,
  id: string,
  payload: TUpdateShippingRequest,
) => {
  await requireManager(userId);
  const shipping = await prisma.shippings.findFirst({
    where: { id, isDeleted: false },
    select: { id: true },
  });
  if (!shipping) {
    throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
  }
  return prisma.shippings.update({
    where: { id },
    data: {
      ...(payload.courierName !== undefined && {
        courierName: payload.courierName,
      }),
      ...(payload.courierService !== undefined && {
        courierService: payload.courierService,
      }),
      ...(payload.trackingNumber !== undefined && {
        trackingNumber: payload.trackingNumber,
      }),
      ...(payload.consignmentId !== undefined && {
        consignmentId: payload.consignmentId,
      }),
      ...(payload.trackingUrl !== undefined && {
        trackingUrl: payload.trackingUrl,
      }),
      ...(payload.estimatedDelivery !== undefined && {
        estimatedDelivery: payload.estimatedDelivery
          ? new Date(payload.estimatedDelivery)
          : null,
      }),
    },
  });
};

const updateShippingStatusOnDB = async (
  userId: string | undefined,
  id: string,
  status: TUpdateShippingStatusRequest["status"],
  deliveryNote?: TUpdateShippingStatusRequest["deliveryNote"],
) =>
  prisma.$transaction(async (tx) => {
    await requireManager(userId);
    const shipping = await tx.shippings.findFirst({
      where: { id, isDeleted: false },
    });
    if (!shipping) {
      throw new AppError(httpStatus.NOT_FOUND, "Shipment not found.");
    }
    if (shipping.status !== status) {
      const allowedTransitions: readonly string[] =
        SHIPPING_STATUS_TRANSITIONS[shipping.status];
      if (!allowedTransitions.includes(status)) {
        throw new AppError(
          httpStatus.CONFLICT,
          `Shipment cannot transition from ${shipping.status} to ${status}.`,
        );
      }
    }
    const order = await tx.orders.findUnique({
      where: { id: shipping.orderId },
      select: { status: true },
    });
    if (!order) {
      throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
    }
    if (
      status === "PICKED_UP" &&
      order.status !== "READY_TO_SHIP"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "The order must be ready to ship before courier pickup.",
      );
    }
    if (
      status === "OUT_FOR_DELIVERY" &&
      order.status !== "SHIPPED"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "The order must be shipped before it is out for delivery.",
      );
    }
    if (
      status === "DELIVERED" &&
      order.status !== "OUT_FOR_DELIVERY"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "The order must be out for delivery before delivery completion.",
      );
    }
    if (
      (status === "FAILED" && order.status !== "FAILED") ||
      (status === "RETURNED" && order.status !== "RETURNED")
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Update the order lifecycle before finalizing this shipment status.",
      );
    }
    const updated = await tx.shippings.update({
      where: { id },
      data: {
        status,
        ...(deliveryNote !== undefined && { deliveryNote }),
        ...(status === "IN_TRANSIT" &&
          shipping.shippingAt === null && { shippingAt: new Date() }),
        ...(status === "DELIVERED" && { deliveredAt: new Date() }),
      },
    });
    if (status === "DELIVERED") {
      await tx.orders.update({
        where: { id: shipping.orderId },
        data: { status: "DELIVERED" },
      });
    } else if (status === "OUT_FOR_DELIVERY") {
      await tx.orders.update({
        where: { id: shipping.orderId },
        data: { status: "OUT_FOR_DELIVERY" },
      });
    } else if (status === "IN_TRANSIT") {
      if (order.status === "READY_TO_SHIP") {
        await tx.orders.update({
          where: { id: shipping.orderId },
          data: { status: "SHIPPED" },
        });
      }
    }
    if (status === "DELIVERED") {
      const payment = await tx.payments.findUnique({
        where: { orderId: shipping.orderId },
        select: { method: true, status: true },
      });
      if (
        payment?.method === "CASH_ON" &&
        payment.status !== "PAID"
      ) {
        await tx.payments.update({
          where: { orderId: shipping.orderId },
          data: { status: "PAID" },
        });
      }
    }
    return updated;
  });

export const ShippingServices = {
  getMyShippingByOrderIdFromDB,
  getAllShippingsFromDB,
  getShippingByIdFromDB,
  getShippingByOrderIdFromDB,
  trackShipmentFromDB,
  updateShippingOnDB,
  updateShippingStatusOnDB,
};
