/*
  Warnings:

  - Added the required column `imagePublicId` to the `Products` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Products" ADD COLUMN     "imagePublicId" TEXT NOT NULL;
