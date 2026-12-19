import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { ShippingController } from "./shipping.controller";
import {
  getShippingsQuerySchema,
  shippingIdParamsSchema,
  shippingOrderIdParamsSchema,
  shippingTrackingParamsSchema,
  updateShippingSchema,
  updateShippingStatusSchema,
} from "./shipping.validation";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.get(
  "/track/:trackingNumber",
  validateRequest({ params: shippingTrackingParamsSchema }),
  ShippingController.trackShipment,
);
router.get(
  "/my/order/:orderId",
  auth(UserRoles.CUSTOMER),
  validateRequest({ params: shippingOrderIdParamsSchema }),
  ShippingController.getMyShippingByOrderId,
);
router.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ query: getShippingsQuerySchema }),
  ShippingController.getAllShippings,
);
router.get(
  "/order/:orderId",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ params: shippingOrderIdParamsSchema }),
  ShippingController.getShippingByOrderId,
);
router.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ params: shippingIdParamsSchema }),
  ShippingController.getShippingById,
);
router.patch(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: shippingIdParamsSchema,
    body: updateShippingSchema,
  }),
  ShippingController.updateShipping,
);
router.patch(
  "/:id/status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: shippingIdParamsSchema,
    body: updateShippingStatusSchema,
  }),
  ShippingController.updateShippingStatus,
);

export const shippingRoutes = router;
