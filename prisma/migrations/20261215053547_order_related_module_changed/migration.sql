-- DropForeignKey
ALTER TABLE "CouponUsages" DROP CONSTRAINT "CouponUsages_userId_fkey";

-- AddForeignKey
ALTER TABLE "CouponUsages" ADD CONSTRAINT "CouponUsages_userId_fkey" FOREIGN KEY ("userId") REFERENCES "Users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
