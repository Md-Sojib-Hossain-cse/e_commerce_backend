import { z } from "zod";
import catchAsync from "../utils/catchAsync";

export const validateSchema = (schema: z.ZodType) => {
  return catchAsync(async (req, res, next) => {
    console.log("BODY:", req.body);
    console.log("MEASUREMENTS:", req.body?.measurements);
    console.log("TYPE:", typeof req.body?.measurements);
    const validatedData = schema.parse(req.body);

    req.body = validatedData;

    next();
  });
};
