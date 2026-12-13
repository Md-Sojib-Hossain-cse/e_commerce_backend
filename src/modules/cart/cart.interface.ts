import type { Prisma } from "../../../generated/prisma/client";
import type { cartDetailSelect } from "./cart.consts";

export type TCartWithItems = Prisma.CartsGetPayload<{
  select: typeof cartDetailSelect;
}>;

export type TCartItemResponse = TCartWithItems["items"][number] & {
  unitPrice: Prisma.Decimal;
  subtotal: Prisma.Decimal;
};

export type TCartResponse = Omit<TCartWithItems, "items"> & {
  items: TCartItemResponse[];
};