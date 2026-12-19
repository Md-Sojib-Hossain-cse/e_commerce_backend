import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { OrderAddressController } from "./orderAddress.controller";
import {
  getOrderAddressesQuerySchema,
  orderAddressByOrderIdParamsSchema,
  orderAddressIdParamsSchema,
  updateOrderAddressSchema,
} from "./orderAddress.validation";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();
const customerOnly = auth(UserRoles.CUSTOMER);
const adminOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);

router.get(
  "/my/order/:orderId",
  customerOnly,
  validateRequest({ params: orderAddressByOrderIdParamsSchema }),
  OrderAddressController.getMyOrderAddress,
);
router.patch(
  "/:id",
  auth(UserRoles.CUSTOMER, UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    params: orderAddressIdParamsSchema,
    body: updateOrderAddressSchema,
  }),
  OrderAddressController.updateOrderAddress,
);
router.get(
  "/",
  adminOnly,
  validateRequest({ query: getOrderAddressesQuerySchema }),
  OrderAddressController.getAllOrderAddresses,
);
router.get(
  "/order/:orderId",
  adminOnly,
  validateRequest({ params: orderAddressByOrderIdParamsSchema }),
  OrderAddressController.getOrderAddressByOrderId,
);
router.get(
  "/:id",
  adminOnly,
  validateRequest({ params: orderAddressIdParamsSchema }),
  OrderAddressController.getOrderAddressById,
);
export const orderAddressRoutes = router;
