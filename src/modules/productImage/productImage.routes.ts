import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { uploadSingleImage } from "../../middlewares/multer";
import { ProductImageController } from "./productImage.controller";
import validateRequest from "../../middlewares/validateRequest";
import {
  createProductImageValidationSchema,
  deleteProductImageParamsSchema,
  getProductImageParamsSchema,
  getProductImagesQuerySchema,
  productIdParamsSchema,
  updateProductImageValidationSchema,
} from "./productImage.validations";

const router = Router();

router.post(
  "/:productId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest({
    params: productIdParamsSchema.partial(),
    body: createProductImageValidationSchema,
  }),
  ProductImageController.createProductImage,
);

router.get(
  "/:productId",
  validateRequest({
    params: productIdParamsSchema,
    query: getProductImagesQuerySchema,
  }),
  ProductImageController.getAllProductImages,
);

router.get(
  "/:productId/:imageId",
  validateRequest({
    params: getProductImageParamsSchema,
  }),
  ProductImageController.getSpecificProductImage,
);

router.patch(
  "/:productId/:imageId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest({
    params: getProductImageParamsSchema,
    body: updateProductImageValidationSchema,
  }),
  ProductImageController.updateProductImage,
);

router.delete(
  "/:productId/:imageId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest({
    params: deleteProductImageParamsSchema,
  }),
  ProductImageController.deleteProductImage,
);

export const productImageRoutes = router;
