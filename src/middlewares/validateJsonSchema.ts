import { z } from "zod";
import catchAsync from "../utils/catchAsync";

type RequestSchema = z.ZodObject<{
  body: z.ZodType;
  params?: z.ZodType;
  query?: z.ZodType;
}>;

export const validateJsonSchema = <T extends RequestSchema>(schema: T) => {
  return catchAsync(async (req, res, next) => {
    const validatedData = await schema.parseAsync({
      body: req.body,
      params: req.params,
      query: req.query,
    });

    req.body = validatedData.body;

    next();
  });
};
