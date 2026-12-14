import { Router } from "express";
import { UserRoles } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import validateRequest from "../../middlewares/validateRequest";
import { StockManagementController } from "./stockManagement.controller";
import {
  createAdjustmentSchema,
  createReservationSchema,
  createStockInSchema,
  createStockOutSchema,
  createTransferSchema,
  operationIdParamsSchema,
  productMovementParamsSchema,
  stockMovementQuerySchema,
  stockOperationQuerySchema,
  transferStatusSchema,
  updateOperationSchema,
  updateStockOutSchema,
} from "./stockManagement.validations";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();
const adminOnly = auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN);

router.post(
  "/in",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createStockInSchema }),
  StockManagementController.createStockIn,
);
router.get(
  "/in",
  adminOnly,
  validateRequest({ query: stockOperationQuerySchema }),
  StockManagementController.listStockIn,
);
router.get(
  "/in/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getStockIn,
);
router.patch(
  "/in/:id/update",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: operationIdParamsSchema,
    body: updateOperationSchema,
  }),
  StockManagementController.updateStockIn,
);
router.delete(
  "/in/:id/delete",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.deleteStockIn,
);

router.post(
  "/out",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createStockOutSchema }),
  StockManagementController.createStockOut,
);
router.get(
  "/out",
  adminOnly,
  validateRequest({ query: stockOperationQuerySchema }),
  StockManagementController.listStockOut,
);
router.get(
  "/out/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getStockOut,
);
router.patch(
  "/out/:id/update",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: operationIdParamsSchema,
    body: updateStockOutSchema,
  }),
  StockManagementController.updateStockOut,
);
router.delete(
  "/out/:id/delete",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.deleteStockOut,
);

router.post(
  "/adjustments",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createAdjustmentSchema }),
  StockManagementController.createAdjustment,
);
router.get(
  "/adjustments",
  adminOnly,
  validateRequest({ query: stockOperationQuerySchema }),
  StockManagementController.listAdjustments,
);
router.get(
  "/adjustments/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getAdjustment,
);
router.patch(
  "/adjustments/:id/update",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: operationIdParamsSchema,
    body: updateOperationSchema,
  }),
  StockManagementController.updateAdjustment,
);
router.delete(
  "/adjustments/:id/delete",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.deleteAdjustment,
);

router.post(
  "/transfers",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createTransferSchema }),
  StockManagementController.createTransfer,
);
router.get(
  "/transfers",
  adminOnly,
  validateRequest({ query: stockOperationQuerySchema }),
  StockManagementController.listTransfers,
);
router.get(
  "/transfers/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getTransfer,
);
router.patch(
  "/transfers/:id/status",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: operationIdParamsSchema,
    body: transferStatusSchema,
  }),
  StockManagementController.changeTransferStatus,
);
router.patch(
  "/transfers/:id/update",
  adminOnly,
  uploadTextOnly(),
  validateRequest({
    params: operationIdParamsSchema,
    body: updateOperationSchema,
  }),
  StockManagementController.updateTransfer,
);
router.delete(
  "/transfers/:id/delete",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.deleteTransfer,
);

router.post(
  "/reservations",
  adminOnly,
  uploadTextOnly(),
  validateRequest({ body: createReservationSchema }),
  StockManagementController.createReservation,
);
router.get(
  "/reservations",
  adminOnly,
  validateRequest({ query: stockOperationQuerySchema }),
  StockManagementController.listReservations,
);
router.get(
  "/reservations/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getReservation,
);
router.patch(
  "/reservations/:id/release",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.releaseReservation,
);
router.patch(
  "/reservations/:id/confirm",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.confirmReservation,
);
router.delete(
  "/reservations/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.deleteReservation,
);

router.get(
  "/product/:productId/movements",
  adminOnly,
  validateRequest({
    params: productMovementParamsSchema,
    query: stockMovementQuerySchema,
  }),
  StockManagementController.listProductMovements,
);
router.get(
  "/movements",
  adminOnly,
  validateRequest({ query: stockMovementQuerySchema }),
  StockManagementController.listMovements,
);
router.get(
  "/movements/:id",
  adminOnly,
  validateRequest({ params: operationIdParamsSchema }),
  StockManagementController.getMovement,
);

export const stockManagementRoutes = router;
