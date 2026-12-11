import { Router } from "express";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { uploadMultipleFields } from "../../middlewares/multer";
import { ProductControllers } from "./product.controller";
import { validateSchema } from "../../middlewares/validateSchema";
import {
  createProductValidationSchema,
  getAllProductQuerySchema,
} from "./product.validations";
import validateRequest from "../../middlewares/validateRequest";

const router = Router();

router.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleFields([
    { name: "image", maxCount: 1 },
    { name: "variant", maxCount: 5 },
    { name: "gallery", maxCount: 5 },
  ]),
  validateSchema(createProductValidationSchema),
  ProductControllers.createProduct,
);

router.get(
  "/",
  validateRequest({
    query: getAllProductQuerySchema,
  }),
  ProductControllers.getAllProducts,
);

export const productRoutes = router;
