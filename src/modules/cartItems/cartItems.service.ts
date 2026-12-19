import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  assertCartUuid,
  calculateCartItemSubtotal,
  lockCartForUser,
  recalculateCartTotal,
} from "../cart/cart.service";
import { cartItemSelect } from "./cartItems.consts";
import type { TGetCartItemsQuery } from "./cartItems.interface";
import type {
  TAddCartItemRequest,
  TUpdateCartItemRequest,
} from "./cartItems.validations";

const requireUserId = (userId: string | undefined) => {
  if (!userId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};

const addItemSubtotal = <
  T extends {
    quantity: number;
    variant: { price: Prisma.Decimal; salePrice: Prisma.Decimal | null };
  },
>(
  item: T,
) => ({
  ...item,
  ...calculateCartItemSubtotal(item),
});

const verifyAvailableStock = async (
  tx: Prisma.TransactionClient,
  variantId: string,
  quantity: number,
) => {
  const variant = await tx.productVariants.findFirst({
    where: {
      id: variantId,
      status: "ACTIVE",
      isDeleted: false,
      product: {
        status: "ACTIVE",
        isDeleted: false,
      },
    },
    select: {
      stock: true,
      reservedStock: true,
    },
  });

  if (!variant) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "An active product variant for an active product was not found.",
    );
  }

  const availableStock = Math.max(0, variant.stock - variant.reservedStock);
  if (quantity > availableStock) {
    throw new AppError(
      httpStatus.CONFLICT,
      `Only ${availableStock} item(s) are currently available.`,
    );
  }
};

const createCartItemOnDB = async (
  userId: string | undefined,
  payload: TAddCartItemRequest,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(payload.variantId, "product variant ID");

  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.upsert({
      where: { userId: ownerId },
      update: {},
      create: {
        userId: ownerId,
        totalAmount: new Prisma.Decimal(0),
      },
      select: { id: true },
    });
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== cart.id) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart not found.");
    }

    const existing = await tx.cartItems.findFirst({
      where: { cartId: cart.id, variantId: payload.variantId },
      select: { id: true, quantity: true },
    });
    const nextQuantity = (existing?.quantity ?? 0) + payload.quantity;
    await verifyAvailableStock(tx, payload.variantId, nextQuantity);

    if (existing) {
      await tx.cartItems.update({
        where: { id: existing.id },
        data: { quantity: nextQuantity },
      });
    } else {
      await tx.cartItems.create({
        data: {
          cartId: cart.id,
          variantId: payload.variantId,
          quantity: nextQuantity,
        },
      });
    }

    const cartTotal = await recalculateCartTotal(tx, cart.id);
    const item = await tx.cartItems.findFirst({
      where: { cartId: cart.id, variantId: payload.variantId },
      select: cartItemSelect,
    });
    if (!item) {
      throw new AppError(
        httpStatus.INTERNAL_SERVER_ERROR,
        "Cart item could not be retrieved after it was saved.",
      );
    }

    return {
      item: addItemSubtotal(item),
      cartTotal,
      created: !existing,
    };
  });
};

const getCartItemsFromDB = async (
  userId: string | undefined,
  query: TGetCartItemsQuery,
) => {
  const ownerId = requireUserId(userId);
  if (query.variantId) {
    assertCartUuid(query.variantId, "product variant ID");
  }

  const cart = await prisma.carts.findUnique({
    where: { userId: ownerId },
    select: { id: true },
  });
  if (!cart) {
    return {
      result: [],
      meta: { page: query.page, limit: query.limit, total: 0 },
    };
  }

  const where: Prisma.CartItemsWhereInput = {
    cartId: cart.id,
    ...(query.variantId && { variantId: query.variantId }),
  };
  const [items, total] = await Promise.all([
    prisma.cartItems.findMany({
      where,
      select: cartItemSelect,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit,
    }),
    prisma.cartItems.count({ where }),
  ]);

  return {
    result: items.map(addItemSubtotal),
    meta: { page: query.page, limit: query.limit, total },
  };
};

const getCartItemFromDB = async (
  userId: string | undefined,
  itemId: string,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(itemId, "cart item ID");

  const item = await prisma.cartItems.findFirst({
    where: {
      id: itemId,
      cart: { userId: ownerId },
    },
    select: cartItemSelect,
  });
  if (!item) {
    throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
  }

  return addItemSubtotal(item);
};

const updateCartItemOnDB = async (
  userId: string | undefined,
  itemId: string,
  payload: TUpdateCartItemRequest,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(itemId, "cart item ID");

  return prisma.$transaction(async (tx) => {
    const initialItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cart: { userId: ownerId },
      },
      select: {
        id: true,
        cartId: true,
        variantId: true,
        quantity: true,
      },
    });
    if (!initialItem) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== initialItem.cartId) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }
    const currentItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cartId: lockedCartId,
        cart: { userId: ownerId },
      },
      select: {
        id: true,
        cartId: true,
        variantId: true,
        quantity: true,
      },
    });
    if (!currentItem) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    if (payload.quantity > currentItem.quantity) {
      await verifyAvailableStock(tx, currentItem.variantId, payload.quantity);
    }

    const updated = await tx.cartItems.updateMany({
      where: { id: itemId, cartId: currentItem.cartId },
      data: { quantity: payload.quantity },
    });
    if (!updated.count) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    const cartTotal = await recalculateCartTotal(tx, currentItem.cartId);
    const item = await tx.cartItems.findFirst({
      where: { id: itemId, cartId: currentItem.cartId },
      select: cartItemSelect,
    });
    if (!item) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    return {
      item: addItemSubtotal(item),
      cartTotal,
    };
  });
};

const deleteCartItemFromDB = async (
  userId: string | undefined,
  itemId: string,
) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(itemId, "cart item ID");

  return prisma.$transaction(async (tx) => {
    const initialItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cart: { userId: ownerId },
      },
      select: { id: true, cartId: true },
    });
    if (!initialItem) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== initialItem.cartId) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }
    const item = await tx.cartItems.findFirst({
      where: { id: itemId, cartId: lockedCartId },
      select: { id: true, cartId: true },
    });
    if (!item) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    const deleted = await tx.cartItems.deleteMany({
      where: { id: item.id, cartId: item.cartId },
    });
    if (!deleted.count) {
      throw new AppError(httpStatus.NOT_FOUND, "Cart item not found.");
    }

    const cartTotal = await recalculateCartTotal(tx, item.cartId);
    return { id: item.id, deleted: true, cartTotal };
  });
};

export const CartItemServices = {
  createCartItemOnDB,
  getCartItemsFromDB,
  getCartItemFromDB,
  updateCartItemOnDB,
  deleteCartItemFromDB,
};
