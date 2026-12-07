import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { SizeChartMeasurementController } from "./sizeChartMeasurement.controller";
import { uploadTextOnly } from "../../middlewares/multer";
import {
  createSizeChartMeasurementSchema,
  getAllSizeChartMeasurementRowQueryValidationSchema,
} from "./sizeChartMeasurement.validations";
import { validateJsonSchema } from "../../middlewares/validateJsonSchema";
import validateRequest from "../../middlewares/validateRequest";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateJsonSchema(createSizeChartMeasurementSchema),
  SizeChartMeasurementController.createMeasurementRow,
);

router.get(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateRequest({
    query: getAllSizeChartMeasurementRowQueryValidationSchema,
  }),
  SizeChartMeasurementController.getAllMeasurementRow,
);

router.get(
  "/:id",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  SizeChartMeasurementController.getSpecificMeasurementRow,
);

export const sizeChartMeasurementRoutes = router;
