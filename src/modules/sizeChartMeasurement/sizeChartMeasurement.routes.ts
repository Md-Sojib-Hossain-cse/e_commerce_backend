import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { SizeChartMeasurementController } from "./sizeChartMeasurement.controller";
import { uploadTextOnly } from "../../middlewares/multer";
import { validateSchema } from "../../middlewares/validateSchema";
import { createSizeChartMeasurementSchema } from "./sizeChartMeasurement.validatons";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartMeasurementSchema),
  SizeChartMeasurementController.createMeasurementRow,
);
