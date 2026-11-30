import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { uploadTextOnly } from "../../middlewares/multer";
import { validateSchema } from "../../middlewares/validateSchema";
import {
  createSizeChartValidationSchema,
  getAllSizeChartQueryValidationSchema,
  updateSizeChartValidationSchema,
} from "./sizeChart.validations";
import { SizeChartControllers } from "./sizeChart.controller";
import validateRequest from "../../middlewares/validateRequest";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartValidationSchema),
  SizeChartControllers.createSizeChart,
);

router.get(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest({
    query: getAllSizeChartQueryValidationSchema,
  }),
  SizeChartControllers.getAllSizeCharts,
);

router.get("/:id", SizeChartControllers.getSpecificSizeChart);

router.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateSizeChartValidationSchema),
  SizeChartControllers.updateSizeChart,
);

router.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  SizeChartControllers.deleteSizeChart,
);

export const sizeChartRoutes = router;
