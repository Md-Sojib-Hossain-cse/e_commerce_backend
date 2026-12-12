import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import {
  createProductReviewValidationSchema,
  getProductReviewsQuerySchema,
  moderateProductReviewValidationSchema,
  productReviewIdParamsSchema,
  productReviewProductIdParamsSchema,
  updateProductReviewValidationSchema,
} from "./productReview.validations";
import { ProductReviewController } from "./productReview.controller";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.get(
  "/pending",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({
    query: getProductReviewsQuerySchema,
  }),
  ProductReviewController.getPendingProductReviews,
);

router.get(
  "/stats/:productId",
  validateRequest({
    params: productReviewProductIdParamsSchema,
  }),
  ProductReviewController.getProductReviewStatistics,
);

router.post(
  "/",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({
    body: createProductReviewValidationSchema,
  }),
  ProductReviewController.createProductReview,
);

router.get(
  "/",
  validateRequest({
    query: getProductReviewsQuerySchema,
  }),
  ProductReviewController.getAllProductReviews,
);

router.get(
  "/:id",
  validateRequest({
    params: productReviewIdParamsSchema,
  }),
  ProductReviewController.getSpecificProductReview,
);

router.patch(
  "/:id/moderation",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: productReviewIdParamsSchema,
    body: moderateProductReviewValidationSchema,
  }),
  ProductReviewController.moderateProductReview,
);

router.patch(
  "/:id/update",
  auth(),
  uploadTextOnly(),
  validateRequest({
    params: productReviewIdParamsSchema,
    body: updateProductReviewValidationSchema,
  }),
  ProductReviewController.updateProductReview,
);

router.delete(
  "/:id/delete",
  auth(),
  validateRequest({
    params: productReviewIdParamsSchema,
  }),
  ProductReviewController.deleteProductReview,
);

export const productReviewRoutes = router;
