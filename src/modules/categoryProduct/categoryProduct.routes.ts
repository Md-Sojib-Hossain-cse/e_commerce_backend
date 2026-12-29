import { Router } from "express";
import { CategoryProductController } from "./categoryProduct.controller";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import validateRequest from "../../middlewares/validateRequest";
import {
  bulkDeleteCategoryProductsValidationSchema,
  categoryProductParamsSchema,
  createCategoryProductInBulkValidationSchema,
  createCategoryProductValidationSchema,
  getAllCategoryProductsQueryValidationSchema,
  updateCategoryProductValidationSchema,
} from "./categoryProduct.validations";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.post(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    body: createCategoryProductValidationSchema,
  }),
  CategoryProductController.AssignAProductToCategory,
);

router.post(
  "/bulk",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    body: createCategoryProductInBulkValidationSchema,
  }),
  CategoryProductController.AssignMultipleProductsToCategory,
);

router.get(
  "/",
  validateRequest({
    query: getAllCategoryProductsQueryValidationSchema,
  }),
  CategoryProductController.GetAllCategoryProducts,
);

router.get(
  "/:id",
  validateRequest({
    params: categoryProductParamsSchema,
  }),
  CategoryProductController.GetSpecificCategoryProduct,
);

router.patch(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    body: updateCategoryProductValidationSchema,
  }),
  CategoryProductController.UpdateSpecificCategoryProduct,
);

router.delete(
  "/bulk/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({ body: bulkDeleteCategoryProductsValidationSchema }),
  CategoryProductController.DeleteBulkCategoryProduct,
);

router.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  CategoryProductController.DeleteSpecificCategoryProduct,
);

router.get(
  "/:categorySlug/products",
  validateRequest({
    query: getAllCategoryProductsQueryValidationSchema,
  }),
  CategoryProductController.GetAllProductsOfSpecificCategory,
);

router.get(
  "/:productId/categories",
  validateRequest({
    query: getAllCategoryProductsQueryValidationSchema,
  }),
  CategoryProductController.GetCategoriesAssignedToSpecificProduct,
);

export const categoryProductRoutes = router;
