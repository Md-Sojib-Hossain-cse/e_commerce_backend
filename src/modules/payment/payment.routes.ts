import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { PaymentController } from "./payment.controller";
import {
  getPaymentsQuerySchema,
  initiatePaymentSchema,
  paymentIdParamsSchema,
  paymentOrderIdParamsSchema,
  refundPaymentSchema,
  updateRefundStatusSchema,
  verifyPaymentSchema,
} from "./payment.validation";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.get(
  "/my/order/:orderId",
  auth(UserRoles.CUSTOMER),
  validateRequest({ params: paymentOrderIdParamsSchema }),
  PaymentController.getMyPaymentByOrderId,
);
router.post(
  "/initiate/:orderId",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({
    params: paymentOrderIdParamsSchema,
    body: initiatePaymentSchema,
  }),
  PaymentController.initiatePayment,
);
router.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ query: getPaymentsQuerySchema }),
  PaymentController.getAllPayments,
);
router.get(
  "/order/:orderId",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ params: paymentOrderIdParamsSchema }),
  PaymentController.getPaymentByOrderId,
);
router.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({ params: paymentIdParamsSchema }),
  PaymentController.getPaymentById,
);
router.patch(
  "/:id/verify",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: paymentIdParamsSchema,
    body: verifyPaymentSchema,
  }),
  PaymentController.verifyPayment,
);
router.patch(
  "/:id/refund",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: paymentIdParamsSchema,
    body: refundPaymentSchema,
  }),
  PaymentController.refundPayment,
);
router.patch(
  "/refund/:id/status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: paymentIdParamsSchema,
    body: updateRefundStatusSchema,
  }),
  PaymentController.updateRefundStatus,
);

export const paymentRoutes = router;
