import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { uploadTextOnly } from "../../middlewares/multer";
import { validateSchema } from "../../middlewares/validateSchema";
import { createSizeChartValidationSchema } from "./sizeChart.validations";
import { SizeChartControllers } from "./sizeChart.controller";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartValidationSchema),
  SizeChartControllers.createSizeChart,
);
