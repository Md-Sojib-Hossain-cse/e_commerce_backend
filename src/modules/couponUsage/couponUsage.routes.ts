import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { CouponUsageController } from "./couponUsage.controller";
import {
  couponIdQueryParamsSchema,
  couponUserParamsSchema,
  getCouponUsagesQuerySchema,
  orderIdParamsSchema,
  couponIdParamsSchema,
  userIdParamsSchema,
} from "../coupon/coupon.validation";

const router = Router();
const customerOrManager = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN,
);
const managerOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);

router.get(
  "/my",
  auth(UserRoles.CUSTOMER),
  validateRequest({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getMyCouponUsages,
);
router.get(
  "/my/coupon/:couponId/count",
  auth(UserRoles.CUSTOMER),
  validateRequest({ params: couponIdQueryParamsSchema }),
  CouponUsageController.getMyCouponUsageCount,
);
router.get(
  "/stats",
  managerOnly,
  validateRequest({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getCouponUsageStats,
);
router.get(
  "/coupon/:couponId/stats",
  managerOnly,
  validateRequest({
    params: couponIdQueryParamsSchema,
    query: getCouponUsagesQuerySchema,
  }),
  CouponUsageController.getCouponStats,
);
router.get(
  "/coupon/:couponId/count",
  managerOnly,
  validateRequest({ params: couponIdQueryParamsSchema }),
  CouponUsageController.getCouponUsageCount,
);
router.get(
  "/coupon/:couponId/user/:userId/count",
  managerOnly,
  validateRequest({ params: couponUserParamsSchema }),
  CouponUsageController.getUserCouponUsageCount,
);
router.get(
  "/coupon/:couponId",
  managerOnly,
  validateRequest({
    params: couponIdQueryParamsSchema,
    query: getCouponUsagesQuerySchema,
  }),
  CouponUsageController.getCouponUsagesByCouponId,
);
router.get(
  "/user/:userId",
  managerOnly,
  validateRequest({
    params: userIdParamsSchema,
    query: getCouponUsagesQuerySchema,
  }),
  CouponUsageController.getCouponUsagesByUserId,
);
router.get(
  "/order/:orderId",
  customerOrManager,
  validateRequest({ params: orderIdParamsSchema }),
  CouponUsageController.getCouponUsagesByOrderId,
);
router.get(
  "/",
  managerOnly,
  validateRequest({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getCouponUsages,
);
router.get(
  "/:id",
  customerOrManager,
  validateRequest({ params: couponIdParamsSchema }),
  CouponUsageController.getCouponUsageById,
);

export const couponUsageRoutes = router;
