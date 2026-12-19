import { z } from "zod";
import {
  ORDER_ADDRESS_DEFAULT_LIMIT,
  ORDER_ADDRESS_DEFAULT_PAGE,
  ORDER_ADDRESS_MAX_LIMIT,
  ORDER_ADDRESS_SORTABLE_FIELDS,
} from "./orderAddress.consts";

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

export const orderAddressIdParamsSchema = z.object({ id: uuid }).strict();
export const orderAddressByOrderIdParamsSchema = z
  .object({ orderId: uuid })
  .strict();

export const updateOrderAddressSchema = z
  .object({
    name: z.string().trim().min(1).max(50).optional(),
    phone: z.string().trim().min(1).max(15).optional(),
    addressLine: z.string().trim().min(1).max(100).optional(),
    city: z.string().trim().min(1).max(30).optional(),
    district: z.string().trim().min(1).max(30).optional(),
    postalCode: z.string().trim().max(15).optional(),
    country: z.string().trim().min(1).max(30).optional(),
    landmark: z.string().trim().max(500).optional(),
    deliveryInstructions: z.string().trim().max(200).nullable().optional(),
  })
  .strict()
  .refine((payload) => Object.keys(payload).length > 0, {
    message: "Provide at least one address field.",
  });

export const getOrderAddressesQuerySchema = dateRange({
  page: z.coerce
    .number()
    .int()
    .min(ORDER_ADDRESS_DEFAULT_PAGE)
    .max(1_000_000)
    .default(ORDER_ADDRESS_DEFAULT_PAGE),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(ORDER_ADDRESS_MAX_LIMIT)
    .default(ORDER_ADDRESS_DEFAULT_LIMIT),
  sortBy: z.enum(ORDER_ADDRESS_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  searchTerm: z.string().trim().max(100).optional(),
  orderId: uuid.optional(),
  city: z.string().trim().max(30).optional(),
  district: z.string().trim().max(30).optional(),
  country: z.string().trim().max(30).optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional(),
});

export type TGetOrderAddressesQuery = z.infer<
  typeof getOrderAddressesQuerySchema
>;
export type TOrderAddressIdParams = z.infer<typeof orderAddressIdParamsSchema>;
export type TOrderAddressByOrderIdParams = z.infer<
  typeof orderAddressByOrderIdParamsSchema
>;
