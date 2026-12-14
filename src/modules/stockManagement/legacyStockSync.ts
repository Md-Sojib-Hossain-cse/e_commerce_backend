import { randomUUID } from "crypto";
import httpStatus from "http-status";
import type { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";

type Tx = Prisma.TransactionClient;

export const lockDefaultWarehouse = async (tx: Tx) => {
  const warehouse = await tx.warehouses.findFirst({
    where: { isDefault: true, isDeleted: false },
    select: { id: true },
  });
  if (!warehouse) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "The default warehouse is missing. Apply the inventory migration.",
    );
  }
  const rows = await tx.$queryRaw<{ id: string }[]>`
    SELECT "id" FROM "Warehouses"
    WHERE "id" = ${warehouse.id}::uuid AND "isDeleted" = false
    FOR SHARE
  `;
  if (!rows[0]) {
    throw new AppError(httpStatus.NOT_FOUND, "Default warehouse not found.");
  }
  return warehouse.id;
};

export const syncLegacyVariantInventory = async (
  tx: Tx,
  input: {
    variantId: string;
    stock?: number;
    reservedStock?: number;
    lowStockThreshold?: number;
    performedById: string;
  },
) => {
  const defaultWarehouseId = await lockDefaultWarehouse(tx);

  const variantRows = await tx.$queryRaw<
    { id: string; stock: number; reservedStock: number; lowStockThreshold: number }[]
  >`
    SELECT "id", "stock", "reservedStock", "lowStockThreshold"
    FROM "ProductVariants"
    WHERE "id" = ${input.variantId}::uuid AND "isDeleted" = false
    FOR UPDATE
  `;
  const variant = variantRows[0];
  if (!variant) {
    throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
  }

  let inventories = await tx.inventories.findMany({
    where: { variantId: input.variantId, isDeleted: false },
    orderBy: [{ warehouseId: "asc" }, { id: "asc" }],
  });
  let defaultInventory = inventories.find(
    (inventory) => inventory.warehouseId === defaultWarehouseId,
  );
  if (!defaultInventory) {
    defaultInventory = await tx.inventories.create({
      data: {
        variantId: input.variantId,
        warehouseId: defaultWarehouseId,
        quantityOnHand: 0,
        quantityReserved: 0,
        reOrderLevel: input.lowStockThreshold ?? variant.lowStockThreshold,
      },
    });
    inventories = [...inventories, defaultInventory].sort((a, b) =>
      a.warehouseId.localeCompare(b.warehouseId),
    );
  }

  for (const inventory of inventories) {
    await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "Inventories"
      WHERE "id" = ${inventory.id}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
  }

  const initial = new Map(
    inventories.map((inventory) => [
      inventory.id,
      {
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved,
      },
    ]),
  );
  const state = new Map(
    inventories.map((inventory) => [
      inventory.id,
      {
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved,
      },
    ]),
  );
  const getTotal = (key: "quantityOnHand" | "quantityReserved") =>
    [...state.values()].reduce((total, inventory) => total + inventory[key], 0);
  const targetStock = input.stock ?? getTotal("quantityOnHand");
  const targetReservedStock =
    input.reservedStock ?? getTotal("quantityReserved");
  const targetLowStockThreshold =
    input.lowStockThreshold ?? variant.lowStockThreshold;
  if (
    targetStock < 0 ||
    targetReservedStock < 0 ||
    targetReservedStock > targetStock
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid physical or reserved stock.");
  }

  const releaseQuantity = Math.max(
    0,
    getTotal("quantityReserved") - targetReservedStock,
  );
  let remaining = releaseQuantity;
  for (const inventory of inventories) {
    if (!remaining) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const amount = Math.min(remaining, current.quantityReserved);
    current.quantityReserved -= amount;
    remaining -= amount;
  }

  const physicalIncrease = Math.max(
    0,
    targetStock - getTotal("quantityOnHand"),
  );
  if (physicalIncrease) {
    const current = state.get(defaultInventory.id);
    if (!current) throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Inventory state is missing.");
    current.quantityOnHand += physicalIncrease;
  }

  let physicalDecrease = Math.max(
    0,
    getTotal("quantityOnHand") - targetStock,
  );
  for (const inventory of inventories) {
    if (!physicalDecrease) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const available = current.quantityOnHand - current.quantityReserved;
    const amount = Math.min(physicalDecrease, available);
    current.quantityOnHand -= amount;
    physicalDecrease -= amount;
  }
  if (physicalDecrease) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Legacy stock update cannot reduce stock below reserved quantities.",
    );
  }

  let reserveIncrease = Math.max(
    0,
    targetReservedStock - getTotal("quantityReserved"),
  );
  for (const inventory of inventories) {
    if (!reserveIncrease) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const available = current.quantityOnHand - current.quantityReserved;
    const amount = Math.min(reserveIncrease, available);
    current.quantityReserved += amount;
    reserveIncrease -= amount;
  }
  if (reserveIncrease) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Legacy reserved stock exceeds physical stock.",
    );
  }

  for (const inventory of inventories) {
    const current = state.get(inventory.id);
    if (!current || current.quantityReserved > current.quantityOnHand) {
      throw new AppError(httpStatus.CONFLICT, "Inventory stock values are inconsistent.");
    }
    await tx.inventories.update({
      where: { id: inventory.id },
      data: {
        quantityOnHand: current.quantityOnHand,
        quantityReserved: current.quantityReserved,
        ...(        inventory.warehouseId === defaultWarehouseId && {
          reOrderLevel: targetLowStockThreshold,
        }),
      },
    });
  }

  const changed = inventories.filter((inventory) => {
    const before = initial.get(inventory.id);
    const after = state.get(inventory.id);
    return (
      before !== undefined &&
      after !== undefined &&
      (before.quantityOnHand !== after.quantityOnHand ||
        before.quantityReserved !== after.quantityReserved)
    );
  });

  if (changed.length) {
    const hasPhysicalChange = changed.some((inventory) => {
      const before = initial.get(inventory.id);
      const after = state.get(inventory.id);
      return before?.quantityOnHand !== after?.quantityOnHand;
    });
    const operationId = randomUUID();
    await tx.stockOperations.create({
      data: {
        id: operationId,
        type: hasPhysicalChange ? "ADJUSTMENT" : "RESERVATION",
        status: "COMPLETED",
        warehouseId: defaultWarehouseId,
        reason: "Stock synchronized through the existing product API",
        createdById: input.performedById,
      },
    });

    for (const inventory of changed) {
      const before = initial.get(inventory.id);
      const after = state.get(inventory.id);
      if (!before || !after) continue;
      const physicalDelta = after.quantityOnHand - before.quantityOnHand;
      const reservedDelta = after.quantityReserved - before.quantityReserved;
      await tx.stockOperationItems.create({
        data: {
          operationId,
          inventoryId: inventory.id,
          variantId: input.variantId,
          quantity: Math.max(Math.abs(physicalDelta), Math.abs(reservedDelta)),
          ...(physicalDelta !== 0 && {
            adjustmentType: physicalDelta > 0 ? "INCREASE" : "DECREASE",
            previousQuantity: before.quantityOnHand,
            adjustedQuantity: Math.abs(physicalDelta),
            resultingQuantity: after.quantityOnHand,
          }),
        },
      });

      if (physicalDelta !== 0) {
        await tx.stockManagements.create({
          data: {
            inventoryId: inventory.id,
            operationId,
            performedById: input.performedById,
            type: "ADJUSTMENT",
            quantity: Math.abs(physicalDelta),
            stockBefore: before.quantityOnHand,
            stockAfter: after.quantityOnHand,
            reservedBefore: before.quantityReserved,
            reservedAfter: after.quantityReserved,
            note: "Stock synchronized through the existing product API",
            reason: "Stock synchronized through the existing product API",
            referenceId: operationId,
            referenceType: "StockOperation",
            idempotencyKey: `${operationId}:${inventory.id}:physical`,
          },
        });
      }
      if (reservedDelta !== 0) {
        await tx.stockManagements.create({
          data: {
            inventoryId: inventory.id,
            operationId,
            performedById: input.performedById,
            type: reservedDelta > 0 ? "RESERVED" : "RELEASED",
            quantity: Math.abs(reservedDelta),
            stockBefore: before.quantityOnHand,
            stockAfter: after.quantityOnHand,
            reservedBefore: before.quantityReserved,
            reservedAfter: after.quantityReserved,
            note: "Reserved stock synchronized through the existing product API",
            reason: "Reserved stock synchronized through the existing product API",
            referenceId: operationId,
            referenceType: "StockOperation",
            idempotencyKey: `${operationId}:${inventory.id}:reserved`,
          },
        });
      }
    }
  }

  await tx.productVariants.update({
    where: { id: input.variantId },
    data: {
      stock: targetStock,
      reservedStock: targetReservedStock,
      lowStockThreshold: targetLowStockThreshold,
    },
  });
};
