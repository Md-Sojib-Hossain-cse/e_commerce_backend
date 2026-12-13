import { z } from "zod";

export const cartIdParamsSchema = z
  .object({
    id: z.string().uuid("Invalid cart ID."),
  })
  .strict();