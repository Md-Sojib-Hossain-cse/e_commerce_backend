-- AlterTable
ALTER TABLE "Inventories" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "StockManagements" ADD COLUMN     "isDeleted" BOOLEAN NOT NULL DEFAULT false;
