ALTER TABLE "Refunds"
ADD COLUMN "requestedBy" UUID,
ALTER COLUMN "processedBy" DROP NOT NULL;

CREATE INDEX "Refunds_requestedBy_idx" ON "Refunds"("requestedBy");

ALTER TABLE "Refunds"
ADD CONSTRAINT "Refunds_requestedBy_fkey"
FOREIGN KEY ("requestedBy") REFERENCES "Users"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
