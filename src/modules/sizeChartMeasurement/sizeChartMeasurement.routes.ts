import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { SizeChartMeasurementController } from "./sizeChartMeasurement.controller";
import { uploadTextOnly } from "../../middlewares/multer";
import {
  createSizeChartMeasurementSchema,
  getAllSizeChartMeasurementRowQueryValidationSchema,
  updateSizeChartMeasurementSchema,
} from "./sizeChartMeasurement.validations";
import validateRequest from "../../middlewares/validateRequest";
import { validateSchema } from "../../middlewares/validateSchema";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartMeasurementSchema),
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

router.patch(
  "/:id",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateSizeChartMeasurementSchema),
  SizeChartMeasurementController.updateSpecificMeasurementRow,
);

export const sizeChartMeasurementRoutes = router;
