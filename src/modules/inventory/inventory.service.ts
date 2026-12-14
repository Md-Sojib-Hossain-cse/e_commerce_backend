import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  DEFAULT_WAREHOUSE_CODE,
  DEFAULT_WAREHOUSE_NAME,
  inventorySortableFields,
  warehouseSortableFields,
} from "./inventory.consts";
import type { TInventoryQuery, TWarehouseQuery } from "./inventory.interface";
import type {
  TCreateInventory,
  TCreateWarehouse,
  TUpdateInventory,
  TUpdateWarehouse,
} from "./inventory.validations";

const inventoryInclude = {
  variant: {
    select: {
      id: true,
      sku: true,
      product: { select: { id: true, name: true, slug: true } },
    },
  },
  warehouse: { select: { id: true, name: true, code: true } },
} satisfies Prisma.InventoriesInclude;

const withAvailableQuantity = <
  T extends { quantityOnHand: number; quantityReserved: number },
>(
  inventory: T,
) => ({
  ...inventory,
  availableQuantity: inventory.quantityOnHand - inventory.quantityReserved,
});

const dateFilter = (from?: string, to?: string) =>
  from !== undefined || to !== undefined
    ? {
        createdAt: {
          ...(from !== undefined && { gte: new Date(from) }),
          ...(to !== undefined && { lte: new Date(to) }),
        },
      }
    : {};

const getDefaultWarehouse = async (
  tx: Prisma.TransactionClient | typeof prisma,
) => {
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
  return warehouse;
};

const createInventoryOnDB = async (payload: TCreateInventory) => {
  try {
    const inventory = await prisma.$transaction(async (tx) => {
      const warehouse = payload.warehouseId
        ? await tx.warehouses.findFirst({
            where: { id: payload.warehouseId, isDeleted: false },
            select: { id: true },
          })
        : await getDefaultWarehouse(tx);
      if (!warehouse) throw new AppError(httpStatus.NOT_FOUND, "Warehouse not found.");
      const warehouseRows = await tx.$queryRaw<{ id: string }[]>`
        SELECT "id" FROM "Warehouses"
        WHERE "id" = ${warehouse.id}::uuid AND "isDeleted" = false
        FOR SHARE
      `;
      if (!warehouseRows[0]) {
        throw new AppError(httpStatus.NOT_FOUND, "Warehouse not found.");
      }

      const variantRows = await tx.$queryRaw<
        { id: string; productId: string; lowStockThreshold: number }[]
      >`
        SELECT v."id", v."productId", v."lowStockThreshold"
        FROM "ProductVariants" v
        JOIN "Products" p ON p."id" = v."productId"
        WHERE v."id" = ${payload.variantId}::uuid
          AND v."isDeleted" = false AND p."isDeleted" = false
        FOR UPDATE OF v
      `;
      const variant = variantRows[0];
      if (!variant) {
        throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
      }

      return tx.inventories.create({
        data: {
          variantId: variant.id,
          warehouseId: warehouse.id,
          quantityOnHand: 0,
          quantityReserved: 0,
          reOrderLevel: payload.reOrderLevel ?? variant.lowStockThreshold,
        },
        include: inventoryInclude,
      });
    });
    return withAvailableQuantity(inventory);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory already exists for this variant and warehouse.",
      );
    }
    throw error;
  }
};

const getAllInventoryFromDB = async (
  query: TInventoryQuery,
  state?: "low" | "out",
) => {
  const page = query.page;
  const limit = query.limit;
  const sortBy = inventorySortableFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";
  const sortColumns = {
    createdAt: Prisma.raw('i."createdAt"'),
    updatedAt: Prisma.raw('i."updatedAt"'),
    quantityOnHand: Prisma.raw('i."quantityOnHand"'),
    quantityReserved: Prisma.raw('i."quantityReserved"'),
    reOrderLevel: Prisma.raw('i."reOrderLevel"'),
  };
  const computedStockFilter = state !== undefined || query.lowStock !== undefined;
  if (computedStockFilter) {
    const clauses: Prisma.Sql[] = [
      Prisma.sql`i."isDeleted" = false`,
      Prisma.sql`v."isDeleted" = false`,
      Prisma.sql`p."isDeleted" = false`,
      Prisma.sql`w."isDeleted" = false`,
    ];
    if (query.productId) clauses.push(Prisma.sql`v."productId" = ${query.productId}::uuid`);
    if (query.variantId) clauses.push(Prisma.sql`i."variantId" = ${query.variantId}::uuid`);
    if (query.warehouseId) clauses.push(Prisma.sql`i."warehouseId" = ${query.warehouseId}::uuid`);
    if (query.createdAtFrom) {
      clauses.push(Prisma.sql`i."createdAt" >= ${new Date(query.createdAtFrom)}`);
    }
    if (query.createdAtTo) {
      clauses.push(Prisma.sql`i."createdAt" <= ${new Date(query.createdAtTo)}`);
    }
    if (query.searchTerm) {
      const search = `%${query.searchTerm}%`;
      clauses.push(Prisma.sql`(
        v."sku" ILIKE ${search} OR p."name" ILIKE ${search} OR w."name" ILIKE ${search}
      )`);
    }
    if (state === "out") {
      clauses.push(Prisma.sql`(i."quantityOnHand" - i."quantityReserved") <= 0`);
    } else if (state === "low" || query.lowStock === true) {
      clauses.push(Prisma.sql`(i."quantityOnHand" - i."quantityReserved") > 0`);
      clauses.push(
        Prisma.sql`(i."quantityOnHand" - i."quantityReserved") <= i."reOrderLevel"`,
      );
    } else {
      clauses.push(
        Prisma.sql`(i."quantityOnHand" - i."quantityReserved") > i."reOrderLevel"`,
      );
    }
    const whereSql = Prisma.join(clauses, " AND ");
    const fromSql = Prisma.sql`
      FROM "Inventories" i
      JOIN "ProductVariants" v ON v."id" = i."variantId"
      JOIN "Products" p ON p."id" = v."productId"
      JOIN "Warehouses" w ON w."id" = i."warehouseId"
    `;
    const countResult = await prisma.$queryRaw<{ total: bigint }[]>(Prisma.sql`
      SELECT COUNT(*)::bigint AS "total" ${fromSql} WHERE ${whereSql}
    `);
    const total = Number(countResult[0]?.total ?? 0n);
    const idRows = await prisma.$queryRaw<{ id: string }[]>(Prisma.sql`
      SELECT i."id" ${fromSql}
      WHERE ${whereSql}
      ORDER BY ${sortColumns[sortBy]} ${Prisma.raw(query.sortOrder.toUpperCase())}
      LIMIT ${limit} OFFSET ${(page - 1) * limit}
    `);
    const ids = idRows.map((row) => row.id);
    const rows = ids.length
      ? await prisma.inventories.findMany({
          where: { id: { in: ids } },
          include: inventoryInclude,
        })
      : [];
    const rowsById = new Map(rows.map((row) => [row.id, row]));
    const result = ids
      .map((id) => rowsById.get(id))
      .filter((row) => row !== undefined)
      .map(withAvailableQuantity);
    return {
      result,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  const conditions: Prisma.InventoriesWhereInput[] = [
    { isDeleted: false },
    {
      variant: {
        isDeleted: false,
        product: { isDeleted: false },
      },
    },
    { warehouse: { isDeleted: false } },
    dateFilter(query.createdAtFrom, query.createdAtTo),
  ];
  if (query.productId) {
    conditions.push({ variant: { productId: query.productId } });
  }
  if (query.variantId) conditions.push({ variantId: query.variantId });
  if (query.warehouseId) conditions.push({ warehouseId: query.warehouseId });
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { variant: { sku: { contains: query.searchTerm, mode: "insensitive" } } },
        {
          variant: {
            product: {
              name: { contains: query.searchTerm, mode: "insensitive" },
            },
          },
        },
        { warehouse: { name: { contains: query.searchTerm, mode: "insensitive" } } },
      ],
    });
  }

  const where: Prisma.InventoriesWhereInput = { AND: conditions };
  const [rows, total] = await Promise.all([
    prisma.inventories.findMany({
      where,
      include: inventoryInclude,
      orderBy: { [sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.inventories.count({ where }),
  ]);
  const result = rows.map(withAvailableQuantity);

  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  };
};

const getInventoryByIdFromDB = async (id: string) => {
  const inventory = await prisma.inventories.findFirst({
    where: { id, isDeleted: false },
    include: inventoryInclude,
  });
  if (!inventory) throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
  return withAvailableQuantity(inventory);
};

const getInventoryByRelation = async (
  key: "productId" | "variantId",
  value: string,
  query: TInventoryQuery,
) => {
  const exists =
    key === "productId"
      ? await prisma.products.findFirst({
          where: { id: value, isDeleted: false },
          select: { id: true },
        })
      : await prisma.productVariants.findFirst({
          where: { id: value, isDeleted: false },
          select: { id: true },
        });
  if (!exists) throw new AppError(httpStatus.NOT_FOUND, `${key} not found.`);

  return getAllInventoryFromDB({
    ...query,
    ...(key === "productId" ? { productId: value } : { variantId: value }),
  });
};

const updateInventoryOnDB = async (id: string, payload: TUpdateInventory) => {
  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.inventories.updateMany({
      where: { id, isDeleted: false },
      data: {
        ...(payload.reOrderLevel !== undefined && {
          reOrderLevel: payload.reOrderLevel,
        }),
      },
    },
    );
    if (!result.count) throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
    const inventory = await tx.inventories.findUnique({
      where: { id },
      include: inventoryInclude,
    });
    if (!inventory) throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
    const warehouse = await tx.warehouses.findUnique({
      where: { id: inventory.warehouseId },
      select: { isDefault: true },
    });
    if (warehouse?.isDefault) {
      await tx.productVariants.update({
        where: { id: inventory.variantId },
        data: { lowStockThreshold: inventory.reOrderLevel },
      });
    }
    return inventory;
  });
  return withAvailableQuantity(updated);
};

const deleteInventoryFromDB = async (id: string) => {
  await prisma.$transaction(async (tx) => {
    const reference = await tx.inventories.findFirst({
      where: { id, isDeleted: false },
      select: { variantId: true },
    });
    if (!reference) throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
    await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "ProductVariants"
      WHERE "id" = ${reference.variantId}::uuid
      FOR UPDATE
    `;
    const rows = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "Inventories"
      WHERE "id" = ${id}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
    const inventory = await tx.inventories.findUnique({ where: { id } });
    if (!inventory || inventory.isDeleted) {
      throw new AppError(httpStatus.NOT_FOUND, "Inventory not found.");
    }
    if (inventory.quantityOnHand !== 0 || inventory.quantityReserved !== 0) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory with physical or reserved stock cannot be deleted.",
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        OR: [{ inventoryId: id }, { destinationInventoryId: id }],
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] },
        },
      },
      select: { id: true },
    });
    if (activeOperation) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Inventory referenced by an active stock operation cannot be deleted.",
      );
    }
    await tx.inventories.update({ where: { id }, data: { isDeleted: true } });
  });
  return { id, isDeleted: true };
};

const getInventorySummaryFromDB = async () => {
  const rows = await prisma.inventories.findMany({
    where: {
      isDeleted: false,
      variant: { isDeleted: false, product: { isDeleted: false } },
      warehouse: { isDeleted: false },
    },
    select: {
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
    },
  });
  return rows.reduce(
    (summary, row) => {
      const availableQuantity = row.quantityOnHand - row.quantityReserved;
      summary.totalPhysicalQuantity += row.quantityOnHand;
      summary.totalReservedQuantity += row.quantityReserved;
      summary.totalAvailableQuantity += availableQuantity;
      summary.inventoryCount += 1;
      if (availableQuantity <= 0) summary.outOfStockCount += 1;
      else if (availableQuantity <= row.reOrderLevel) summary.lowStockCount += 1;
      return summary;
    },
    {
      inventoryCount: 0,
      totalPhysicalQuantity: 0,
      totalReservedQuantity: 0,
      totalAvailableQuantity: 0,
      lowStockCount: 0,
      outOfStockCount: 0,
    },
  );
};

const getInventoryStateList = async (
  state: "low" | "out",
  query: TInventoryQuery,
) => {
  return getAllInventoryFromDB(query, state);
};

const createWarehouseOnDB = async (payload: TCreateWarehouse) => {
  try {
    return await prisma.warehouses.create({ data: payload });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(httpStatus.CONFLICT, "Warehouse name or code already exists.");
    }
    throw error;
  }
};

const getAllWarehousesFromDB = async (query: TWarehouseQuery) => {
  const page = query.page;
  const limit = query.limit;
  const sortBy = warehouseSortableFields.includes(query.sortBy)
    ? query.sortBy
    : "name";
  const where: Prisma.WarehousesWhereInput = {
    isDeleted: false,
    ...(query.searchTerm && {
      OR: [
        { name: { contains: query.searchTerm, mode: "insensitive" } },
        { code: { contains: query.searchTerm, mode: "insensitive" } },
      ],
    }),
    ...dateFilter(query.createdAtFrom, query.createdAtTo),
  };
  const [result, total] = await Promise.all([
    prisma.warehouses.findMany({
      where,
      orderBy: { [sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        _count: {
          select: { inventories: { where: { isDeleted: false } } },
        },
      },
    }),
    prisma.warehouses.count({ where }),
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
  };
};

const updateWarehouseOnDB = async (id: string, payload: TUpdateWarehouse) => {
  try {
    return await prisma.warehouses.update({
      where: { id, isDeleted: false },
      data: {
        ...(payload.name !== undefined && { name: payload.name }),
        ...(payload.code !== undefined && { code: payload.code }),
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      (error.code === "P2025" || error.code === "P2002")
    ) {
      throw new AppError(
        error.code === "P2025" ? httpStatus.NOT_FOUND : httpStatus.CONFLICT,
        error.code === "P2025"
          ? "Warehouse not found."
          : "Warehouse name or code already exists.",
      );
    }
    throw error;
  }
};

const deleteWarehouseFromDB = async (id: string) => {
  await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "Warehouses"
      WHERE "id" = ${id}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) throw new AppError(httpStatus.NOT_FOUND, "Warehouse not found.");
    const warehouse = await tx.warehouses.findUnique({
      where: { id },
      select: { id: true, isDefault: true },
    });
    if (!warehouse) throw new AppError(httpStatus.NOT_FOUND, "Warehouse not found.");
    if (warehouse.isDefault) {
      throw new AppError(httpStatus.CONFLICT, "The default warehouse cannot be deleted.");
    }
    const [inventoryCount, sourceCount, destinationCount] = await Promise.all([
      tx.inventories.count({ where: { warehouseId: id, isDeleted: false } }),
      tx.stockOperations.count({
        where: {
          warehouseId: id,
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] },
        },
      }),
      tx.stockOperations.count({
        where: {
          destinationWarehouseId: id,
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] },
        },
      }),
    ]);
    if (inventoryCount || sourceCount || destinationCount) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A warehouse referenced by inventory or active operations cannot be deleted.",
      );
    }
    await tx.warehouses.update({ where: { id }, data: { isDeleted: true } });
  });
  return { id, isDeleted: true };
};

export const InventoryServices = {
  createInventoryOnDB,
  getAllInventoryFromDB,
  getInventoryByIdFromDB,
  getInventoryByRelation,
  updateInventoryOnDB,
  deleteInventoryFromDB,
  getInventorySummaryFromDB,
  getInventoryStateList,
  createWarehouseOnDB,
  getAllWarehousesFromDB,
  updateWarehouseOnDB,
  deleteWarehouseFromDB,
};