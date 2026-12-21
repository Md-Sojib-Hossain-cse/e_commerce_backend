import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { CouponController } from "./coupon.controller";
import {
  couponCodeParamsSchema,
  couponIdParamsSchema,
  createCouponSchema,
  getCouponsQuerySchema,
  updateCouponSchema,
  updateCouponStatusSchema,
  validateCouponSchema,
} from "./coupon.validation";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();
const customerOrManager = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN,
);
const managerOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);

router.post(
  "/validate",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({ body: validateCouponSchema }),
  CouponController.validateCoupon,
);
router.get(
  "/active",
  validateRequest({ query: getCouponsQuerySchema }),
  CouponController.getActiveCoupons,
);
router.get(
  "/expired",
  managerOnly,
  validateRequest({ query: getCouponsQuerySchema }),
  CouponController.getExpiredCoupons,
);
router.get(
  "/upcoming",
  managerOnly,
  validateRequest({ query: getCouponsQuerySchema }),
  CouponController.getUpcomingCoupons,
);
router.get("/stats", managerOnly, CouponController.getCouponStats);
router.post(
  "/",
  managerOnly,
  uploadTextOnly(),
  validateRequest({ body: createCouponSchema }),
  CouponController.createCoupon,
);
router.get(
  "/",
  managerOnly,
  validateRequest({ query: getCouponsQuerySchema }),
  CouponController.getCoupons,
);
router.get(
  "/code/:code",
  customerOrManager,
  validateRequest({ params: couponCodeParamsSchema }),
  CouponController.getCouponByCode,
);
router.get(
  "/:id",
  customerOrManager,
  validateRequest({ params: couponIdParamsSchema }),
  CouponController.getCouponById,
);
router.patch(
  "/:id/status",
  managerOnly,
  uploadTextOnly(),
  validateRequest({
    params: couponIdParamsSchema,
    body: updateCouponStatusSchema,
  }),
  CouponController.updateCouponStatus,
);
router.patch(
  "/:id/update",
  managerOnly,
  uploadTextOnly(),
  validateRequest({
    params: couponIdParamsSchema,
    body: updateCouponSchema,
  }),
  CouponController.updateCoupon,
);
router.delete(
  "/:id/delete",
  managerOnly,
  validateRequest({ params: couponIdParamsSchema }),
  CouponController.deleteCoupon,
);

export const couponRoutes = router;
