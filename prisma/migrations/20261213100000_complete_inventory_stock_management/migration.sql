CREATE TYPE "StockOperationType" AS ENUM (
    'STOCK_IN',
    'STOCK_OUT',
    'ADJUSTMENT',
    'TRANSFER',
    'RESERVATION'
);

CREATE TYPE "StockOperationStatus" AS ENUM (
    'PENDING',
    'APPROVED',
    'IN_TRANSIT',
    'COMPLETED',
    'CANCELLED',
    'RESERVED',
    'RELEASED'
);

CREATE TYPE "StockAdjustmentType" AS ENUM (
    'INCREASE',
    'DECREASE',
    'CORRECTION'
);

ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'STOCK_IN';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'STOCK_OUT';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'TRANSFER_IN';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'TRANSFER_OUT';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'RESERVATION';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'RESERVATION_RELEASE';
ALTER TYPE "StockManagementType" ADD VALUE IF NOT EXISTS 'ORDER_DEDUCTION';

CREATE TABLE "Warehouses" (
    "id" UUID NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "code" VARCHAR(30) NOT NULL,
    "isDefault" BOOLEAN NOT NULL DEFAULT false,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Warehouses_pkey" PRIMARY KEY ("id")
);

INSERT INTO "Warehouses" (
    "id", "name", "code", "isDefault", "isDeleted", "createdAt", "updatedAt"
) VALUES (
    '00000000-0000-4000-8000-000000000001',
    'Main Warehouse',
    'DEFAULT',
    true,
    false,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);

ALTER TABLE "Inventories" ADD COLUMN "warehouseId" UUID;
UPDATE "Inventories"
SET "warehouseId" = '00000000-0000-4000-8000-000000000001'
WHERE "warehouseId" IS NULL;
ALTER TABLE "Inventories" ALTER COLUMN "warehouseId" SET NOT NULL;
UPDATE "Inventories" AS i
SET
    "quantityOnHand" = v."stock",
    "quantityReserved" = v."reservedStock",
    "reOrderLevel" = v."lowStockThreshold"
FROM "ProductVariants" AS v
WHERE i."variantId" = v."id"
  AND i."warehouseId" = '00000000-0000-4000-8000-000000000001';

INSERT INTO "Inventories" (
    "id",
    "variantId",
    "warehouseId",
    "quantityOnHand",
    "quantityReserved",
    "reOrderLevel",
    "isDeleted",
    "createdAt",
    "updatedAt"
)
SELECT
    v."id",
    v."id",
    '00000000-0000-4000-8000-000000000001',
    v."stock",
    v."reservedStock",
    v."lowStockThreshold",
    false,
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
FROM "ProductVariants" AS v
WHERE NOT EXISTS (
    SELECT 1
    FROM "Inventories" AS i
    WHERE i."variantId" = v."id"
      AND i."warehouseId" = '00000000-0000-4000-8000-000000000001'
);

ALTER TABLE "Inventories"
    ADD CONSTRAINT "Inventories_quantityOnHand_nonnegative_check"
    CHECK ("quantityOnHand" >= 0),
    ADD CONSTRAINT "Inventories_quantityReserved_valid_check"
    CHECK ("quantityReserved" >= 0 AND "quantityReserved" <= "quantityOnHand");
DROP INDEX "Inventories_variantId_key";
CREATE UNIQUE INDEX "Inventories_variantId_warehouseId_key"
    ON "Inventories"("variantId", "warehouseId");
CREATE INDEX "Inventories_warehouseId_idx" ON "Inventories"("warehouseId");
CREATE INDEX "Inventories_quantityOnHand_quantityReserved_idx"
    ON "Inventories"("quantityOnHand", "quantityReserved");

ALTER TABLE "StockManagements"
    ADD COLUMN "operationId" UUID,
    ADD COLUMN "reservedBefore" INTEGER,
    ADD COLUMN "reservedAfter" INTEGER,
    ADD COLUMN "referenceId" VARCHAR(100),
    ADD COLUMN "referenceType" VARCHAR(30),
    ADD COLUMN "reason" VARCHAR(255),
    ADD COLUMN "idempotencyKey" VARCHAR(100);

CREATE UNIQUE INDEX "Warehouses_name_key" ON "Warehouses"("name");
CREATE UNIQUE INDEX "Warehouses_code_key" ON "Warehouses"("code");
CREATE INDEX "Warehouses_isDefault_isDeleted_idx" ON "Warehouses"("isDefault", "isDeleted");
CREATE UNIQUE INDEX "StockManagements_idempotencyKey_key"
    ON "StockManagements"("idempotencyKey");
CREATE INDEX "StockManagements_referenceId_referenceType_idx"
    ON "StockManagements"("referenceId", "referenceType");

CREATE TABLE "StockOperations" (
    "id" UUID NOT NULL,
    "type" "StockOperationType" NOT NULL,
    "status" "StockOperationStatus" NOT NULL DEFAULT 'COMPLETED',
    "warehouseId" UUID NOT NULL,
    "destinationWarehouseId" UUID,
    "orderId" UUID,
    "supplier" VARCHAR(150),
    "reference" VARCHAR(100),
    "reason" VARCHAR(255),
    "note" VARCHAR(500),
    "idempotencyKey" VARCHAR(100),
    "createdById" UUID NOT NULL,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "StockOperations_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "StockOperationItems" (
    "id" UUID NOT NULL,
    "operationId" UUID NOT NULL,
    "inventoryId" UUID NOT NULL,
    "destinationInventoryId" UUID,
    "variantId" UUID NOT NULL,
    "quantity" INTEGER NOT NULL,
    "unitCost" DECIMAL(10,2),
    "adjustmentType" "StockAdjustmentType",
    "previousQuantity" INTEGER,
    "adjustedQuantity" INTEGER,
    "resultingQuantity" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "StockOperationItems_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "StockOperations_idempotencyKey_key"
    ON "StockOperations"("idempotencyKey");
CREATE INDEX "StockOperations_type_status_createdAt_idx"
    ON "StockOperations"("type", "status", "createdAt");
CREATE INDEX "StockOperations_warehouseId_createdAt_idx"
    ON "StockOperations"("warehouseId", "createdAt");
CREATE INDEX "StockOperations_orderId_idx" ON "StockOperations"("orderId");
CREATE UNIQUE INDEX "StockOperations_orderId_type_key"
    ON "StockOperations"("orderId", "type");
CREATE INDEX "StockOperationItems_operationId_idx"
    ON "StockOperationItems"("operationId");
CREATE INDEX "StockOperationItems_inventoryId_idx"
    ON "StockOperationItems"("inventoryId");
CREATE INDEX "StockOperationItems_variantId_idx"
    ON "StockOperationItems"("variantId");

ALTER TABLE "Inventories"
    ADD CONSTRAINT "Inventories_warehouseId_fkey"
    FOREIGN KEY ("warehouseId") REFERENCES "Warehouses"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "StockOperations"
    ADD CONSTRAINT "StockOperations_warehouseId_fkey"
    FOREIGN KEY ("warehouseId") REFERENCES "Warehouses"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperations_destinationWarehouseId_fkey"
    FOREIGN KEY ("destinationWarehouseId") REFERENCES "Warehouses"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperations_orderId_fkey"
    FOREIGN KEY ("orderId") REFERENCES "Orders"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperations_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "Users"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "StockOperationItems"
    ADD CONSTRAINT "StockOperationItems_operationId_fkey"
    FOREIGN KEY ("operationId") REFERENCES "StockOperations"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperationItems_inventoryId_fkey"
    FOREIGN KEY ("inventoryId") REFERENCES "Inventories"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperationItems_destinationInventoryId_fkey"
    FOREIGN KEY ("destinationInventoryId") REFERENCES "Inventories"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE,
    ADD CONSTRAINT "StockOperationItems_variantId_fkey"
    FOREIGN KEY ("variantId") REFERENCES "ProductVariants"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "StockManagements"
    ADD CONSTRAINT "StockManagements_operationId_fkey"
    FOREIGN KEY ("operationId") REFERENCES "StockOperations"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;
