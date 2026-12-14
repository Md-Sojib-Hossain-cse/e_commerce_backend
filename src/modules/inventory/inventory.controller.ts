import httpStatus from "http-status";
import type { Request, Response } from "express";
import AppError from "../../errors/appError";
import catchAsync from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import type { TInventoryQuery, TWarehouseQuery } from "./inventory.interface";
import { InventoryServices } from "./inventory.service";
import type {
  TCreateInventory,
  TCreateWarehouse,
  TUpdateInventory,
  TUpdateWarehouse,
} from "./inventory.validations";

const routeId = (req: Request, key: string) => {
  const value = req.params[key];
  if (typeof value !== "string") {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${key}.`);
  }
  return value;
};

const createInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.createInventoryOnDB(
    req.body as TCreateInventory,
  );
  sendResponse(res, {
    success: true,
    message: "Inventory created successfully.",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});

const getAllInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getAllInventoryFromDB(
    req.query as unknown as TInventoryQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Inventory records retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const getInventoryById = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getInventoryByIdFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Inventory record retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getProductInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getInventoryByRelation(
    "productId",
    routeId(req, "productId"),
    req.query as unknown as TInventoryQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Product inventory retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const getVariantInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getInventoryByRelation(
    "variantId",
    routeId(req, "variantId"),
    req.query as unknown as TInventoryQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Variant inventory retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const getInventorySummary = catchAsync(async (_req: Request, res: Response) => {
  const result = await InventoryServices.getInventorySummaryFromDB();
  sendResponse(res, {
    success: true,
    message: "Inventory summary retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const getLowStock = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getInventoryStateList(
    "low",
    req.query as unknown as TInventoryQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Low-stock inventory retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const getOutOfStock = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getInventoryStateList(
    "out",
    req.query as unknown as TInventoryQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Out-of-stock inventory retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const updateInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.updateInventoryOnDB(
    routeId(req, "id"),
    req.body as TUpdateInventory,
  );
  sendResponse(res, {
    success: true,
    message: "Inventory settings updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteInventory = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.deleteInventoryFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Inventory soft-deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const createWarehouse = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.createWarehouseOnDB(
    req.body as TCreateWarehouse,
  );
  sendResponse(res, {
    success: true,
    message: "Warehouse created successfully.",
    statusCode: httpStatus.CREATED,
    data: result,
  });
});

const getAllWarehouses = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.getAllWarehousesFromDB(
    req.query as unknown as TWarehouseQuery,
  );
  sendResponse(res, {
    success: true,
    message: "Warehouses retrieved successfully.",
    statusCode: httpStatus.OK,
    data: result.result,
    meta: result.meta,
  });
});

const updateWarehouse = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.updateWarehouseOnDB(
    routeId(req, "id"),
    req.body as TUpdateWarehouse,
  );
  sendResponse(res, {
    success: true,
    message: "Warehouse updated successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

const deleteWarehouse = catchAsync(async (req: Request, res: Response) => {
  const result = await InventoryServices.deleteWarehouseFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Warehouse soft-deleted successfully.",
    statusCode: httpStatus.OK,
    data: result,
  });
});

export const InventoryController = {
  createInventory,
  getAllInventory,
  getInventoryById,
  getProductInventory,
  getVariantInventory,
  getInventorySummary,
  getLowStock,
  getOutOfStock,
  updateInventory,
  deleteInventory,
  createWarehouse,
  getAllWarehouses,
  updateWarehouse,
  deleteWarehouse,
};