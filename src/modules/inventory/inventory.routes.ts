import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { InventoryController } from "./inventory.controller";
import {
  createInventorySchema,
  createWarehouseSchema,
  inventoryIdParamsSchema,
  inventoryQuerySchema,
  productIdParamsSchema,
  updateInventorySchema,
  updateWarehouseSchema,
  variantIdParamsSchema,
  warehouseIdParamsSchema,
  warehouseQuerySchema,
} from "./inventory.validations";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();
const adminOnly = auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN);

router.post(
  "/warehouses",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createWarehouseSchema }),
  InventoryController.createWarehouse,
);
router.get(
  "/warehouses",
  adminOnly,
  validateRequest({ query: warehouseQuerySchema }),
  InventoryController.getAllWarehouses,
);
router.patch(
  "/warehouses/:id",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: warehouseIdParamsSchema,
    body: updateWarehouseSchema,
  }),
  InventoryController.updateWarehouse,
);
router.delete(
  "/warehouses/:id",
  adminOnly,
  validateRequest({ params: warehouseIdParamsSchema }),
  InventoryController.deleteWarehouse,
);

router.get("/summary", adminOnly, InventoryController.getInventorySummary);
router.get(
  "/low-stock",
  adminOnly,
  validateRequest({ query: inventoryQuerySchema }),
  InventoryController.getLowStock,
);
router.get(
  "/out-of-stock",
  adminOnly,
  validateRequest({ query: inventoryQuerySchema }),
  InventoryController.getOutOfStock,
);
router.get(
  "/product/:productId",
  adminOnly,
  validateRequest({
    params: productIdParamsSchema,
    query: inventoryQuerySchema,
  }),
  InventoryController.getProductInventory,
);
router.get(
  "/variant/:variantId",
  adminOnly,
  validateRequest({
    params: variantIdParamsSchema,
    query: inventoryQuerySchema,
  }),
  InventoryController.getVariantInventory,
);
router.post(
  "/",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createInventorySchema }),
  InventoryController.createInventory,
);
router.get(
  "/",
  adminOnly,
  validateRequest({ query: inventoryQuerySchema }),
  InventoryController.getAllInventory,
);
router.get(
  "/:id",
  adminOnly,
  validateRequest({ params: inventoryIdParamsSchema }),
  InventoryController.getInventoryById,
);
router.patch(
  "/:id",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: inventoryIdParamsSchema,
    body: updateInventorySchema,
  }),
  InventoryController.updateInventory,
);
router.delete(
  "/:id",
  adminOnly,
  validateRequest({ params: inventoryIdParamsSchema }),
  InventoryController.deleteInventory,
);

export const inventoryRoutes = router;
