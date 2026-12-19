import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import type {
  StockManagementType,
  StockOperationStatus,
  StockOperationType,
} from "../../../generated/prisma/enums";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  STOCK_TRANSACTION_MAX_WAIT_MS,
  STOCK_TRANSACTION_TIMEOUT_MS,
} from "./stockManagement.consts";
import type {
  TStockMovementQuery,
  TStockOperationQuery,
} from "./stockManagement.interface";
import type {
  TCreateAdjustment,
  TCreateReservation,
  TCreateStockIn,
  TCreateStockOut,
  TCreateTransfer,
  TTransferStatus,
  TUpdateOperation,
} from "./stockManagement.validations";

type Tx = Prisma.TransactionClient;
type MovementName =
  | "STOCK_IN"
  | "STOCK_OUT"
  | "ADJUSTMENT"
  | "TRANSFER_IN"
  | "TRANSFER_OUT"
  | "RESERVATION"
  | "RESERVATION_RELEASE"
  | "ORDER_DEDUCTION";
const operationInclude = {
  warehouse: { select: { id: true, name: true, code: true } },
  destinationWarehouse: { select: { id: true, name: true, code: true } },
  createdBy: { select: { id: true, name: true, email: true } },
  items: {
    include: {
      inventory: { include: { warehouse: true } },
      destinationInventory: { include: { warehouse: true } },
      variant: {
        select: {
          id: true,
          sku: true,
          product: { select: { id: true, name: true, slug: true } },
        },
      },
    },
  },
} satisfies Prisma.StockOperationsInclude;

const movementInclude = {
  inventory: {
    include: {
      warehouse: { select: { id: true, name: true, code: true } },
      variant: {
        select: {
          id: true,
          sku: true,
          product: { select: { id: true, name: true, slug: true } },
        },
      },
    },
  },
  performedBy: { select: { id: true, name: true, email: true } },
} satisfies Prisma.StockManagementsInclude;

const ensureManager = async (tx: Tx, userId: string | undefined) => {
  if (!userId)
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  const user = await tx.users.findFirst({
    where: { id: userId, isDeleted: false, status: "ACTIVE" },
    select: { id: true, role: true },
  });
  if (!user)
    throw new AppError(httpStatus.UNAUTHORIZED, "Active user not found.");
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new AppError(httpStatus.FORBIDDEN, "You cannot manage stock.");
  }
  return user.id;
};

const verifyOrderItems = async (
  tx: Tx,
  orderId: string,
  items: readonly { variantId: string; quantity: number }[],
) => {
  const existingOrder = await tx.orders.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      status: true,
      updatedAt: true,
      items: { select: { variantId: true, quantity: true } },
    },
  });
  if (!existingOrder)
    throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
  const lockedOrder = await tx.orders.updateMany({
    where: { id: orderId, updatedAt: existingOrder.updatedAt },
    data: { status: existingOrder.status },
  });
  if (lockedOrder.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Order changed concurrently. Please retry.",
    );
  }
  if (
    existingOrder.status === "CANCELLED" ||
    existingOrder.status === "FAILED"
  ) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Stock cannot be processed for a cancelled or failed order.",
    );
  }
  const orderQuantities = new Map<string, number>();
  const requestedQuantities = new Map<string, number>();
  for (const item of existingOrder.items) {
    orderQuantities.set(
      item.variantId,
      (orderQuantities.get(item.variantId) ?? 0) + item.quantity,
    );
  }
  for (const item of items) {
    requestedQuantities.set(
      item.variantId,
      (requestedQuantities.get(item.variantId) ?? 0) + item.quantity,
    );
  }
  if (
    orderQuantities.size !== requestedQuantities.size ||
    [...orderQuantities].some(
      ([variantId, quantity]) =>
        requestedQuantities.get(variantId) !== quantity,
    )
  ) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Stock item variants and quantities must match the order.",
    );
  }
};

const lockOrderForOperation = async (tx: Tx, operationId: string) => {
  const operationRef = await tx.stockOperations.findUnique({
    where: { id: operationId },
    select: { orderId: true },
  });
  if (operationRef?.orderId) {
    const order = await tx.orders.findUnique({
      where: { id: operationRef.orderId },
      select: { id: true, status: true, updatedAt: true },
    });
    if (!order) throw new AppError(httpStatus.NOT_FOUND, "Order not found.");
    const locked = await tx.orders.updateMany({
      where: { id: order.id, updatedAt: order.updatedAt },
      data: { status: order.status },
    });
    if (locked.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Order changed concurrently. Please retry.",
      );
    }
  }
};

const getWarehouseId = async (tx: Tx, requestedId?: string) => {
  const warehouse = await tx.warehouses.findFirst({
    where: {
      isDeleted: false,
      ...(requestedId ? { id: requestedId } : { isDefault: true }),
    },
    select: { id: true, updatedAt: true },
  });
  if (!warehouse) {
    throw new AppError(
      requestedId ? httpStatus.NOT_FOUND : httpStatus.INTERNAL_SERVER_ERROR,
      requestedId
        ? "Warehouse not found."
        : "The default warehouse is missing. Apply the inventory migration.",
    );
  }
  const locked = await tx.warehouses.updateMany({
    where: {
      id: warehouse.id,
      updatedAt: warehouse.updatedAt,
      isDeleted: false,
    },
    data: { isDeleted: false },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Warehouse changed concurrently. Please retry.",
    );
  }
  return warehouse.id;
};

const lockVariant = async (tx: Tx, variantId: string) => {
  const row = await tx.productVariants.findFirst({
    where: { id: variantId, isDeleted: false },
    select: { id: true, productId: true, status: true, updatedAt: true },
  });
  if (!row)
    throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
  const locked = await tx.productVariants.updateMany({
    where: {
      id: row.id,
      isDeleted: false,
      updatedAt: row.updatedAt,
    },
    data: { status: row.status },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Product variant changed concurrently. Please retry.",
    );
  }
  const product = await tx.products.findFirst({
    where: { id: row.productId, isDeleted: false },
    select: { id: true },
  });
  if (!product) throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
};

const ensureInventory = async (
  tx: Tx,
  variantId: string,
  warehouseId: string,
  reorderLevel?: number,
) => {
  const warehouse = await tx.warehouses.findFirst({
    where: { id: warehouseId, isDeleted: false },
    select: { id: true },
  });
  if (!warehouse)
    throw new AppError(httpStatus.NOT_FOUND, "Warehouse not found.");
  const variant = await tx.productVariants.findFirst({
    where: { id: variantId, isDeleted: false },
    select: { lowStockThreshold: true },
  });
  if (!variant)
    throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");

  const existing = await tx.inventories.findUnique({
    where: { variantId_warehouseId: { variantId, warehouseId } },
    select: { id: true, isDeleted: true },
  });
  if (existing?.isDeleted) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory for this variant and warehouse was deleted.",
    );
  }
  if (!existing) {
    await tx.inventories.create({
      data: {
        variantId,
        warehouseId,
        quantityOnHand: 0,
        quantityReserved: 0,
        reOrderLevel: reorderLevel ?? variant.lowStockThreshold,
      },
    });
  }
  const inventory = await tx.inventories.findUnique({
    where: { variantId_warehouseId: { variantId, warehouseId } },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true,
    },
  });
  if (!inventory || inventory.isDeleted) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory could not be initialized.",
    );
  }
  return inventory;
};

const lockInventory = async (tx: Tx, inventoryId: string) => {
  const existing = await tx.inventories.findFirst({
    where: { id: inventoryId, isDeleted: false },
    select: { id: true, updatedAt: true },
  });
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
  }
  const locked = await tx.inventories.updateMany({
    where: {
      id: inventoryId,
      isDeleted: false,
      updatedAt: existing.updatedAt,
    },
    data: { isDeleted: false },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory changed concurrently. Please retry.",
    );
  }
  const row = await tx.inventories.findUnique({ where: { id: inventoryId } });
  if (!row || row.isDeleted)
    throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
  return row;
};

const lockOperation = async (tx: Tx, operationId: string) => {
  const existing = await tx.stockOperations.findFirst({
    where: { id: operationId, isDeleted: false },
    select: { id: true, status: true, updatedAt: true },
  });
  if (!existing) {
    throw new AppError(httpStatus.NOT_FOUND, "Stock operation not found.");
  }
  const locked = await tx.stockOperations.updateMany({
    where: {
      id: operationId,
      isDeleted: false,
      updatedAt: existing.updatedAt,
    },
    data: { status: existing.status },
  });
  if (locked.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Stock operation changed concurrently. Please retry.",
    );
  }
  const operation = await tx.stockOperations.findUnique({
    where: { id: operationId },
    include: { items: { orderBy: { variantId: "asc" } } },
  });
  if (!operation || operation.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "Stock operation not found.");
  }
  return operation;
};

const syncVariantMirror = async (tx: Tx, variantId: string) => {
  const aggregate = await tx.inventories.aggregate({
    where: { variantId, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true },
  });
  await tx.productVariants.update({
    where: { id: variantId },
    data: {
      stock: aggregate._sum.quantityOnHand ?? 0,
      reservedStock: aggregate._sum.quantityReserved ?? 0,
    },
  });
};

const applyInventoryChange = async (
  tx: Tx,
  input: {
    inventoryId: string;
    performedById?: string;
    operationId: string;
    orderId?: string;
    quantity: number;
    movementType: MovementName;
    reason: string;
    idempotencySuffix: string;
    mode: "increase" | "decrease" | "reserve" | "release" | "deductReserved";
  },
) => {
  const inventory = await lockInventory(tx, input.inventoryId);
  const previousQuantity = inventory.quantityOnHand;
  const previousReserved = inventory.quantityReserved;
  let newQuantity = previousQuantity;
  let newReserved = previousReserved;

  switch (input.mode) {
    case "increase":
      newQuantity += input.quantity;
      break;
    case "decrease":
      if (previousQuantity - previousReserved < input.quantity) {
        throw new AppError(
          httpStatus.CONFLICT,
          `Insufficient available stock. Available: ${previousQuantity - previousReserved}.`,
        );
      }
      newQuantity -= input.quantity;
      break;
    case "reserve":
      if (previousQuantity - previousReserved < input.quantity) {
        throw new AppError(
          httpStatus.CONFLICT,
          `Insufficient available stock. Available: ${previousQuantity - previousReserved}.`,
        );
      }
      newReserved += input.quantity;
      break;
    case "release":
      if (previousReserved < input.quantity) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Reserved quantity is inconsistent.",
        );
      }
      newReserved -= input.quantity;
      break;
    case "deductReserved":
      if (
        previousReserved < input.quantity ||
        previousQuantity < input.quantity
      ) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Reserved quantity is inconsistent.",
        );
      }
      newQuantity -= input.quantity;
      newReserved -= input.quantity;
      break;
  }

  if (newQuantity < 0 || newReserved < 0 || newReserved > newQuantity) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Stock operation would violate inventory constraints.",
    );
  }

  const inventoryUpdate = await tx.inventories.updateMany({
    where: {
      id: inventory.id,
      isDeleted: false,
      quantityOnHand: previousQuantity,
      quantityReserved: previousReserved,
    },
    data: {
      quantityOnHand: newQuantity,
      quantityReserved: newReserved,
    },
  });
  if (inventoryUpdate.count !== 1) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory changed concurrently. Please retry the order.",
    );
  }

  await tx.stockManagements.create({
    data: {
      inventoryId: inventory.id,
      operationId: input.operationId,
      ...(input.orderId && { orderId: input.orderId }),
      ...(input.performedById && { performedById: input.performedById }),
      type: input.movementType as StockManagementType,
      quantity: input.quantity,
      stockBefore: previousQuantity,
      stockAfter: newQuantity,
      reservedBefore: previousReserved,
      reservedAfter: newReserved,
      note: input.reason.slice(0, 255),
      reason: input.reason.slice(0, 255),
      referenceId: input.operationId,
      referenceType: "StockOperation",
      idempotencyKey: `${input.operationId}:${input.idempotencySuffix}`,
    },
  });
  await syncVariantMirror(tx, inventory.variantId);
  return {
    previousQuantity,
    resultingQuantity: newQuantity,
    previousReserved,
    resultingReserved: newReserved,
    inventory,
  };
};

const createOperation = async (
  tx: Tx,
  input: {
    type: StockOperationType;
    status: StockOperationStatus;
    warehouseId: string;
    destinationWarehouseId?: string;
    orderId?: string;
    supplier?: string;
    reference?: string;
    reason?: string;
    note?: string;
    idempotencyKey?: string;
    createdById?: string;
  },
) =>
  tx.stockOperations.create({
    data: {
      type: input.type,
      status: input.status,
      warehouseId: input.warehouseId,
      ...(input.destinationWarehouseId && {
        destinationWarehouseId: input.destinationWarehouseId,
      }),
      ...(input.orderId && { orderId: input.orderId }),
      ...(input.supplier !== undefined && { supplier: input.supplier }),
      ...(input.reference !== undefined && { reference: input.reference }),
      ...(input.reason !== undefined && { reason: input.reason }),
      ...(input.note !== undefined && { note: input.note }),
      ...(input.idempotencyKey && { idempotencyKey: input.idempotencyKey }),
      ...(input.createdById && { createdById: input.createdById }),
    },
  });

const createReservationInTransaction = async (
  tx: Tx,
  input: {
    createdById?: string;
    items: readonly { variantId: string; quantity: number }[];
    idempotencyKey: string;
    orderId?: string;
    warehouseId?: string;
    note?: string;
  },
) => {
  if (input.orderId) {
    await verifyOrderItems(tx, input.orderId, input.items);
    const orderOperations = await tx.stockOperations.findMany({
      where: {
        orderId: input.orderId,
        type: { in: ["RESERVATION", "STOCK_OUT"] },
      },
      select: { id: true, type: true, status: true },
    });
    const existing = orderOperations.find(
      (operation) => operation.type === "RESERVATION",
    );
    if (existing) {
      if (existing.status === "RESERVED") return existing.id;
      throw new AppError(
        httpStatus.CONFLICT,
        "This order already has a processed reservation.",
      );
    }

    const completedStockOut = orderOperations.find(
      (operation) =>
        operation.type === "STOCK_OUT" && operation.status === "COMPLETED",
    );
    if (completedStockOut) {
      throw new AppError(
        httpStatus.CONFLICT,
        "This order already has a completed stock-out operation.",
      );
    }
  }

  const warehouseId = await getWarehouseId(tx, input.warehouseId);
  const operation = await createOperation(tx, {
    type: "RESERVATION",
    status: "RESERVED",
    warehouseId,
    ...(input.orderId && { orderId: input.orderId }),
    idempotencyKey: input.idempotencyKey,
    reason: "Order stock reservation",
    ...(input.note !== undefined && { note: input.note }),
    ...(input.createdById && { createdById: input.createdById }),
  });

  const sortedItems = [...input.items].sort((a, b) =>
    a.variantId.localeCompare(b.variantId),
  );
  const variantIds = sortedItems.map((item) => item.variantId);
  const variantLocks = await tx.productVariants.updateMany({
    where: { id: { in: variantIds }, isDeleted: false },
    data: { updatedAt: new Date() },
  });
  if (variantLocks.count !== variantIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more product variants were not found.",
    );
  }
  const variants = await tx.productVariants.findMany({
    where: { id: { in: variantIds }, isDeleted: false },
    select: {
      id: true,
      lowStockThreshold: true,
      product: { select: { isDeleted: true } },
    },
  });
  if (
    variants.length !== variantIds.length ||
    variants.some((variant) => variant.product.isDeleted)
  ) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more products or variants were not found.",
    );
  }
  const inventoryRows = await tx.inventories.findMany({
    where: { variantId: { in: variantIds }, warehouseId },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true,
    },
  });
  if (inventoryRows.some((inventory) => inventory.isDeleted)) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory for a requested variant and warehouse was deleted.",
    );
  }
  const inventoryByVariant = new Map(
    inventoryRows.map((inventory) => [inventory.variantId, inventory]),
  );
  const variantById = new Map(variants.map((variant) => [variant.id, variant]));
  const missingVariants = variantIds.filter(
    (variantId) => !inventoryByVariant.has(variantId),
  );
  if (missingVariants.length) {
    await tx.inventories.createMany({
      data: missingVariants.map((variantId) => {
        const variant = variantById.get(variantId);
        if (!variant) {
          throw new AppError(
            httpStatus.NOT_FOUND,
            "Product variant was not found.",
          );
        }
        return {
          variantId,
          warehouseId,
          quantityOnHand: 0,
          quantityReserved: 0,
          reOrderLevel: variant.lowStockThreshold,
        };
      }),
      skipDuplicates: true,
    });
  }
  const inventories = await tx.inventories.findMany({
    where: {
      variantId: { in: variantIds },
      warehouseId,
      isDeleted: false,
    },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true,
    },
  });
  if (inventories.length !== variantIds.length) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Inventory could not be initialized for every variant.",
    );
  }
  const inventoryByVariantId = new Map(
    inventories.map((inventory) => [inventory.variantId, inventory]),
  );
  const reservationRows = sortedItems.map((item) => {
    const inventory = inventoryByVariantId.get(item.variantId);
    if (!inventory) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory could not be initialized for a product variant.",
      );
    }
    if (
      inventory.quantityOnHand - inventory.quantityReserved <
      item.quantity
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        `Insufficient available stock. Available: ${inventory.quantityOnHand - inventory.quantityReserved}.`,
      );
    }
    return { item, inventory };
  });
  await tx.stockOperationItems.createMany({
    data: reservationRows.map(({ item, inventory }) => ({
      operationId: operation.id,
      inventoryId: inventory.id,
      variantId: item.variantId,
      quantity: item.quantity,
    })),
  });
  for (const { item, inventory } of reservationRows) {
    const updated = await tx.inventories.updateMany({
      where: {
        id: inventory.id,
        isDeleted: false,
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved,
      },
      data: { quantityReserved: { increment: item.quantity } },
    });
    if (updated.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory changed concurrently. Please retry the order.",
      );
    }
  }
  await tx.stockManagements.createMany({
    data: reservationRows.map(({ item, inventory }) => ({
      inventoryId: inventory.id,
      operationId: operation.id,
      ...(input.orderId && { orderId: input.orderId }),
      ...(input.createdById && { performedById: input.createdById }),
      type: "RESERVATION" as StockManagementType,
      quantity: item.quantity,
      stockBefore: inventory.quantityOnHand,
      stockAfter: inventory.quantityOnHand,
      reservedBefore: inventory.quantityReserved,
      reservedAfter: inventory.quantityReserved + item.quantity,
      note: "Order stock reservation",
      reason: "Order stock reservation",
      referenceId: operation.id,
      referenceType: "StockOperation",
      idempotencyKey: `${operation.id}:${item.variantId}:reservation`,
    })),
  });
  const inventoryTotals = await tx.inventories.groupBy({
    by: ["variantId"],
    where: { variantId: { in: variantIds }, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true },
  });
  for (const total of inventoryTotals) {
    await tx.productVariants.update({
      where: { id: total.variantId },
      data: {
        stock: total._sum.quantityOnHand ?? 0,
        reservedStock: total._sum.quantityReserved ?? 0,
      },
    });
  }

  return operation.id;
};

export const reserveOrderStockInTransaction = async (
  tx: Tx,
  input: {
    orderId: string;
    performedById?: string;
    items: readonly { variantId: string; quantity: number }[];
  },
) =>
  createReservationInTransaction(tx, {
    orderId: input.orderId,
    ...(input.performedById && { createdById: input.performedById }),
    items: input.items,
    idempotencyKey: `order-reservation:${input.orderId}`,
  });

const getOperationById = async (
  id: string,
  expectedType?: StockOperationType,
) => {
  const operation = await prisma.stockOperations.findFirst({
    where: {
      id,
      isDeleted: false,
      ...(expectedType && { type: expectedType }),
    },
    include: operationInclude,
  });
  if (!operation)
    throw new AppError(httpStatus.NOT_FOUND, "Stock operation not found.");
  return operation;
};

const listOperations = async (
  type: StockOperationType,
  query: TStockOperationQuery,
) => {
  const page = query.page;
  const limit = query.limit;
  const where: Prisma.StockOperationsWhereInput = {
    type,
    isDeleted: false,
    ...(query.status && { status: query.status as StockOperationStatus }),
    ...(query.warehouseId && { warehouseId: query.warehouseId }),
    ...(query.variantId && { items: { some: { variantId: query.variantId } } }),
    ...(query.searchTerm && {
      OR: [
        { supplier: { contains: query.searchTerm, mode: "insensitive" } },
        { reference: { contains: query.searchTerm, mode: "insensitive" } },
        { reason: { contains: query.searchTerm, mode: "insensitive" } },
        {
          items: {
            some: {
              variant: {
                sku: { contains: query.searchTerm, mode: "insensitive" },
              },
            },
          },
        },
        {
          items: {
            some: {
              variant: {
                product: {
                  name: { contains: query.searchTerm, mode: "insensitive" },
                },
              },
            },
          },
        },
      ],
    }),
    ...(query.createdAtFrom || query.createdAtTo
      ? {
          createdAt: {
            ...(query.createdAtFrom && { gte: new Date(query.createdAtFrom) }),
            ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
          },
        }
      : {}),
  };
  const [result, total] = await Promise.all([
    prisma.stockOperations.findMany({
      where,
      include: operationInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.stockOperations.count({ where }),
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  };
};

const duplicateOperation = async (idempotencyKey?: string) => {
  if (!idempotencyKey) return null;
  return prisma.stockOperations.findFirst({
    where: { idempotencyKey },
    include: operationInclude,
  });
};

const createStockInOnDB = async (
  userId: string | undefined,
  payload: TCreateStockIn,
) => {
  const idempotencyKey =
    payload.idempotencyKey ??
    (payload.reference ? `stock-in:${payload.reference}` : undefined);
  if (idempotencyKey) {
    const existing = await duplicateOperation(idempotencyKey);
    if (existing) {
      if (existing.type === "STOCK_IN") return existing;
      throw new AppError(
        httpStatus.CONFLICT,
        "Idempotency key was used by another operation.",
      );
    }
  }

  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      const operation = await createOperation(tx, {
        type: "STOCK_IN",
        status: "COMPLETED",
        warehouseId,
        ...(payload.supplier !== undefined && { supplier: payload.supplier }),
        ...(payload.reference !== undefined && {
          reference: payload.reference,
        }),
        reason: "Stock received",
        ...(payload.note !== undefined && { note: payload.note }),
        ...(idempotencyKey && { idempotencyKey }),
        createdById,
      });
      for (const item of [...payload.items].sort((a, b) =>
        a.variantId.localeCompare(b.variantId),
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId,
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity,
            ...(item.unitCost !== undefined && { unitCost: item.unitCost }),
          },
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          ...(operation.orderId && { orderId: operation.orderId }),
          quantity: item.quantity,
          movementType: "STOCK_IN",
          reason: payload.note ?? "Stock received",
          idempotencySuffix: `${item.variantId}:in`,
          mode: "increase",
        });
      }
      return operation.id;
    });
    return getOperationById(result, "STOCK_IN");
  } catch (error) {
    if (
      idempotencyKey &&
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const duplicate = await duplicateOperation(idempotencyKey);
      if (duplicate?.type === "STOCK_IN") return duplicate;
    }
    throw error;
  }
};

const createStockOutOnDB = async (
  userId: string | undefined,
  payload: TCreateStockOut,
) => {
  const existingForOrder = payload.orderId
    ? await prisma.stockOperations.findFirst({
        where: { type: "STOCK_OUT", orderId: payload.orderId },
        include: operationInclude,
      })
    : null;
  if (existingForOrder) return existingForOrder;

  const idempotencyKey =
    payload.idempotencyKey ??
    (payload.orderId ? `order-stock-out:${payload.orderId}` : undefined);
  const existing = await duplicateOperation(idempotencyKey);
  if (existing) {
    if (existing.type === "STOCK_OUT") return existing;
    throw new AppError(
      httpStatus.CONFLICT,
      "Idempotency key was used by another operation.",
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      if (payload.orderId) {
        await verifyOrderItems(tx, payload.orderId, payload.items);
        const orderReservation = await tx.stockOperations.findFirst({
          where: {
            orderId: payload.orderId,
            type: "RESERVATION",
            status: { in: ["RESERVED", "COMPLETED"] },
          },
          select: { id: true, status: true },
        });
        if (orderReservation?.status === "COMPLETED") {
          throw new AppError(
            httpStatus.CONFLICT,
            "This order was already deducted through its confirmed reservation.",
          );
        }
        if (orderReservation?.status === "RESERVED") {
          throw new AppError(
            httpStatus.CONFLICT,
            "Confirm or release this order's reservation before creating a stock-out.",
          );
        }
      }
      const operation = await createOperation(tx, {
        type: "STOCK_OUT",
        status: "COMPLETED",
        warehouseId,
        reason: payload.reason,
        ...(payload.reference !== undefined && {
          reference: payload.reference,
        }),
        ...(payload.orderId !== undefined && { orderId: payload.orderId }),
        ...(idempotencyKey && { idempotencyKey }),
        ...(payload.note !== undefined && { note: payload.note }),
        createdById,
      });
      for (const item of [...payload.items].sort((a, b) =>
        a.variantId.localeCompare(b.variantId),
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId,
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity,
          },
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          ...(operation.orderId && { orderId: operation.orderId }),
          quantity: item.quantity,
          movementType:
            payload.reason === "ORDER_FULFILLMENT"
              ? "ORDER_DEDUCTION"
              : "STOCK_OUT",
          reason: payload.reason,
          idempotencySuffix: `${item.variantId}:out`,
          mode: "decrease",
        });
      }
      return operation.id;
    });
    return getOperationById(result, "STOCK_OUT");
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const duplicate =
        (idempotencyKey ? await duplicateOperation(idempotencyKey) : null) ??
        (payload.orderId
          ? await prisma.stockOperations.findFirst({
              where: { type: "STOCK_OUT", orderId: payload.orderId },
              include: operationInclude,
            })
          : null);
      if (duplicate?.type === "STOCK_OUT") return duplicate;
    }
    throw error;
  }
};

const createAdjustmentOnDB = async (
  userId: string | undefined,
  payload: TCreateAdjustment,
) => {
  const existing = await duplicateOperation(payload.idempotencyKey);
  if (existing) {
    if (existing.type === "ADJUSTMENT") return existing;
    throw new AppError(
      httpStatus.CONFLICT,
      "Idempotency key was used by another operation.",
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      const operation = await createOperation(tx, {
        type: "ADJUSTMENT",
        status: "COMPLETED",
        warehouseId,
        reason: payload.reason,
        ...(payload.note !== undefined && { note: payload.note }),
        ...(payload.idempotencyKey && {
          idempotencyKey: payload.idempotencyKey,
        }),
        createdById,
      });
      for (const item of [...payload.items].sort((a, b) =>
        a.variantId.localeCompare(b.variantId),
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId,
        );
        const current = await lockInventory(tx, inventory.id);
        const resultingQuantity =
          item.adjustmentType === "INCREASE"
            ? current.quantityOnHand + item.quantity
            : item.adjustmentType === "DECREASE"
              ? current.quantityOnHand - item.quantity
              : item.quantity;
        if (resultingQuantity < current.quantityReserved) {
          throw new AppError(
            httpStatus.CONFLICT,
            "Adjustment cannot reduce stock below reserved quantity.",
          );
        }
        if (resultingQuantity < 0) {
          throw new AppError(
            httpStatus.CONFLICT,
            "Adjustment cannot result in negative stock.",
          );
        }
        const delta = resultingQuantity - current.quantityOnHand;
        if (delta === 0) {
          throw new AppError(
            httpStatus.BAD_REQUEST,
            "Adjustment must change physical stock.",
          );
        }
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity,
            adjustmentType: item.adjustmentType,
            previousQuantity: current.quantityOnHand,
            adjustedQuantity: item.quantity,
            resultingQuantity,
          },
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          quantity: Math.abs(delta),
          movementType: "ADJUSTMENT",
          reason: payload.reason,
          idempotencySuffix: `${item.variantId}:adjustment`,
          mode: delta > 0 ? "increase" : "decrease",
        });
      }
      return operation.id;
    });
    return getOperationById(result, "ADJUSTMENT");
  } catch (error) {
    if (
      payload.idempotencyKey &&
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const duplicate = await duplicateOperation(payload.idempotencyKey);
      if (duplicate?.type === "ADJUSTMENT") return duplicate;
    }
    throw error;
  }
};

const createTransferOnDB = async (
  userId: string | undefined,
  payload: TCreateTransfer,
) => {
  const existing = await duplicateOperation(payload.idempotencyKey);
  if (existing) {
    if (existing.type === "TRANSFER") return existing;
    throw new AppError(
      httpStatus.CONFLICT,
      "Idempotency key was used by another operation.",
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const sourceWarehouseId = await getWarehouseId(
        tx,
        payload.sourceWarehouseId,
      );
      const destinationWarehouseId = await getWarehouseId(
        tx,
        payload.destinationWarehouseId,
      );
      if (sourceWarehouseId === destinationWarehouseId) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Source and destination warehouses must differ.",
        );
      }
      const operation = await createOperation(tx, {
        type: "TRANSFER",
        status: "PENDING",
        warehouseId: sourceWarehouseId,
        destinationWarehouseId,
        reason: payload.reason,
        ...(payload.reference !== undefined && {
          reference: payload.reference,
        }),
        ...(payload.note !== undefined && { note: payload.note }),
        ...(payload.idempotencyKey && {
          idempotencyKey: payload.idempotencyKey,
        }),
        createdById,
      });
      for (const item of [...payload.items].sort((a, b) =>
        a.variantId.localeCompare(b.variantId),
      )) {
        await lockVariant(tx, item.variantId);
        const source = await ensureInventory(
          tx,
          item.variantId,
          sourceWarehouseId,
        );
        const available = source.quantityOnHand - source.quantityReserved;
        if (available < item.quantity) {
          throw new AppError(
            httpStatus.CONFLICT,
            `Insufficient source stock for variant ${item.variantId}.`,
          );
        }
        const destination = await ensureInventory(
          tx,
          item.variantId,
          destinationWarehouseId,
          source.reOrderLevel,
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: source.id,
            destinationInventoryId: destination.id,
            variantId: item.variantId,
            quantity: item.quantity,
          },
        });
      }
      return operation.id;
    });
    return getOperationById(result, "TRANSFER");
  } catch (error) {
    if (
      payload.idempotencyKey &&
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const duplicate = await duplicateOperation(payload.idempotencyKey);
      if (duplicate?.type === "TRANSFER") return duplicate;
    }
    throw error;
  }
};

const changeTransferStatus = async (
  userId: string | undefined,
  id: string,
  payload: TTransferStatus,
) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    const operation = await lockOperation(tx, id);
    if (operation.type !== "TRANSFER") {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "This record is not a stock transfer.",
      );
    }
    const currentStatus = operation.status;
    if (currentStatus === payload.status) return;

    const isAllowed =
      (currentStatus === "PENDING" &&
        ["APPROVED", "CANCELLED"].includes(payload.status)) ||
      (currentStatus === "APPROVED" &&
        ["IN_TRANSIT", "CANCELLED"].includes(payload.status)) ||
      (currentStatus === "IN_TRANSIT" &&
        ["COMPLETED", "CANCELLED"].includes(payload.status));
    if (!isAllowed) {
      throw new AppError(
        httpStatus.CONFLICT,
        `Cannot change transfer status from ${currentStatus} to ${payload.status}.`,
      );
    }

    if (
      payload.status === "IN_TRANSIT" ||
      (payload.status === "CANCELLED" && currentStatus === "IN_TRANSIT")
    ) {
      for (const item of operation.items) {
        await lockVariant(tx, item.variantId);
        await applyInventoryChange(tx, {
          inventoryId: item.inventoryId,
          performedById,
          operationId: operation.id,
          ...(operation.orderId && { orderId: operation.orderId }),
          quantity: item.quantity,
          movementType:
            payload.status === "IN_TRANSIT" ? "TRANSFER_OUT" : "TRANSFER_IN",
          reason:
            payload.status === "IN_TRANSIT"
              ? (operation.reason ?? "Transfer dispatched")
              : "Transfer cancelled; source stock restored",
          idempotencySuffix: `${item.variantId}:transfer:${payload.status}`,
          mode: payload.status === "IN_TRANSIT" ? "decrease" : "increase",
        });
      }
    }
    if (payload.status === "COMPLETED") {
      for (const item of operation.items) {
        await lockVariant(tx, item.variantId);
        if (!item.destinationInventoryId) {
          throw new AppError(
            httpStatus.INTERNAL_SERVER_ERROR,
            "Transfer destination inventory is missing.",
          );
        }
        await applyInventoryChange(tx, {
          inventoryId: item.destinationInventoryId,
          performedById,
          operationId: operation.id,
          quantity: item.quantity,
          movementType: "TRANSFER_IN",
          reason: operation.reason ?? "Transfer completed",
          idempotencySuffix: `${item.variantId}:transfer:completed`,
          mode: "increase",
        });
      }
    }
    await tx.stockOperations.update({
      where: { id: operation.id },
      data: { status: payload.status },
    });
  });
  return getOperationById(id, "TRANSFER");
};

const createReservationOnDB = async (
  userId: string | undefined,
  payload: TCreateReservation,
) => {
  const idempotencyKey =
    payload.idempotencyKey ??
    (payload.orderId ? `order-reservation:${payload.orderId}` : undefined);
  if (!idempotencyKey) {
    throw new AppError(httpStatus.BAD_REQUEST, "Idempotency key is required.");
  }
  const existingForOrder = payload.orderId
    ? await prisma.stockOperations.findFirst({
        where: {
          type: "RESERVATION",
          orderId: payload.orderId,
        },
        include: operationInclude,
      })
    : null;
  if (existingForOrder) return existingForOrder;

  const existing = await duplicateOperation(idempotencyKey);
  if (existing) {
    if (existing.type !== "RESERVATION") {
      throw new AppError(
        httpStatus.CONFLICT,
        "Idempotency key was used by another operation.",
      );
    }
    return existing;
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      return createReservationInTransaction(tx, {
        createdById,
        items: payload.items,
        idempotencyKey,
        ...(payload.orderId && { orderId: payload.orderId }),
        ...(payload.warehouseId && { warehouseId: payload.warehouseId }),
        ...(payload.note !== undefined && { note: payload.note }),
      });
    }, {
      maxWait: STOCK_TRANSACTION_MAX_WAIT_MS,
      timeout: STOCK_TRANSACTION_TIMEOUT_MS,
    });
    return getOperationById(result, "RESERVATION");
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const duplicate =
        (await duplicateOperation(idempotencyKey)) ??
        (payload.orderId
          ? await prisma.stockOperations.findFirst({
              where: {
                type: "RESERVATION",
                orderId: payload.orderId,
              },
              include: operationInclude,
            })
          : null);
      if (duplicate?.type === "RESERVATION") return duplicate;
    }
    throw error;
  }
};

const transitionReservationInTransaction = async (
  tx: Tx,
  id: string,
  performedById: string,
  transition: "RELEASED" | "COMPLETED",
) => {
  await lockOrderForOperation(tx, id);
  const operation = await lockOperation(tx, id);
  if (operation.type !== "RESERVATION") {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "This record is not a reservation.",
    );
  }
  if (operation.status === transition) return;
  if (operation.status !== "RESERVED") {
    throw new AppError(
      httpStatus.CONFLICT,
      `Cannot ${transition === "RELEASED" ? "release" : "confirm"} a ${operation.status.toLowerCase()} reservation.`,
    );
  }
  const variantIds = [
    ...new Set(operation.items.map((item) => item.variantId)),
  ].sort();
  const variantLocks = await tx.productVariants.updateMany({
    where: { id: { in: variantIds }, isDeleted: false },
    data: { updatedAt: new Date() },
  });
  if (variantLocks.count !== variantIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more product variants were not found.",
    );
  }
  const variants = await tx.productVariants.findMany({
    where: { id: { in: variantIds }, isDeleted: false },
    select: {
      id: true,
      product: { select: { isDeleted: true } },
    },
  });
  if (
    variants.length !== variantIds.length ||
    variants.some((variant) => variant.product.isDeleted)
  ) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more products or variants were not found.",
    );
  }
  const inventoryIds = [
    ...new Set(operation.items.map((item) => item.inventoryId)),
  ];
  const inventories = await tx.inventories.findMany({
    where: { id: { in: inventoryIds }, isDeleted: false },
    select: {
      id: true,
      variantId: true,
      quantityOnHand: true,
      quantityReserved: true,
    },
  });
  if (inventories.length !== inventoryIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more reservation inventories were not found.",
    );
  }
  const inventoryById = new Map(
    inventories.map((inventory) => [inventory.id, inventory]),
  );
  const movements: Prisma.StockManagementsCreateManyInput[] = [];
  for (const item of operation.items) {
    const inventory = inventoryById.get(item.inventoryId);
    if (!inventory) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Reservation inventory was not found.",
      );
    }
    if (
      inventory.variantId !== item.variantId ||
      inventory.quantityReserved < item.quantity ||
      (transition === "COMPLETED" &&
        inventory.quantityOnHand < item.quantity)
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Reserved inventory is inconsistent.",
      );
    }
    const updated =
      transition === "RELEASED"
        ? await tx.inventories.updateMany({
            where: {
              id: inventory.id,
              isDeleted: false,
              quantityOnHand: inventory.quantityOnHand,
              quantityReserved: {
                equals: inventory.quantityReserved,
                gte: item.quantity,
              },
            },
            data: { quantityReserved: { decrement: item.quantity } },
          })
        : await tx.inventories.updateMany({
            where: {
              id: inventory.id,
              isDeleted: false,
              quantityOnHand: {
                equals: inventory.quantityOnHand,
                gte: item.quantity,
              },
              quantityReserved: {
                equals: inventory.quantityReserved,
                gte: item.quantity,
              },
            },
            data: {
              quantityOnHand: { decrement: item.quantity },
              quantityReserved: { decrement: item.quantity },
            },
          });
    if (updated.count !== 1) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory changed concurrently. Please retry the order transition.",
      );
    }
    const newQuantity =
      transition === "COMPLETED"
        ? inventory.quantityOnHand - item.quantity
        : inventory.quantityOnHand;
    const newReserved = inventory.quantityReserved - item.quantity;
    movements.push({
      inventoryId: inventory.id,
      operationId: operation.id,
      ...(operation.orderId && { orderId: operation.orderId }),
      performedById,
      type:
        transition === "RELEASED"
          ? "RESERVATION_RELEASE"
          : "ORDER_DEDUCTION",
      quantity: item.quantity,
      stockBefore: inventory.quantityOnHand,
      stockAfter: newQuantity,
      reservedBefore: inventory.quantityReserved,
      reservedAfter: newReserved,
      note:
        transition === "RELEASED"
          ? "Reservation released"
          : "Order confirmed for fulfillment",
      reason:
        transition === "RELEASED"
          ? "Reservation released"
          : "Order confirmed for fulfillment",
      referenceId: operation.id,
      referenceType: "StockOperation",
      idempotencyKey: `${operation.id}:${item.variantId}:reservation:${transition.toLowerCase()}`,
    });
  }
  if (movements.length) {
    await tx.stockManagements.createMany({ data: movements });
  }
  const inventoryTotals = await tx.inventories.groupBy({
    by: ["variantId"],
    where: { variantId: { in: variantIds }, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true },
  });
  for (const total of inventoryTotals) {
    await tx.productVariants.update({
      where: { id: total.variantId },
      data: {
        stock: total._sum.quantityOnHand ?? 0,
        reservedStock: total._sum.quantityReserved ?? 0,
      },
    });
  }
  await tx.stockOperations.update({
    where: { id: operation.id },
    data: { status: transition },
  });
};

export const transitionOrderReservationInTransaction = async (
  tx: Tx,
  input: {
    orderId: string;
    performedById: string;
    transition: "RELEASED" | "COMPLETED";
  },
) => {
  const operation = await tx.stockOperations.findFirst({
    where: { orderId: input.orderId, type: "RESERVATION" },
    select: { id: true },
  });
  if (!operation) {
    throw new AppError(
      httpStatus.CONFLICT,
      "The order does not have a stock reservation.",
    );
  }
  await transitionReservationInTransaction(
    tx,
    operation.id,
    input.performedById,
    input.transition,
  );
};

const transitionReservation = async (
  userId: string | undefined,
  id: string,
  transition: "RELEASED" | "COMPLETED",
) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    await transitionReservationInTransaction(tx, id, performedById, transition);
  }, {
    maxWait: STOCK_TRANSACTION_MAX_WAIT_MS,
    timeout: STOCK_TRANSACTION_TIMEOUT_MS,
  });
  return getOperationById(id, "RESERVATION");
};

const updateOperationMetadata = async (
  userId: string | undefined,
  id: string,
  expectedType: StockOperationType,
  payload: TUpdateOperation,
) => {
  await prisma.$transaction(async (tx) => {
    await ensureManager(tx, userId);
    const operation = await lockOperation(tx, id);
    if (operation.type !== expectedType) {
      throw new AppError(httpStatus.NOT_FOUND, "Stock operation not found.");
    }
    if (payload.reason === null && expectedType !== "STOCK_IN") {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        `${expectedType === "STOCK_OUT" ? "Stock-out" : expectedType.toLowerCase()} reason is required.`,
      );
    }
    if (operation.status === "CANCELLED" || operation.status === "RELEASED") {
      throw new AppError(
        httpStatus.CONFLICT,
        "A cancelled operation cannot be edited.",
      );
    }
    await tx.stockOperations.update({
      where: { id },
      data: {
        ...(payload.supplier !== undefined && { supplier: payload.supplier }),
        ...(payload.reference !== undefined && {
          reference: payload.reference,
        }),
        ...(payload.reason !== undefined && { reason: payload.reason }),
        ...(payload.note !== undefined && { note: payload.note }),
      },
    });
  });
  return getOperationById(id, expectedType);
};

const reverseProcessedOperation = async (
  tx: Tx,
  operation: Awaited<ReturnType<typeof lockOperation>>,
  performedById: string,
) => {
  if (operation.status !== "COMPLETED") {
    throw new AppError(
      httpStatus.CONFLICT,
      "Only completed stock operations can be reversed.",
    );
  }
  if (operation.type === "STOCK_IN" || operation.type === "STOCK_OUT") {
    for (const item of operation.items) {
      await lockVariant(tx, item.variantId);
      await applyInventoryChange(tx, {
        inventoryId: item.inventoryId,
        performedById,
        operationId: operation.id,
        ...(operation.orderId && { orderId: operation.orderId }),
        quantity: item.quantity,
        movementType: operation.type === "STOCK_IN" ? "STOCK_OUT" : "STOCK_IN",
        reason: `Reversal of ${operation.type.toLowerCase()} ${operation.id}`,
        idempotencySuffix: `${item.variantId}:reversal`,
        mode: operation.type === "STOCK_IN" ? "decrease" : "increase",
      });
    }
  } else if (operation.type === "ADJUSTMENT") {
    for (const item of operation.items) {
      await lockVariant(tx, item.variantId);
      if (item.previousQuantity === null || item.resultingQuantity === null) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Adjustment audit data is incomplete.",
        );
      }
      const signedDelta = item.resultingQuantity - item.previousQuantity;
      if (signedDelta === 0) continue;
      await applyInventoryChange(tx, {
        inventoryId: item.inventoryId,
        performedById,
        operationId: operation.id,
        quantity: Math.abs(signedDelta),
        movementType: "ADJUSTMENT",
        reason: `Reversal of adjustment ${operation.id}`,
        idempotencySuffix: `${item.variantId}:reversal`,
        mode: signedDelta > 0 ? "decrease" : "increase",
      });
    }
  } else {
    throw new AppError(
      httpStatus.CONFLICT,
      "This operation must be reversed using its dedicated action.",
    );
  }
  await tx.stockOperations.update({
    where: { id: operation.id },
    data: { status: "CANCELLED" },
  });
};

const cancelOperation = async (
  userId: string | undefined,
  id: string,
  expectedType: StockOperationType,
) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    await lockOrderForOperation(tx, id);
    const operation = await lockOperation(tx, id);
    if (operation.type !== expectedType) {
      throw new AppError(httpStatus.NOT_FOUND, "Stock operation not found.");
    }
    if (operation.status === "CANCELLED") return;
    if (operation.type === "TRANSFER") {
      if (operation.status === "IN_TRANSIT") {
        for (const item of operation.items) {
          await lockVariant(tx, item.variantId);
          await applyInventoryChange(tx, {
            inventoryId: item.inventoryId,
            performedById,
            operationId: operation.id,
            ...(operation.orderId && { orderId: operation.orderId }),
            quantity: item.quantity,
            movementType: "TRANSFER_IN",
            reason: "Transfer cancelled; source stock restored",
            idempotencySuffix: `${item.variantId}:transfer:cancelled`,
            mode: "increase",
          });
        }
      } else if (
        operation.status !== "PENDING" &&
        operation.status !== "APPROVED"
      ) {
        throw new AppError(
          httpStatus.CONFLICT,
          "Completed transfers cannot be deleted.",
        );
      }
      await tx.stockOperations.update({
        where: { id },
        data: { status: "CANCELLED" },
      });
      return;
    }
    if (operation.type === "RESERVATION") {
      if (operation.status === "RESERVED") {
        for (const item of operation.items) {
          await lockVariant(tx, item.variantId);
          await applyInventoryChange(tx, {
            inventoryId: item.inventoryId,
            performedById,
            operationId: operation.id,
            ...(operation.orderId && { orderId: operation.orderId }),
            quantity: item.quantity,
            movementType: "RESERVATION_RELEASE",
            reason: "Reservation released by deletion request",
            idempotencySuffix: `${item.variantId}:reservation:delete`,
            mode: "release",
          });
        }
        await tx.stockOperations.update({
          where: { id },
          data: { status: "RELEASED" },
        });
        return;
      }
      throw new AppError(
        httpStatus.CONFLICT,
        "Processed reservations cannot be deleted.",
      );
    }
    await reverseProcessedOperation(tx, operation, performedById);
  });
  return getOperationById(id, expectedType);
};

const listMovements = async (
  query: TStockMovementQuery,
  productId?: string,
) => {
  const page = query.page;
  const limit = query.limit;
  const conditions: Prisma.StockManagementsWhereInput[] = [];
  if (query.movementType) {
    conditions.push({ type: query.movementType as StockManagementType });
  }
  if (query.variantId)
    conditions.push({ inventory: { variantId: query.variantId } });
  if (query.warehouseId)
    conditions.push({ inventory: { warehouseId: query.warehouseId } });
  const movementProductId = productId ?? query.productId;
  if (movementProductId) {
    conditions.push({
      inventory: {
        variant: { productId: movementProductId },
      },
    });
  }
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { note: { contains: query.searchTerm, mode: "insensitive" } },
        { reason: { contains: query.searchTerm, mode: "insensitive" } },
        { referenceId: { contains: query.searchTerm, mode: "insensitive" } },
        {
          inventory: {
            variant: {
              sku: { contains: query.searchTerm, mode: "insensitive" },
            },
          },
        },
      ],
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    conditions.push({
      createdAt: {
        ...(query.createdAtFrom && { gte: new Date(query.createdAtFrom) }),
        ...(query.createdAtTo && { lte: new Date(query.createdAtTo) }),
      },
    });
  }
  const where: Prisma.StockManagementsWhereInput = {
    isDeleted: false,
    AND: conditions,
  };
  const [result, total] = await Promise.all([
    prisma.stockManagements.findMany({
      where,
      include: movementInclude,
      orderBy: { createdAt: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.stockManagements.count({ where }),
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  };
};

const getMovementById = async (id: string) => {
  const movement = await prisma.stockManagements.findFirst({
    where: { id, isDeleted: false },
    include: movementInclude,
  });
  if (!movement)
    throw new AppError(httpStatus.NOT_FOUND, "Stock movement not found.");
  return movement;
};

const getReservation = (id: string) => getOperationById(id, "RESERVATION");

const listStockIn = (query: TStockOperationQuery) =>
  listOperations("STOCK_IN", query);
const getStockIn = (id: string) => getOperationById(id, "STOCK_IN");
const updateStockIn = (
  userId: string | undefined,
  id: string,
  payload: TUpdateOperation,
) => updateOperationMetadata(userId, id, "STOCK_IN", payload);
const deleteStockIn = (userId: string | undefined, id: string) =>
  cancelOperation(userId, id, "STOCK_IN");

const listStockOut = (query: TStockOperationQuery) =>
  listOperations("STOCK_OUT", query);
const getStockOut = (id: string) => getOperationById(id, "STOCK_OUT");
const updateStockOut = (
  userId: string | undefined,
  id: string,
  payload: TUpdateOperation,
) => updateOperationMetadata(userId, id, "STOCK_OUT", payload);
const deleteStockOut = (userId: string | undefined, id: string) =>
  cancelOperation(userId, id, "STOCK_OUT");

const listAdjustments = (query: TStockOperationQuery) =>
  listOperations("ADJUSTMENT", query);
const getAdjustment = (id: string) => getOperationById(id, "ADJUSTMENT");
const updateAdjustment = (
  userId: string | undefined,
  id: string,
  payload: TUpdateOperation,
) => updateOperationMetadata(userId, id, "ADJUSTMENT", payload);
const deleteAdjustment = (userId: string | undefined, id: string) =>
  cancelOperation(userId, id, "ADJUSTMENT");

const listTransfers = (query: TStockOperationQuery) =>
  listOperations("TRANSFER", query);
const getTransfer = (id: string) => getOperationById(id, "TRANSFER");
const updateTransfer = (
  userId: string | undefined,
  id: string,
  payload: TUpdateOperation,
) => updateOperationMetadata(userId, id, "TRANSFER", payload);
const deleteTransfer = (userId: string | undefined, id: string) =>
  cancelOperation(userId, id, "TRANSFER");

const listReservations = (query: TStockOperationQuery) =>
  listOperations("RESERVATION", query);
const releaseReservation = (userId: string | undefined, id: string) =>
  transitionReservation(userId, id, "RELEASED");
const confirmReservation = (userId: string | undefined, id: string) =>
  transitionReservation(userId, id, "COMPLETED");
const deleteReservation = (userId: string | undefined, id: string) =>
  cancelOperation(userId, id, "RESERVATION");

export const StockManagementServices = {
  createStockInOnDB,
  listStockIn,
  getStockIn,
  updateStockIn,
  deleteStockIn,

  createStockOutOnDB,
  listStockOut,
  getStockOut,
  updateStockOut,
  deleteStockOut,

  createAdjustmentOnDB,
  listAdjustments,
  getAdjustment,
  updateAdjustment,
  deleteAdjustment,

  createTransferOnDB,
  listTransfers,
  getTransfer,
  updateTransfer,
  changeTransferStatus,
  deleteTransfer,

  createReservationOnDB,
  listReservations,
  getReservation,
  releaseReservation,
  confirmReservation,
  deleteReservation,

  listMovements,
  getMovementById,
};
