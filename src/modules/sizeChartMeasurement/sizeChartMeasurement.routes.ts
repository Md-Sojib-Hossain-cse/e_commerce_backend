import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { SizeChartMeasurementController } from "./sizeChartMeasurement.controller";
import { uploadTextOnly } from "../../middlewares/multer";
import { createSizeChartMeasurementSchema } from "./sizeChartMeasurement.validatons";
import { validateJsonSchema } from "../../middlewares/validateJsonSchema";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateJsonSchema(createSizeChartMeasurementSchema),
  SizeChartMeasurementController.createMeasurementRow,
);

export const sizeChartMeasurementRoutes = router;
