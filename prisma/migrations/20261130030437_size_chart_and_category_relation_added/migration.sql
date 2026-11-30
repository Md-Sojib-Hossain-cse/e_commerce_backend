-- AddForeignKey
ALTER TABLE "SizeCharts" ADD CONSTRAINT "SizeCharts_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;
