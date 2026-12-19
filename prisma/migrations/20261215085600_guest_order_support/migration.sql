-- Guest orders need nullable audit and coupon-usage references.
ALTER TABLE "CouponUsages" ALTER COLUMN "userId" DROP NOT NULL;
ALTER TABLE "StockOperations" ALTER COLUMN "createdById" DROP NOT NULL;
ALTER TABLE "StockManagements" ALTER COLUMN "performedById" DROP NOT NULL;
