import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { RefundController } from "./refund.controller";
import {
  createRefundSchema,
  getRefundsQuerySchema,
  refundIdParamsSchema,
  refundOrderIdParamsSchema,
  refundStatsQuerySchema,
  refundUserIdParamsSchema,
  updateRefundSchema,
} from "./refund.validation";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();
const customerOrManager = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN,
);
const managerOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);

router.post(
  "/order/:orderId",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({
    params: refundOrderIdParamsSchema,
    body: createRefundSchema,
  }),
  RefundController.createRefundRequest,
);
router.get(
  "/my",
  auth(UserRoles.CUSTOMER),
  validateRequest({ query: getRefundsQuerySchema }),
  RefundController.getMyRefunds,
);
router.get(
  "/stats",
  managerOnly,
  validateRequest({ query: refundStatsQuerySchema }),
  RefundController.getRefundStats,
);
router.get(
  "/order/:orderId",
  customerOrManager,
  validateRequest({ params: refundOrderIdParamsSchema }),
  RefundController.getRefundsByOrderId,
);
router.get(
  "/user/:userId",
  managerOnly,
  validateRequest({
    params: refundUserIdParamsSchema,
    query: getRefundsQuerySchema,
  }),
  RefundController.getRefundsByUserId,
);
router.get(
  "/",
  managerOnly,
  validateRequest({ query: getRefundsQuerySchema }),
  RefundController.getRefunds,
);

router.get(
  "/:id",
  customerOrManager,
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.getRefundById,
);
router.patch(
  "/:id",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({
    params: refundIdParamsSchema,
    body: updateRefundSchema,
  }),
  RefundController.updateRefund,
);
router.patch(
  "/:id/cancel",
  auth(UserRoles.CUSTOMER),
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.cancelMyRefund,
);
router.patch(
  "/:id/approve",
  managerOnly,
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.approveRefund,
);
router.patch(
  "/:id/reject",
  managerOnly,
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.rejectRefund,
);
router.patch(
  "/:id/process",
  managerOnly,
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.processRefund,
);
router.patch(
  "/:id/fail",
  managerOnly,
  validateRequest({ params: refundIdParamsSchema }),
  RefundController.failRefund,
);

export const refundRoutes = router;
