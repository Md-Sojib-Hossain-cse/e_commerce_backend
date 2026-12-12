import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import {
  uploadMultipleImages,
  uploadSingleImage,
} from "../../middlewares/multer";
import { ProductVariantController } from "./productVariant.controller";
import validateRequest from "../../middlewares/validateRequest";
import { MAX_PRODUCT_VARIANT_IMAGE_COUNT } from "./productVariant.consts";
import {
  createProductVariantsValidationSchema,
  getProductVariantsQuerySchema,
  productVariantIdParamsSchema,
  updateProductVariantValidationSchema,
} from "./productVariant.validations";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleImages("images", MAX_PRODUCT_VARIANT_IMAGE_COUNT),
  validateRequest({
    body: createProductVariantsValidationSchema,
  }),
  ProductVariantController.createProductVariant,
);

router.get(
  "/",
  validateRequest({
    query: getProductVariantsQuerySchema,
  }),
  ProductVariantController.getAllProductVariants,
);

router.get(
  "/:id",
  validateRequest({
    params: productVariantIdParamsSchema,
  }),
  ProductVariantController.getSpecificProductVariant,
);

router.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest({
    params: productVariantIdParamsSchema,
    body: updateProductVariantValidationSchema,
  }),
  ProductVariantController.updateProductVariant,
);

router.delete(
  "/:id/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest({
    params: productVariantIdParamsSchema,
  }),
  ProductVariantController.deleteProductVariant,
);

export const productVariantRoutes = router;
