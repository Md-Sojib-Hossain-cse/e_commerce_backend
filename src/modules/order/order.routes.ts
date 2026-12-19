import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { uploadTextOnly } from "../../middlewares/multer";
import { OrderController } from "./order.controller";
import { OrderItemController } from "../orderItem/orderItem.controller";
import { OrderAddressController } from "../orderAddress/orderAddress.controller";
import {
  createOrderSchema,
  getOrdersQuerySchema,
  orderByIdParamsSchema,
  orderIdParamsSchema,
  orderNumberParamsSchema,
  updateOrderSchema,
  updateOrderStatusSchema,
  guestOrderSchema,
  guestOrderLookupSchema,
} from "./order.validation";
import {
  getOrderItemsQuerySchema,
  orderItemsByOrderIdParamsSchema,
} from "../orderItem/orderItem.validation";

const router = Router();
const customerOnly = auth(UserRoles.CUSTOMER);
const adminOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
const orderAccess = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN,
);
router.post(
  "/guest-checkout",
  uploadTextOnly(),
  validateRequest({ body: guestOrderSchema }),
  OrderController.placeGuestOrder,
);

router.post(
  "/guest/lookup",
  uploadTextOnly(),
  validateRequest({ body: guestOrderLookupSchema }),
  OrderController.getGuestOrderDetails,
);

router.post(
  "/",
  customerOnly,
  uploadTextOnly(),
  validateRequest({ body: createOrderSchema }),
  OrderController.placeOrder,
);
router.get(
  "/my",
  customerOnly,
  validateRequest({ query: getOrdersQuerySchema }),
  OrderController.getMyOrders,
);
router.get(
  "/my/number/:orderNumber",
  customerOnly,
  validateRequest({ params: orderNumberParamsSchema }),
  OrderController.getMyOrderByNumber,
);
router.get(
  "/my/:id",
  customerOnly,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.getMyOrderDetails,
);
router.patch(
  "/my/:id/cancel",
  customerOnly,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.cancelMyOrder,
);

router.get(
  "/",
  orderAccess,
  validateRequest({ query: getOrdersQuerySchema }),
  OrderController.getOrders,
);
router.get(
  "/number/:orderNumber",
  orderAccess,
  validateRequest({ params: orderNumberParamsSchema }),
  OrderController.getOrderByNumber,
);
router.get(
  "/:orderId/items",
  orderAccess,
  validateRequest({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema,
  }),
  OrderItemController.getOrderItemsByOrderId,
);
router.get(
  "/:orderId/address",
  orderAccess,
  validateRequest({ params: orderByIdParamsSchema }),
  OrderAddressController.getOrderAddressByOrderId,
);
router.get(
  "/:id",
  orderAccess,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.getOrderDetails,
);
router.patch(
  "/:id/update",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: orderIdParamsSchema,
    body: updateOrderSchema,
  }),
  OrderController.updateOrder,
);
router.patch(
  "/:id/status",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: orderIdParamsSchema,
    body: updateOrderStatusSchema,
  }),
  OrderController.updateOrderStatus,
);
router.patch(
  "/:id/confirm",
  adminOnly,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.confirmOrder,
);
router.patch(
  "/:id/cancel",
  orderAccess,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.cancelOrder,
);
router.delete(
  "/:id/delete",
  adminOnly,
  validateRequest({ params: orderIdParamsSchema }),
  OrderController.deleteOrder,
);

export const orderRoutes = router;
