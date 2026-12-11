/*
  Warnings:

  - Added the required column `imagePublicId` to the `ProductImages` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imagePublicId` to the `ProductVariants` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ProductImages" ADD COLUMN     "imagePublicId" TEXT NOT NULL,
ALTER COLUMN "url" SET DATA TYPE TEXT,
ALTER COLUMN "alt" SET DATA TYPE TEXT,
ALTER COLUMN "logo" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "ProductVariants" ADD COLUMN     "imagePublicId" TEXT NOT NULL;
