import type { Prisma } from "../../../generated/prisma/client";

export const MAX_CART_TOTAL_AMOUNT = 99_999_999.99;

export const cartUuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export const cartItemSelect = {
  id: true,
  cartId: true,
  variantId: true,
  quantity: true,
  createdAt: true,
  updatedAt: true,
  variant: {
    select: {
      id: true,
      productId: true,
      sku: true,
      barcode: true,
      color: true,
      colorCode: true,
      size: true,
      price: true,
      salePrice: true,
      stock: true,
      reservedStock: true,
      status: true,
      isDeleted: true,
      image: true,
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
          status: true,
          isDeleted: true,
        },
      },
    },
  },
} satisfies Prisma.CartItemsSelect;

export const cartDetailSelect = {
  id: true,
  userId: true,
  totalAmount: true,
  createdAt: true,
  updatedAt: true,
  items: {
    select: cartItemSelect,
    orderBy: { createdAt: "desc" },
  },
} satisfies Prisma.CartsSelect;