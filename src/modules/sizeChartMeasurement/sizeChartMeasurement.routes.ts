import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { SizeChartMeasurementController } from "./sizeChartMeasurement.controller";
import { uploadTextOnly } from "../../middlewares/multer";
import {
  changeSizeChartMeasurementRowStatusValidationSchema,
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
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateSizeChartMeasurementSchema),
  SizeChartMeasurementController.updateSpecificMeasurementRow,
);

router.delete(
  "/:id/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  SizeChartMeasurementController.deleteSpecificMeasurementRow,
);

router.patch(
  "/:id/change-status",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(changeSizeChartMeasurementRowStatusValidationSchema),
  SizeChartMeasurementController.deleteSpecificMeasurementRow,
);

export const sizeChartMeasurementRoutes = router;
