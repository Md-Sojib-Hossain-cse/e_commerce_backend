import { Router } from "express";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { CartController } from "./cart.controller";
import { cartIdParamsSchema } from "./cart.validations";

const router = Router();

router.post("/", auth(), CartController.createCart);

router.get("/", auth(), CartController.getMyCart);

router.get(
  "/:id",
  auth(),
  validateRequest({ params: cartIdParamsSchema }),
  CartController.getCartById,
);

router.delete(
  "/:id/items",
  auth(),
  validateRequest({ params: cartIdParamsSchema }),
  CartController.clearCartItems,
);

router.delete(
  "/:id",
  auth(),
  validateRequest({ params: cartIdParamsSchema }),
  CartController.deleteCart,
);

export const cartRoutes = router;
