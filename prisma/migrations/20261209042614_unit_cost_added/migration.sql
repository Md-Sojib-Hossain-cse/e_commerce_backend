/*
  Warnings:

  - Made the column `price` on table `Products` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "ProductVariants" ADD COLUMN     "unit_cost" DECIMAL(10,2);

-- AlterTable
ALTER TABLE "Products" ALTER COLUMN "price" SET NOT NULL;
