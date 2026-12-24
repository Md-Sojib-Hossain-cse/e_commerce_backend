/*
  Warnings:

  - The primary key for the `CategoryProducts` table will be changed. If it partially fails, the table could be left without primary key constraint.

*/
-- AlterTable
ALTER TABLE "CategoryProducts" DROP CONSTRAINT "CategoryProducts_pkey",
ADD CONSTRAINT "CategoryProducts_pkey" PRIMARY KEY ("productId", "categoryId");
