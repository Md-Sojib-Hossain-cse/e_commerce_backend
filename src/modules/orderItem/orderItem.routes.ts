import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { OrderItemController } from "./orderItem.controller";
import {
  getOrderItemsQuerySchema,
  orderItemIdParamsSchema,
  orderItemsByOrderIdParamsSchema,
} from "./orderItem.validation";

const router = Router();
const customerOnly = auth(UserRoles.CUSTOMER);
const adminOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);

router.get(
  "/my/order/:orderId",
  customerOnly,
  validateRequest({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema,
  }),
  OrderItemController.getMyOrderItems,
);
router.get(
  "/my/:id",
  customerOnly,
  validateRequest({ params: orderItemIdParamsSchema }),
  OrderItemController.getMyOrderItemDetails,
);

router.get(
  "/",
  adminOnly,
  validateRequest({ query: getOrderItemsQuerySchema }),
  OrderItemController.getAllOrderItems,
);
router.get(
  "/order/:orderId",
  adminOnly,
  validateRequest({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema,
  }),
  OrderItemController.getOrderItemsByOrderId,
);
router.get(
  "/:id",
  adminOnly,
  validateRequest({ params: orderItemIdParamsSchema }),
  OrderItemController.getOrderItemDetails,
);
export const orderItemRoutes = router;