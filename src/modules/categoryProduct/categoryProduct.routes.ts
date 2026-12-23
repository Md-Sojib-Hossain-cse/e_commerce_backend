import { Router } from "express";
import { CategoryProductController } from "./categoryProduct.controller";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import validateRequest from "../../middlewares/validateRequest";
import { createCategoryProductValidationSchema } from "./categoryProduct.validations";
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
  CategoryProductController.AssignMultipleProductsToCategory,
);

router.get("/", CategoryProductController.GetAllCategoryProduct);

router.get("/:id", CategoryProductController.GetSpecificCategoryProduct);

router.patch("/:id", CategoryProductController.UpdateSpecificCategoryProduct);

router.delete("/:id", CategoryProductController.DeleteSpecificCategoryProduct);

router.delete("/bulk", CategoryProductController.DeleteBulkCategoryProduct);

router.get(
  "/:categoryId/products",
  CategoryProductController.GetAllProductsOfSpecificCategory,
);

router.get(
  "/:productId/categories",
  CategoryProductController.GetCategoriesAssignedToSpecificProduct,
);

export const categoryProductRoutes = router;
