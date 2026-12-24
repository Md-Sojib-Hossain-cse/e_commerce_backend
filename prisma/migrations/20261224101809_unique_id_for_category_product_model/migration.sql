/*
  Warnings:

  - A unique constraint covering the columns `[id]` on the table `CategoryProducts` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "CategoryProducts_id_key" ON "CategoryProducts"("id");
