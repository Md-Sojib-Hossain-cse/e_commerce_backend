import { OrderStatus } from "../../../generated/prisma/enums";
import { z } from "zod";
import {
  ORDER_ITEM_DEFAULT_LIMIT,
  ORDER_ITEM_DEFAULT_PAGE,
  ORDER_ITEM_MAX_LIMIT,
  ORDER_ITEM_SORTABLE_FIELDS,
} from "./orderItem.consts";

const uuid = z.string().uuid();
const dateQuery = z.string().datetime({ offset: true });

const dateRange = <T extends z.ZodRawShape>(shape: T) =>
  z
    .object(shape)
    .strict()
    .refine(
      (query) => {
        const values = query as Record<string, unknown>;
        const from = values["createdAtFrom"];
        const to = values["createdAtTo"];
        return (
          typeof from !== "string" ||
          typeof to !== "string" ||
          new Date(from).getTime() <= new Date(to).getTime()
        );
      },
      {
        message: "createdAtFrom cannot exceed createdAtTo.",
        path: ["createdAtTo"],
      },
    );

export const orderItemIdParamsSchema = z.object({ id: uuid }).strict();
export const orderItemsByOrderIdParamsSchema = z
  .object({ orderId: uuid })
  .strict();

export const getOrderItemsQuerySchema = dateRange({
  page: z.coerce
    .number()
    .int()
    .min(ORDER_ITEM_DEFAULT_PAGE)
    .max(1_000_000)
    .default(ORDER_ITEM_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(ORDER_ITEM_MAX_LIMIT)
    .default(ORDER_ITEM_DEFAULT_LIMIT),
  sortBy: z.enum(ORDER_ITEM_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  orderId: uuid.optional(),
  variantId: uuid.optional(),
  orderStatus: z.enum(OrderStatus).optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
});

export type TGetOrderItemsQuery = z.infer<typeof getOrderItemsQuerySchema>;
export type TOrderItemIdParams = z.infer<typeof orderItemIdParamsSchema>;
export type TOrderItemsByOrderIdParams = z.infer<
  typeof orderItemsByOrderIdParamsSchema
>;
