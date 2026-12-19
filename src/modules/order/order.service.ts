import { randomBytes } from "node:crypto";
import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import type { OrderStatus } from "../../../generated/prisma/enums";
import AppError from "../../errors/appError";
import { lockCartForUser, recalculateCartTotal } from "../cart/cart.service";
import { prisma } from "../../lib/prisma";
import {
  reserveOrderStockInTransaction,
  transitionOrderReservationInTransaction,
} from "../stockManagement/stockManagement.service";
import {
  ORDER_MAX_TOTAL,
  ORDER_STATUS_TRANSITIONS,
  ORDER_TRANSACTION_MAX_WAIT_MS,
  ORDER_TRANSACTION_TIMEOUT_MS,
} from "./order.consts";
import type {
  TCreateOrderRequest,
  TGetOrdersQuery,
  TGuestOrderLookupRequest,
  TGuestOrderRequest,
  TUpdateOrderRequest,
} from "./order.interface";

type Tx = Prisma.TransactionClient;

const orderDetailInclude = {
  items: { orderBy: { createdAt: "asc" } },
  shippingAddress: true,
  payment: {
    select: {
      id: true,
      method: true,
      status: true,
      amount: true,
      currency: true,
      createdAt: true,
    },
  },
  shipping: {
    select: {
      id: true,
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
  },
  refunds: {
    select: {
      id: true,
      refundNumber: true,
      amount: true,
      currency: true,
      status: true,
      processedAt: true,
      completedAt: true,
    },
  },
  couponUsages: {
    select: { id: true, couponCode: true, discountAmount: true, usedAt: true },
  },
  stockOperations: {
    where: { type: "RESERVATION" },
    select: { id: true, status: true, createdAt: true },
  },
} satisfies Prisma.OrdersInclude;

const requireUserId = (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};

const getActiveCustomer = async (tx: Tx, userId: string) => {
  const user = await tx.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, name: true, email: true, phone: true, role: true },
  });
  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  if (user.role !== "CUSTOMER") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only customer accounts can place orders.",
    );
  }
  return user;
};

const ensureOrderManager = async (tx: Tx, userId: string | undefined) => {
  const id = requireUserId(userId);
  const user = await tx.users.findFirst({
    where: { id, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!user) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage orders.");
  }
  return user.id;
};

const getActiveActor = async (userId: string | undefined) => {
  const id = requireUserId(userId);
  const actor = await prisma.users.findFirst({
    where: { id, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true },
  });
  if (!actor) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  }
  return actor;
};

const lockOrder = async (tx: Tx, id: string) => {
  const existing = await tx.orders.findUnique({
    where: { id },
    select: { id: true, status: true, updatedAt: true },
  });
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  }
  const locked = await tx.orders.updateMany({
    where: { id, updatedAt: existing.updatedAt },
    data: { status: existing.status },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Order changed concurrently. Please retry.",
    );
  }
  const order = await tx.orders.findUnique({ where: { id } });
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  }
  return order;
};

const getOrderById = async (id: string) => {
  const order = await prisma.orders.findUnique({
    where: { id },
    include: orderDetailInclude,
  });
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  }
  return order;
};

const getOrderByNumber = async (orderNumber: string) => {
  const order = await prisma.orders.findFirst({
    where: { orderNumber },
    include: orderDetailInclude,
  });
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  }
  return order;
};

const makeAddressSnapshot = async (
  tx: Tx,
  userId: string | undefined,
  payload: TCreateOrderRequest,
) => {
  if (!userId && payload.addressId) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Guest checkout requires an inline shipping address.",
    );
  }
  if (payload.addressId) {
    const ownerId = requireUserId(userId);
    const address = await tx.addresses.findFirst({
      where: { id: payload.addressId, userId: ownerId },
      select: {
        name: true,
        phone: true,
        addressLine: true,
        city: true,
        district: true,
        postalCode: true,
        country: true,
        landmark: true,
        deliveryInstructions: true,
      },
    });
    if (!address) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Saved address was not found for this customer.",
      );
    }
    return {
      ...address,
      postalCode: address.postalCode ?? "",
      landmark: address.landmark ?? "",
      deliveryInstructions: address.deliveryInstructions ?? null,
    };
  }
  if (!payload.shippingAddress) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "A delivery address is required.",
    );
  }
  return {
    ...payload.shippingAddress,
    deliveryInstructions: payload.shippingAddress.deliveryInstructions ?? null,
  };
};

const lockAndGetCoupon = async (tx: Tx, code: string) => {
  const existing = await tx.coupons.findFirst({
    where: { code: { equals: code, mode: "insensitive" } },
  });
  if (!existing) {
    throw new AppError(httpStatus.BAD_REQUEST, "Coupon code is not valid.");
  }
  const locked = await tx.coupons.updateMany({
    where: { id: existing.id, updatedAt: existing.updatedAt },
    data: { usedCount: existing.usedCount },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Coupon changed concurrently. Please retry.",
    );
  }
  const coupon = await tx.coupons.findUnique({
    where: { id: existing.id },
  });
  if (!coupon) {
    throw new AppError(httpStatus.BAD_REQUEST, "Coupon code is not valid.");
  }
  const now = new Date();
  if (
    coupon.status !== "ACTIVE" ||
    (coupon.startsAt && coupon.startsAt > now) ||
    (coupon.expiresAt && coupon.expiresAt < now)
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "This coupon is not currently available.",
    );
  }
  return coupon;
};

const calculateCouponDiscount = async (
  tx: Tx,
  userId: string | undefined,
  subtotal: Prisma.Decimal,
  code: string | undefined,
) => {
  if (!code) {
    return {
      coupon: null,
      discount: new Prisma.Decimal(0),
      nextUsedCount: null,
    };
  }

  const coupon = await lockAndGetCoupon(tx, code);
  if (coupon.minOrderAmount && subtotal.lessThan(coupon.minOrderAmount)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "The order does not meet this coupon's minimum amount.",
    );
  }
  const recordedUsageCount = await tx.couponUsages.count({
    where: { couponId: coupon.id },
  });
  const currentUsageCount = Math.max(coupon.usedCount ?? 0, recordedUsageCount);
  if (coupon.usageLimit !== null && currentUsageCount >= coupon.usageLimit) {
    throw new AppError(
      httpStatus.CONFLICT,
      "This coupon has reached its limit.",
    );
  }
  if (userId && coupon.usagePerUser !== null) {
    const usedByCustomer = await tx.couponUsages.count({
      where: { couponId: coupon.id, userId },
    });
    if (usedByCustomer >= coupon.usagePerUser) {
      throw new AppError(
        httpStatus.CONFLICT,
        "You have already reached this coupon's usage limit.",
      );
    }
  }
  if (userId && coupon.firstOrderOnly) {
    const previousOrder = await tx.orders.findFirst({
      where: {
        userId,
        status: { notIn: ["CANCELLED", "FAILED"] },
      },
      select: { id: true },
    });
    if (previousOrder) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "This coupon is only valid for a customer's first order.",
      );
    }
  }

  let discount =
    coupon.type === "PERCENTAGE" && subtotal.greaterThan(0)
      ? subtotal.mul(coupon.value).div(100)
      : coupon.type === "PERCENTAGE"
        ? new Prisma.Decimal(0)
        : new Prisma.Decimal(coupon.value);
  if (coupon.maxDiscount && discount.greaterThan(coupon.maxDiscount)) {
    discount = new Prisma.Decimal(coupon.maxDiscount);
  }
  if (discount.greaterThan(subtotal)) discount = subtotal;
  return {
    coupon,
    discount: discount.toDecimalPlaces(2),
    nextUsedCount: currentUsageCount + 1,
  };
};

const allocateItemDiscounts = (
  subtotals: readonly Prisma.Decimal[],
  discount: Prisma.Decimal,
  subtotal: Prisma.Decimal,
) => {
  if (subtotal.isZero()) {
    return subtotals.map(() => new Prisma.Decimal(0));
  }
  let remaining = discount;
  return subtotals.map((lineSubtotal, index) => {
    const allocated =
      index === subtotals.length - 1
        ? remaining
        : discount.mul(lineSubtotal).div(subtotal).toDecimalPlaces(2);
    const lineDiscount = allocated.greaterThan(remaining)
      ? remaining
      : allocated;
    remaining = remaining.minus(lineDiscount);
    return lineDiscount;
  });
};

const generateOrderNumber = async (tx: Tx) => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const orderNumber = `O${randomBytes(7).toString("hex").toUpperCase()}`;
    const existing = await tx.orders.findFirst({
      where: { orderNumber },
      select: { id: true },
    });
    if (!existing) return orderNumber;
  }
  throw new AppError(
    httpStatus.INTERNAL_SERVER_ERROR,
    "A unique order number could not be generated.",
  );
};

const releaseCouponUsage = async (tx: Tx, orderId: string) => {
  const usage = await tx.couponUsages.findUnique({
    where: { orderId },
    select: { id: true, couponId: true },
  });
  if (!usage) return;

  const existingCoupon = await tx.coupons.findUnique({
    where: { id: usage.couponId },
    select: { id: true, usedCount: true },
  });
  if (!existingCoupon) {
    await tx.couponUsages.delete({ where: { id: usage.id } });
    return;
  }
  const locked = await tx.coupons.updateMany({
    where: { id: existingCoupon.id },
    data: { usedCount: existingCoupon.usedCount },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Coupon changed concurrently. Please retry.",
    );
  }
  const coupon = await tx.coupons.findUnique({
    where: { id: existingCoupon.id },
    select: { id: true, usedCount: true },
  });
  const actualUsageCount = await tx.couponUsages.count({
    where: { couponId: usage.couponId },
  });
  await tx.couponUsages.delete({ where: { id: usage.id } });
  if (coupon) {
    await tx.coupons.update({
      where: { id: coupon.id },
      data: {
        usedCount: Math.max(
          0,
          Math.max(coupon.usedCount ?? 0, actualUsageCount) - 1,
        ),
      },
    });
  }
};

const applyStatusTransition = async (
  tx: Tx,
  order: Awaited<ReturnType<typeof lockOrder>>,
  performerId: string,
  nextStatus: OrderStatus,
) => {
  if (order.status === nextStatus) return order;
  if (!ORDER_STATUS_TRANSITIONS[order.status].includes(nextStatus)) {
    throw new AppError(
      httpStatus.CONFLICT,
      `Order cannot transition from ${order.status} to ${nextStatus}.`,
    );
  }

  const payment = await tx.payments.findUnique({
    where: { orderId: order.id },
    select: { method: true, status: true },
  });
  if (
    (nextStatus === "CANCELLED" || nextStatus === "FAILED") &&
    (payment?.status === "PAID" || payment?.status === "PARTIALLY_REFUNDED")
  ) {
    throw new AppError(
      httpStatus.CONFLICT,
      "A paid order cannot be cancelled or failed until a full refund is completed.",
    );
  }

  if (nextStatus === "PROCESSING") {
    if (payment && payment.method !== "CASH_ON" && payment.status !== "PAID") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Online payment must be verified before processing the order.",
      );
    }
    await transitionOrderReservationInTransaction(tx, {
      orderId: order.id,
      performedById: performerId,
      transition: "COMPLETED",
    });
  } else if (nextStatus === "CANCELLED" || nextStatus === "FAILED") {
    await releaseCouponUsage(tx, order.id);
    await transitionOrderReservationInTransaction(tx, {
      orderId: order.id,
      performedById: performerId,
      transition: "RELEASED",
    });
  }

  const updated = await tx.orders.update({
    where: { id: order.id },
    data: {
      status: nextStatus,
      ...(nextStatus === "CANCELLED" && { cancelledAt: new Date() }),
    },
  });
  if (
    (nextStatus === "CANCELLED" || nextStatus === "FAILED") &&
    payment &&
    (payment.status === "PENDING" || payment.status === "PROCESSING")
  ) {
    await tx.payments.update({
      where: { orderId: order.id },
      data: { status: nextStatus === "CANCELLED" ? "CANCELLED" : "FAILED" },
    });
  } else if (
    nextStatus === "DELIVERED" &&
    payment?.method === "CASH_ON" &&
    payment.status !== "PAID"
  ) {
    await tx.payments.update({
      where: { orderId: order.id },
      data: { status: "PAID" },
    });
  }
  if (
    nextStatus === "CONFIRMED" ||
    nextStatus === "SHIPPED" ||
    nextStatus === "OUT_FOR_DELIVERY" ||
    nextStatus === "DELIVERED" ||
    nextStatus === "CANCELLED" ||
    nextStatus === "FAILED" ||
    nextStatus === "RETURNED" ||
    nextStatus === "READY_TO_SHIP"
  ) {
    const shippingStatus =
      nextStatus === "SHIPPED"
        ? "IN_TRANSIT"
        : nextStatus === "OUT_FOR_DELIVERY"
          ? "OUT_FOR_DELIVERY"
          : nextStatus === "DELIVERED"
            ? "DELIVERED"
            : nextStatus === "CANCELLED" || nextStatus === "FAILED"
              ? "FAILED"
              : nextStatus === "RETURNED"
                ? "RETURNED"
                : "CONFIRMED";
    await tx.shippings.updateMany({
      where: { orderId: order.id },
      data: {
        status: shippingStatus,
        ...(nextStatus === "SHIPPED" && { shippingAt: new Date() }),
        ...(nextStatus === "DELIVERED" && { deliveredAt: new Date() }),
      },
    });
  }
  return updated;
};
const placeGuestOrderOnDB = async (payload: TGuestOrderRequest) => {
  return prisma.$transaction(
    async (tx) => {
      const checkoutVariantSelect = {
        id: true,
        sku: true,
        color: true,
        size: true,
        price: true,
        salePrice: true,
        image: true,
        status: true,
        isDeleted: true,
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            shortDescription: true,
            image: true,
            status: true,
            isDeleted: true,
            categoryProducts: {
              select: { category: { select: { name: true } } },
            },
          },
        },
      } satisfies Prisma.ProductVariantsSelect;

      if (!payload.items?.length) {
        throw new AppError(httpStatus.BAD_REQUEST, "Items are required.");
      }

      const variants = await tx.productVariants.findMany({
        where: { id: { in: payload.items.map((item) => item.variantId) } },
        select: checkoutVariantSelect,
      });
      const variantsById = new Map(variants.map((v) => [v.id, v]));

      const checkoutItems = payload.items.map((item) => {
        const variant = variantsById.get(item.variantId);
        if (!variant)
          throw new AppError(
            httpStatus.NOT_FOUND,
            `Variant ${item.variantId} not found.`,
          );
        return { variantId: item.variantId, quantity: item.quantity, variant };
      });

      for (const item of checkoutItems) {
        if (
          item.variant.status !== "ACTIVE" ||
          item.variant.isDeleted ||
          item.variant.product.status !== "ACTIVE" ||
          item.variant.product.isDeleted
        ) {
          throw new AppError(
            httpStatus.CONFLICT,
            `Product ${item.variant.sku} not available.`,
          );
        }
      }

      const subtotalByItem = checkoutItems.map((item) =>
        new Prisma.Decimal(item.variant.salePrice ?? item.variant.price).mul(
          item.quantity,
        ),
      );
      const subtotal = subtotalByItem.reduce(
        (a, b) => a.plus(b),
        new Prisma.Decimal(0),
      );

      const { coupon, discount, nextUsedCount } = await calculateCouponDiscount(
        tx,
        undefined,
        subtotal,
        payload.couponCode,
      );
      const itemDiscounts = allocateItemDiscounts(
        subtotalByItem,
        discount,
        subtotal,
      );
      const totalAmount = subtotal.minus(discount).toDecimalPlaces(2);

      const address = await makeAddressSnapshot(tx, undefined, payload);
      const orderNumber = await generateOrderNumber(tx);
      const order = await tx.orders.create({
        data: {
          orderNumber,
          customerName: payload.customerName,
          customerEmail: payload.customerEmail,
          customerPhone: payload.customerPhone,
          status: "PENDING",
          subtotal,
          discountAmount: discount,
          shippingCost: new Prisma.Decimal(0),
          taxAmount: new Prisma.Decimal(0),
          totalAmount,
          ...(payload.customerNote !== undefined &&
            payload.customerNote !== null && {
              customerNote: payload.customerNote,
            }),
        },
      });

      await tx.orderAddresses.create({
        data: { orderId: order.id, ...address },
      });
      await tx.shippings.create({
        data: { orderId: order.id, status: "PENDING" },
      });
      await tx.payments.create({
        data: {
          orderId: order.id,
          method: payload.paymentMethod,
          status: "PENDING",
          amount: totalAmount,
          currency: "BDT",
          gatewayInfo: {},
        },
      });
      await tx.orderItems.createMany({
        data: checkoutItems.map((item, index) => {
          const itemDiscount = itemDiscounts[index] ?? new Prisma.Decimal(0);
          return {
            orderId: order.id,
            variantId: item.variant.id,
            description: item.variant.product.shortDescription,
            categories: item.variant.product.categoryProducts
              .map((c) => c.category.name)
              .join(", "),
            productName: item.variant.product.name,
            productSlug: item.variant.product.slug,
            productImage: item.variant.image || item.variant.product.image,
            sku: item.variant.sku,
            variantName: [item.variant.color, item.variant.size]
              .filter(Boolean)
              .join(" / "),
            quantity: item.quantity,
            unitPrice: new Prisma.Decimal(
              item.variant.salePrice ?? item.variant.price,
            ),
            discountAmount: itemDiscount,
            totalPrice: subtotalByItem[index]!.minus(itemDiscount),
          };
        }),
      });

      if (coupon) {
        await tx.couponUsages.create({
          data: {
            couponId: coupon.id,
            orderId: order.id,
            usedAt: new Date(),
            couponCode: coupon.code,
            discountAmount: discount,
          },
        });
        await tx.coupons.update({
          where: { id: coupon.id },
          data: { usedCount: nextUsedCount ?? 1 },
        });
      }

      await reserveOrderStockInTransaction(tx, {
        orderId: order.id,
        items: checkoutItems.map((i) => ({
          variantId: i.variantId,
          quantity: i.quantity,
        })),
      });

      return getOrderByIdInTransaction(tx, order.id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS,
    },
  );
};

const placeOrderOnDB = async (
  userId: string | undefined,
  payload: TCreateOrderRequest,
) => {
  const ownerId = requireUserId(userId);

  return prisma.$transaction(
    async (tx) => {
      const user = await getActiveCustomer(tx, ownerId);
      const cartId = await lockCartForUser(tx, ownerId);
      if (payload.source === "CART" && !cartId) {
        throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
      }

      const checkoutVariantSelect = {
        id: true,
        sku: true,
        color: true,
        size: true,
        price: true,
        salePrice: true,
        image: true,
        status: true,
        isDeleted: true,
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            shortDescription: true,
            image: true,
            status: true,
            isDeleted: true,
            categoryProducts: {
              select: { category: { select: { name: true } } },
            },
          },
        },
      } satisfies Prisma.ProductVariantsSelect;

      let checkoutItems: Array<{
        variantId: string;
        quantity: number;
        variant: Prisma.ProductVariantsGetPayload<{
          select: typeof checkoutVariantSelect;
        }>;
      }>;

      if (payload.source === "CART") {
        if (!cartId) {
          throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
        }
        checkoutItems = await tx.cartItems.findMany({
          where: { cartId },
          orderBy: { variantId: "asc" },
          select: {
            variantId: true,
            quantity: true,
            variant: { select: checkoutVariantSelect },
          },
        });
      } else {
        if (!payload.items?.length) {
          throw new AppError(
            httpStatus.BAD_REQUEST,
            "At least one checkout item is required.",
          );
        }
        const variants = await tx.productVariants.findMany({
          where: { id: { in: payload.items.map((item) => item.variantId) } },
          select: checkoutVariantSelect,
        });
        const variantsById = new Map(
          variants.map((variant) => [variant.id, variant]),
        );
        checkoutItems = payload.items.map((item) => {
          const variant = variantsById.get(item.variantId);
          if (!variant) {
            throw new AppError(
              httpStatus.NOT_FOUND,
              `Product variant ${item.variantId} was not found.`,
            );
          }
          return {
            variantId: item.variantId,
            quantity: item.quantity,
            variant,
          };
        });
      }

      if (!checkoutItems.length) {
        throw new AppError(httpStatus.CONFLICT, "Your cart is empty.");
      }

      for (const item of checkoutItems) {
        if (
          item.variant.status !== "ACTIVE" ||
          item.variant.isDeleted ||
          item.variant.product.status !== "ACTIVE" ||
          item.variant.product.isDeleted
        ) {
          throw new AppError(
            httpStatus.CONFLICT,
            `Product variant ${item.variant.sku} is no longer available.`,
          );
        }
        if (item.quantity <= 0) {
          throw new AppError(
            httpStatus.CONFLICT,
            `Cart quantity for ${item.variant.sku} is invalid.`,
          );
        }
        if (
          new Prisma.Decimal(
            item.variant.salePrice ?? item.variant.price,
          ).isNegative()
        ) {
          throw new AppError(
            httpStatus.CONFLICT,
            `Product variant ${item.variant.sku} has an invalid price.`,
          );
        }
      }

      const subtotalByItem = checkoutItems.map((item) =>
        new Prisma.Decimal(item.variant.salePrice ?? item.variant.price).mul(
          item.quantity,
        ),
      );
      const subtotal = subtotalByItem.reduce(
        (total, line) => total.plus(line),
        new Prisma.Decimal(0),
      );
      if (subtotal.lessThan(0) || subtotal.greaterThan(ORDER_MAX_TOTAL)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Order subtotal exceeds the supported amount.",
        );
      }

      const { coupon, discount, nextUsedCount } = await calculateCouponDiscount(
        tx,
        ownerId,
        subtotal,
        payload.couponCode,
      );
      const itemDiscounts = allocateItemDiscounts(
        subtotalByItem,
        discount,
        subtotal,
      );
      const shippingCost = new Prisma.Decimal(0);
      const taxAmount = new Prisma.Decimal(0);
      const totalAmount = subtotal
        .minus(discount)
        .plus(shippingCost)
        .plus(taxAmount)
        .toDecimalPlaces(2);
      if (totalAmount.greaterThan(ORDER_MAX_TOTAL)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Order total exceeds the supported amount.",
        );
      }

      const address = await makeAddressSnapshot(tx, ownerId, payload);
      const orderNumber = await generateOrderNumber(tx);
      const order = await tx.orders.create({
        data: {
          orderNumber,
          userId: user.id,
          customerName: user.name,
          customerEmail: user.email,
          customerPhone: user.phone?.trim() || address.phone,
          status: "PENDING",
          subtotal,
          discountAmount: discount,
          shippingCost,
          taxAmount,
          totalAmount,
          ...(payload.customerNote !== undefined && {
            customerNote: payload.customerNote,
          }),
        },
      });

      await tx.orderAddresses.create({
        data: { orderId: order.id, ...address },
      });
      await tx.shippings.create({
        data: { orderId: order.id, status: "PENDING" },
      });
      await tx.payments.create({
        data: {
          orderId: order.id,
          method: payload.paymentMethod,
          status: "PENDING",
          amount: totalAmount,
          currency: "BDT",
          gatewayInfo: {},
        },
      });

      await tx.orderItems.createMany({
        data: checkoutItems.map((item, index) => {
          const variant = item.variant;
          const product = variant.product;
          const variantName =
            [variant.color, variant.size].filter(Boolean).join(" / ") ||
            variant.sku;
          const categories = product.categoryProducts
            .map(({ category }) => category.name)
            .join(", ");
          const itemDiscount = itemDiscounts[index] ?? new Prisma.Decimal(0);
          return {
            orderId: order.id,
            variantId: variant.id,
            description: product.shortDescription,
            categories,
            productName: product.name,
            productSlug: product.slug,
            productImage: variant.image || product.image,
            sku: variant.sku,
            variantName: variantName.slice(0, 100),
            quantity: item.quantity,
            unitPrice: new Prisma.Decimal(variant.salePrice ?? variant.price),
            discountAmount: itemDiscount,
            totalPrice: subtotalByItem[index]!.minus(itemDiscount),
          };
        }),
      });

      if (coupon) {
        await tx.couponUsages.create({
          data: {
            couponId: coupon.id,
            userId: ownerId,
            orderId: order.id,
            usedAt: new Date(),
            couponCode: coupon.code,
            discountAmount: discount,
          },
        });
        await tx.coupons.update({
          where: { id: coupon.id },
          data: { usedCount: nextUsedCount ?? 1 },
        });
      }

      await reserveOrderStockInTransaction(tx, {
        orderId: order.id,
        performedById: ownerId,
        items: checkoutItems.map(({ variantId, quantity }) => ({
          variantId,
          quantity,
        })),
      });

      if (payload.source === "CART" && cartId) {
        await tx.cartItems.deleteMany({ where: { cartId } });
        await tx.carts.update({
          where: { id: cartId },
          data: { totalAmount: new Prisma.Decimal(0) },
        });
      } else if (payload.source === "CHECKOUT" && cartId) {
        const purchasedQuantities = new Map(
          checkoutItems.map((item) => [item.variantId, item.quantity]),
        );
        const selectedCartItems = await tx.cartItems.findMany({
          where: {
            cartId,
            variantId: { in: checkoutItems.map((item) => item.variantId) },
          },
          select: { id: true, variantId: true, quantity: true },
        });
        const cartItemIdsToDelete: string[] = [];
        const cartItemUpdates: Array<{ id: string; quantity: number }> = [];
        for (const cartItem of selectedCartItems) {
          const purchasedQuantity = purchasedQuantities.get(cartItem.variantId);
          if (purchasedQuantity === undefined) continue;
          const remainingQuantity = cartItem.quantity - purchasedQuantity;
          if (remainingQuantity > 0) {
            cartItemUpdates.push({
              id: cartItem.id,
              quantity: remainingQuantity,
            });
          } else {
            cartItemIdsToDelete.push(cartItem.id);
          }
        }
        if (cartItemIdsToDelete.length) {
          await tx.cartItems.deleteMany({
            where: { id: { in: cartItemIdsToDelete } },
          });
        }
        for (const item of cartItemUpdates) {
          await tx.cartItems.update({
            where: { id: item.id },
            data: { quantity: item.quantity },
          });
        }
        await recalculateCartTotal(tx, cartId);
      }

      return getOrderByIdInTransaction(tx, order.id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS,
    },
  );
};

const getOrderByIdInTransaction = (tx: Tx, id: string) =>
  tx.orders.findUniqueOrThrow({
    where: { id },
    include: orderDetailInclude,
  });

const listOrders = async (
  query: TGetOrdersQuery,
  userId?: string,
  ownOrdersOnly = false,
) => {
  const where: Prisma.OrdersWhereInput = {
    ...(ownOrdersOnly && userId ? { userId } : {}),
    ...(query.userId && !ownOrdersOnly ? { userId: query.userId } : {}),
    ...(query.status && { status: query.status }),
    ...(query.searchTerm && {
      OR: [
        {
          orderNumber: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          customerName: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          customerEmail: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
        {
          customerPhone: {
            contains: query.searchTerm,
            mode: "insensitive",
          },
        },
      ],
    }),
    ...(query.createdAtFrom || query.createdAtTo
      ? {
          createdAt: {
            ...(query.createdAtFrom && { gte: new Date(query.createdAtFrom) }),
            ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
          },
        }
      : {}),
  };

  const [result, total] = await Promise.all([
    prisma.orders.findMany({
      where,
      include: orderDetailInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.orders.count({ where }),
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

const getMyOrdersFromDB = async (
  userId: string | undefined,
  query: TGetOrdersQuery,
) => listOrders(query, requireUserId(userId), true);

const getAllOrdersFromDB = async (query: TGetOrdersQuery) => listOrders(query);

const getMyOrderDetailsFromDB = async (
  userId: string | undefined,
  id: string,
) => {
  const order = await prisma.orders.findFirst({
    where: { id, userId: requireUserId(userId) },
    include: orderDetailInclude,
  });
  if (!order) throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  return order;
};

const getMyOrderByNumberFromDB = async (
  userId: string | undefined,
  orderNumber: string,
) => {
  const order = await prisma.orders.findFirst({
    where: { orderNumber, userId: requireUserId(userId) },
    include: orderDetailInclude,
  });
  if (!order) throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  return order;
};

const getGuestOrderDetailsFromDB = async (
  payload: TGuestOrderLookupRequest,
) => {
  const order = await prisma.orders.findFirst({
    where: {
      userId: null,
      orderNumber: payload.orderNumber,
      customerEmail: {
        equals: payload.customerEmail,
        mode: "insensitive",
      },
    },
    include: orderDetailInclude,
  });
  if (!order) {
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  }
  return order;
};

const getOrderDetailsFromDB = (id: string) => getOrderById(id);
const getOrderByNumberFromDB = (orderNumber: string) =>
  getOrderByNumber(orderNumber);

const getOrderDetailsForActorFromDB = async (
  userId: string | undefined,
  id: string,
) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return getMyOrderDetailsFromDB(actor.id, id);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return getOrderDetailsFromDB(id);
  }
  throw new AppError(httpStatus.FORBIDDEN, "You cannot access this order.");
};

const getOrderByNumberForActorFromDB = async (
  userId: string | undefined,
  orderNumber: string,
) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return getMyOrderByNumberFromDB(actor.id, orderNumber);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return getOrderByNumberFromDB(orderNumber);
  }
  throw new AppError(httpStatus.FORBIDDEN, "You cannot access this order.");
};

const updateOrderOnDB = async (
  userId: string | undefined,
  id: string,
  payload: TUpdateOrderRequest,
) => {
  const performerId = requireUserId(userId);
  return prisma.$transaction(async (tx) => {
    await ensureOrderManager(tx, performerId);
    const order = await lockOrder(tx, id);
    if (order.status !== "PENDING" && order.status !== "CONFIRMED") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Order information can only be updated before processing.",
      );
    }
    await tx.orders.update({
      where: { id },
      data: {
        ...(payload.customerName !== undefined && {
          customerName: payload.customerName,
        }),
        ...(payload.customerEmail !== undefined && {
          customerEmail: payload.customerEmail,
        }),
        ...(payload.customerPhone !== undefined && {
          customerPhone: payload.customerPhone,
        }),
        ...(payload.customerNote !== undefined && {
          customerNote: payload.customerNote,
        }),
        ...(payload.adminNote !== undefined && {
          adminNote: payload.adminNote,
        }),
      },
    });
    return getOrderByIdInTransaction(tx, id);
  });
};

const updateOrderStatusOnDB = async (
  userId: string | undefined,
  id: string,
  status: OrderStatus,
) => {
  const performerId = requireUserId(userId);
  return prisma.$transaction(
    async (tx) => {
      await ensureOrderManager(tx, performerId);
      const order = await lockOrder(tx, id);
      await applyStatusTransition(tx, order, performerId, status);
      return getOrderByIdInTransaction(tx, id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS,
    },
  );
};

const confirmOrderOnDB = (userId: string | undefined, id: string) =>
  updateOrderStatusOnDB(userId, id, "CONFIRMED");

const cancelMyOrderOnDB = async (userId: string | undefined, id: string) => {
  const ownerId = requireUserId(userId);
  return prisma.$transaction(
    async (tx) => {
      const order = await lockOrder(tx, id);
      if (order.userId !== ownerId) {
        throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
      }
      await applyStatusTransition(tx, order, ownerId, "CANCELLED");
      return getOrderByIdInTransaction(tx, id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS,
    },
  );
};

const cancelOrderOnDB = async (userId: string | undefined, id: string) =>
  updateOrderStatusOnDB(userId, id, "CANCELLED");

const cancelOrderForActorOnDB = async (
  userId: string | undefined,
  id: string,
) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return cancelMyOrderOnDB(actor.id, id);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return cancelOrderOnDB(actor.id, id);
  }
  throw new AppError(httpStatus.FORBIDDEN, "You cannot cancel this order.");
};

const deleteOrderFromDB = async (userId: string | undefined, id: string) => {
  const performerId = requireUserId(userId);
  return prisma.$transaction(async (tx) => {
    await ensureOrderManager(tx, performerId);
    const order = await lockOrder(tx, id);
    const [
      itemCount,
      stockOperationCount,
      paymentCount,
      shippingCount,
      refundCount,
      couponUsageCount,
    ] = await Promise.all([
      tx.orderItems.count({ where: { orderId: id } }),
      tx.stockOperations.count({ where: { orderId: id } }),
      tx.payments.count({ where: { orderId: id } }),
      tx.shippings.count({ where: { orderId: id } }),
      tx.refunds.count({ where: { orderId: id } }),
      tx.couponUsages.count({ where: { orderId: id } }),
    ]);
    if (
      order.status !== "PENDING" ||
      itemCount > 0 ||
      stockOperationCount > 0
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Placed or processed orders cannot be deleted; cancel the order instead.",
      );
    }
    if (
      paymentCount > 0 ||
      shippingCount > 0 ||
      refundCount > 0 ||
      couponUsageCount > 0
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Orders with payment, shipping, refund, or coupon history cannot be deleted.",
      );
    }
    await tx.orders.delete({ where: { id } });
    return { id, deleted: true };
  });
};

export const OrderServices = {
  placeGuestOrderOnDB,
  placeOrderOnDB,
  getGuestOrderDetailsFromDB,
  getMyOrdersFromDB,
  getMyOrderDetailsFromDB,
  getMyOrderByNumberFromDB,
  cancelMyOrderOnDB,
  getAllOrdersFromDB,
  getOrderDetailsFromDB,
  getOrderByNumberFromDB,
  getOrderDetailsForActorFromDB,
  getOrderByNumberForActorFromDB,
  updateOrderOnDB,
  updateOrderStatusOnDB,
  confirmOrderOnDB,
  cancelOrderOnDB,
  cancelOrderForActorOnDB,
  deleteOrderFromDB,
};
