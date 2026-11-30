-- CreateEnum
CREATE TYPE "MeasurementUnit" AS ENUM ('CM', 'INCH');

-- AlterTable
ALTER TABLE "SizeCharts" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "unit" "MeasurementUnit" NOT NULL DEFAULT 'CM';
