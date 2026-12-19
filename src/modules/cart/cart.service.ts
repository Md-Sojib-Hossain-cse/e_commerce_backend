import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  cartDetailSelect,
  cartUuidPattern,
  MAX_CART_TOTAL_AMOUNT,
} from "./cart.consts";

const requireUserId = (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};

export const assertCartUuid = (id: string, label: string) => {
  if (!cartUuidPattern.test(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${label}.`);
  }
};

export const lockCartForUser = async (
  tx: Prisma.TransactionClient,
  userId: string,
) => {
  const cart = await tx.carts.findUnique({
    where: { userId },
    select: { id: true, totalAmount: true, updatedAt: true },
  });
  if (!cart) return null;

  const locked = await tx.carts.updateMany({
    where: { id: cart.id, updatedAt: cart.updatedAt },
    data: { totalAmount: cart.totalAmount },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Cart changed concurrently. Please retry checkout.",
    );
  }
  return cart.id;
};

export const calculateCartItemSubtotal = (item: {
  quantity: number;
  variant: { price: Prisma.Decimal; salePrice: Prisma.Decimal | null };
}) => {
  const unitPrice = item.variant.salePrice ?? item.variant.price;
  return {
    unitPrice,
    subtotal: new Prisma.Decimal(unitPrice).mul(item.quantity),
  };
};

export const recalculateCartTotal = async (
  tx: Prisma.TransactionClient,
  cartId: string,
) => {
  const cart = await tx.carts.findUnique({
    where: { id: cartId },
    select: { totalAmount: true },
  });
  if (!cart) {
    throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
  }

  const items = await tx.cartItems.findMany({
    where: { cartId },
    select: {
      quantity: true,
      variant: {
        select: {
          price: true,
          salePrice: true,
        },
      },
    },
  });

  const totalAmount = items.reduce(
    (total, item) => total.plus(calculateCartItemSubtotal(item).subtotal),
    new Prisma.Decimal(0),
  );

  if (totalAmount.greaterThan(MAX_CART_TOTAL_AMOUNT)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Cart total exceeds the maximum supported amount.",
    );
  }

  if (!cart.totalAmount.equals(totalAmount)) {
    await tx.carts.update({
      where: { id: cartId },
      data: { totalAmount },
    });
  }

  return totalAmount;
};

const addItemSubtotals = (cart: {
  items: Array<{
    quantity: number;
    variant: { price: Prisma.Decimal; salePrice: Prisma.Decimal | null };
  }>;
  totalAmount: Prisma.Decimal;
}) => ({
  ...cart,
  items: cart.items.map((item) => ({
    ...item,
    ...calculateCartItemSubtotal(item),
  })),
});

const readCartByIdInTransaction = async (
  tx: Prisma.TransactionClient,
  cartId: string,
) => {
  const cart = await tx.carts.findUnique({
    where: { id: cartId },
    select: { id: true },
  });
  if (!cart) {
    throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
  }

  await recalculateCartTotal(tx, cartId);
  const result = await tx.carts.findUnique({
    where: { id: cartId },
    select: cartDetailSelect,
  });
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
  }

  return addItemSubtotals(result);
};

const createCartOnDB = async (userId: string | undefined) => {
  const ownerId = requireUserId(userId);

  return prisma.$transaction(async (tx) => {
    const creation = await tx.carts.createMany({
      data: {
        userId: ownerId,
        totalAmount: new Prisma.Decimal(0),
      },
      skipDuplicates: true,
    });
    const cart = await tx.carts.findUnique({
      where: { userId: ownerId },
      select: { id: true },
    });
    if (!cart) {
      throw new AppError(
        httpStatus.INTERNAL_SERVER_ERROR,
        "Cart could not be created.",
      );
    }

    return {
      cart: await readCartByIdInTransaction(tx, cart.id),
      created: creation.count > 0,
    };
  });
};

const getMyCartFromDB = async (userId: string | undefined) => {
  const ownerId = requireUserId(userId);
  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.findUnique({
      where: { userId: ownerId },
      select: { id: true },
    });
    if (!cart) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
    }

    return readCartByIdInTransaction(tx, cart.id);
  });
};

const getCartByIdFromDB = async (
  userId: string | undefined,
  cartId: string,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");

  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.findFirst({
      where: { id: cartId, userId: ownerId },
      select: { id: true },
    });
    if (!cart) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
    }

    return readCartByIdInTransaction(tx, cart.id);
  });
};

const deleteCartFromDB = async (
  userId: string | undefined,
  cartId: string,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");

  const deleted = await prisma.carts.deleteMany({
    where: { id: cartId, userId: ownerId },
  });
  if (!deleted.count) {
    throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
  }

  return { id: cartId, deleted: true };
};

const clearCartItemsFromDB = async (
  userId: string | undefined,
  cartId: string,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");

  return prisma.$transaction(async (tx) => {
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (!lockedCartId || lockedCartId.toLowerCase() !== cartId.toLowerCase()) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
    }

    await tx.cartItems.deleteMany({ where: { cartId: lockedCartId } });
    return readCartByIdInTransaction(tx, lockedCartId);
  });
};

export const CartServices = {
  createCartOnDB,
  getMyCartFromDB,
  getCartByIdFromDB,
  deleteCartFromDB,
  clearCartItemsFromDB,
};
