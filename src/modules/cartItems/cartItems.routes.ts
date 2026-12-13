import { Router } from "express";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { CartItemController } from "./cartItems.controller";
import {
  addCartItemValidationSchema,
  cartItemIdParamsSchema,
  getCartItemsQuerySchema,
  updateCartItemValidationSchema,
} from "./cartItems.validations";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.post(
  "/",
  auth(),
  uploadTextOnly(),
  validateRequest({ body: addCartItemValidationSchema }),
  CartItemController.createCartItem,
);

router.get(
  "/",
  auth(),
  validateRequest({ query: getCartItemsQuerySchema }),
  CartItemController.getCartItems,
);

router.get(
  "/:id",
  auth(),
  validateRequest({ params: cartItemIdParamsSchema }),
  CartItemController.getCartItem,
);

router.patch(
  "/:id/update",
  auth(),
  uploadTextOnly(),
  validateRequest({
    params: cartItemIdParamsSchema,
    body: updateCartItemValidationSchema,
  }),
  CartItemController.updateCartItem,
);

router.delete(
  "/:id/delete",
  auth(),
  validateRequest({ params: cartItemIdParamsSchema }),
  CartItemController.deleteCartItem,
);

export const cartItemRoutes = router;
