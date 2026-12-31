import { createRequire } from "module";
  const require = createRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/app.ts
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import pino from "pino-http";

// src/config/index.ts
import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.join(process.cwd(), ".env") });
var config = {
  port: process.env.PORT || 5e3,
  database_url: process.env.DATABASE_URL,
  frontend_url_dev: process.env.FRONTEND_URL_DEV || "http://localhost:3000",
  node_env: process.env.NODE_ENV || "development",
  bcrypt_salt_rounds: process.env.BCRYPT_SALT_ROUNDS || 12,
  jwt_access_secret: process.env.JWT_ACCESS_SECRET,
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET,
  jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN || "1d",
  jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || "30d",
  google_client_id: process.env.GOOGLE_CLIENT_ID,
  google_client_secret: process.env.GOOGLE_CLIENT_SECRET,
  google_redirect_uri: process.env.GOOGLE_REDIRECT_URI,
  cloudinary_client_name: process.env.CLOUDINARY_CLIENT_NAME,
  cloudinary_api_key: process.env.CLOUDINARY_API_KEY,
  cloudinary_api_secret: process.env.CLOUDINARY_API_SECRET,
  resend_api_key: process.env.RESEND_API_KEY,
  smtp_pass: process.env.SMTP_PASS,
  password_reset_secret: process.env.PASSWORD_RESET_SECRET,
  password_reset_expires_in: process.env.PASSWORD_RESET_EXPIRES_IN || "15m",
  password_reset_salt: process.env.PASSWORD_RESET_SALT,
  sslcommerz_store_id: process.env.SSLCOMMERZ_STORE_ID,
  sslcommerz_store_password: process.env.SSLCOMMERZ_STORE_PASSWORD
};

// src/utils/sendResponse.ts
var sendResponse = (res, data) => {
  const statusCode = data.statusCode || 500;
  res.status(statusCode).json({
    success: data.success,
    message: data.message || "Internal Server Error!",
    statusCode,
    data: data.data,
    meta: data.meta
  });
};

// src/middlewares/notFound.ts
var notFound = (req, res) => {
  sendResponse(res, {
    success: false,
    message: "Route Not Found!",
    statusCode: 404
  });
};

// src/routes/index.ts
import { Router as Router26 } from "express";

// src/modules/auth/auth.routes.ts
import { Router } from "express";

// src/utils/jwtUtils.ts
import jwt from "jsonwebtoken";
var generateToken = (payload, secret, expiresIn) => {
  return jwt.sign(payload, secret, { expiresIn });
};
var verifyToken = (token, secret) => {
  try {
    const verifiedToken = jwt.verify(token, secret);
    return {
      success: true,
      data: verifiedToken
    };
  } catch (error) {
    return {
      success: false,
      error
    };
  }
};
var jwtUtils = {
  generateToken,
  verifyToken
};

// src/modules/auth/auth.service.ts
import bcrypt from "bcryptjs";

// src/lib/prisma.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";

// generated/prisma/client.ts
import "process";
import * as path2 from "path";
import { fileURLToPath } from "url";
import "@prisma/client/runtime/client";

// generated/prisma/enums.ts
var UserRoles = {
  CUSTOMER: "CUSTOMER",
  SUPER_ADMIN: "SUPER_ADMIN",
  ADMIN: "ADMIN",
  STUFF: "STUFF"
};
var UserStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  SUSPENDED: "SUSPENDED"
};
var AddressType = {
  HOME: "HOME",
  OFFICE: "OFFICE",
  OTHER: "OTHER"
};
var ProductVariantStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  OUT_OF_STOCK: "OUT_OF_STOCK"
};
var ProductStatus = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  ARCHIVED: "ARCHIVED"
};
var CategoryStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  ARCHIVED: "ARCHIVED"
};
var BrandStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  ARCHIVED: "ARCHIVED"
};
var ProductReviewStatus = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED"
};
var CouponType = {
  PERCENTAGE: "PERCENTAGE",
  FIXED_AMOUNT: "FIXED_AMOUNT"
};
var CouponStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
  EXPIRES: "EXPIRES"
};
var OrderStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  PROCESSING: "PROCESSING",
  READY_TO_SHIP: "READY_TO_SHIP",
  SHIPPED: "SHIPPED",
  OUT_FOR_DELIVERY: "OUT_FOR_DELIVERY",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
  FAILED: "FAILED"
};
var ShippingStatus = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  PICKED_UP: "PICKED_UP",
  IN_TRANSIT: "IN_TRANSIT",
  OUT_FOR_DELIVERY: "OUT_FOR_DELIVERY",
  DELIVERED: "DELIVERED",
  FAILED: "FAILED",
  RETURNED: "RETURNED"
};
var PaymentStatus = {
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  PAID: "PAID",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
  REFUNDED: "REFUNDED",
  PARTIALLY_REFUNDED: "PARTIALLY_REFUNDED"
};
var RefundStatus = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  PROCESSING: "PROCESSING",
  COMPLETED: "COMPLETED",
  REJECTED: "REJECTED",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED"
};
var ContactMessageCategory = {
  GENERAL: "GENERAL",
  ORDER: "ORDER",
  PAYMENT: "PAYMENT",
  SHIPPING: "SHIPPING",
  RETURN_REFUND: "RETURN_REFUND",
  PRODUCT: "PRODUCT",
  TECHNICAL: "TECHNICAL",
  OTHER: "OTHER"
};
var ContactMessageStatus = {
  NEW: "NEW",
  IN_PROGRESS: "IN_PROGRESS",
  REPLIED: "REPLIED",
  RESOLVED: "RESOLVED",
  SPAM: "SPAM"
};
var MeasurementUnit = {
  CM: "CM",
  INCH: "INCH"
};

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config2 = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "postgresql",
  "inlineSchema": 'model Addresses {\n  id                   String      @id @default(uuid()) @db.Uuid\n  userId               String      @db.Uuid\n  name                 String      @db.VarChar(50)\n  phone                String      @db.VarChar(15)\n  addressType          AddressType\n  addressLine          String      @db.VarChar(100)\n  city                 String      @db.VarChar(30)\n  district             String      @db.VarChar(30)\n  postalCode           String?     @db.VarChar(6)\n  country              String      @db.VarChar(30)\n  landmark             String?     @db.Text()\n  deliveryInstructions String      @db.VarChar(150)\n  isDefaultBilling     Boolean?    @default(false)\n  isDefaultShipping    Boolean?    @default(false)\n  createdAt            DateTime?   @default(now())\n  updatedAt            DateTime?   @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([userId, isDefaultBilling])\n  @@index([userId, isDefaultShipping])\n}\n\nmodel Banners {\n  id           String         @id @default(uuid()) @db.Uuid\n  title        String         @db.VarChar(30)\n  subtitle     String?        @db.VarChar(50)\n  description  String?        @db.VarChar(100)\n  image        String         @db.Text()\n  mobileImage  String?        @db.Text()\n  buttonText   String?        @db.VarChar(20)\n  buttonLink   String?        @db.Text()\n  position     BannerPosition @default(HOME_HERO)\n  startsAt     DateTime?\n  endsAt       DateTime\n  displayOrder Int            @db.SmallInt\n  status       BannerStatus   @default(DRAFT)\n  altText      String?        @db.VarChar(50)\n  createdAt    DateTime       @default(now())\n  updatedAt    DateTime       @updatedAt()\n\n  @@index([status, position])\n  @@index([displayOrder])\n  @@index([startsAt, endsAt])\n}\n\nmodel Brands {\n  id              String      @id @default(uuid()) @db.Uuid\n  name            String      @unique @db.VarChar(50)\n  slug            String      @unique @db.VarChar(60)\n  description     String?     @db.VarChar(255)\n  logo            String      @db.Text()\n  logoPublicId    String      @db.Text()\n  banner          String?     @db.Text()\n  bannerPublicId  String?     @db.Text()\n  website         String?     @db.Text()\n  isFeatured      Boolean     @default(false)\n  displayOrder    Int         @db.SmallInt\n  metaTitle       String?     @db.Text()\n  metaDescription String?     @db.Text()\n  status          BrandStatus @default(INACTIVE)\n\n  products Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel Carts {\n  id          String   @id @default(uuid()) @db.Uuid\n  userId      String   @unique @db.Uuid\n  totalAmount Decimal  @db.Decimal(10, 2)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items CartItems[]\n}\n\nmodel CartItems {\n  id        String   @id @default(uuid()) @db.Uuid\n  cartId    String   @db.Uuid\n  variantId String   @db.Uuid\n  quantity  Int\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  cart    Carts           @relation(fields: [cartId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  @@unique([cartId, variantId])\n  @@index([variantId])\n}\n\nmodel Categories {\n  id              String         @id @default(uuid()) @db.Uuid\n  creatorId       String         @db.Uuid\n  name            String         @unique @db.VarChar(25)\n  slug            String?        @unique @db.VarChar(30)\n  description     String?        @db.VarChar(255)\n  image           String?        @db.Text()\n  imagePublicId   String?        @db.Text()\n  parentId        String?        @db.Uuid\n  isFeatured      Boolean        @default(false)\n  displayOrder    Int?           @db.SmallInt\n  metaTitle       String?        @db.Text()\n  metaDescription String?        @db.Text()\n  icon            String?        @db.Text()\n  isDeleted       Boolean        @default(false)\n  status          CategoryStatus @default(INACTIVE)\n  createdAt       DateTime       @default(now())\n  updatedAt       DateTime       @updatedAt()\n\n  createdBy       Users              @relation(fields: [creatorId], references: [id])\n  parent          Categories?        @relation("CategoryHierarchy", fields: [parentId], references: [id], onDelete: SetNull)\n  children        Categories[]       @relation("CategoryHierarchy")\n  categoryProduct CategoryProducts[]\n  sizeChart       SizeCharts[]\n\n  @@index([parentId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel CategoryProducts {\n  id         String  @unique @default(uuid()) @db.Uuid\n  productId  String  @db.Uuid\n  categoryId String  @db.Uuid\n  isDeleted  Boolean @default(false)\n\n  category Categories @relation(fields: [categoryId], references: [id])\n  product  Products   @relation(fields: [productId], references: [id])\n\n  @@id([productId, categoryId])\n}\n\nmodel ContactMessages {\n  id        String                 @id @default(uuid()) @db.Uuid\n  userId    String?                @db.Uuid\n  name      String                 @db.VarChar(50)\n  email     String                 @db.VarChar(50)\n  phone     String?                @db.VarChar(15)\n  subject   String                 @db.VarChar(50)\n  message   String                 @db.Text()\n  category  ContactMessageCategory @default(GENERAL)\n  status    ContactMessageStatus   @default(NEW)\n  adminNote String?                @db.Text()\n  repliedAt DateTime?\n  isDeleted Boolean?               @default(false)\n  createdAt DateTime               @default(now())\n  updatedAt DateTime               @updatedAt()\n\n  user Users? @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([status, createdAt])\n  @@index([email])\n  @@index([createdAt])\n}\n\nmodel Coupons {\n  id             String       @id @default(uuid()) @db.Uuid\n  code           String       @unique @db.VarChar(30)\n  name           String       @db.VarChar(50)\n  description    String?      @db.VarChar(255)\n  type           CouponType\n  value          Decimal      @db.Decimal(10, 2)\n  maxDiscount    Decimal?     @db.Decimal(10, 2)\n  minOrderAmount Decimal?     @db.Decimal(10, 2)\n  usageLimit     Int?\n  usagePerUser   Int?\n  usedCount      Int?         @default(0)\n  startsAt       DateTime?\n  expiresAt      DateTime?\n  firstOrderOnly Boolean      @default(false)\n  isDeleted      Boolean      @default(false)\n  status         CouponStatus @default(INACTIVE)\n  createdAt      DateTime     @default(now())\n  updatedAt      DateTime     @updatedAt()\n\n  usages CouponUsages[]\n\n  @@index([status])\n  @@index([expiresAt])\n}\n\nmodel CouponUsages {\n  id             String   @id @default(uuid()) @db.Uuid\n  couponId       String   @db.Uuid\n  userId         String?  @db.Uuid\n  orderId        String   @unique @db.Uuid\n  usedAt         DateTime\n  couponCode     String   @db.VarChar(30)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  isDeleted      Boolean  @default(false)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  coupon Coupons @relation(fields: [couponId], references: [id])\n  user   Users?  @relation(fields: [userId], references: [id])\n  order  Orders  @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@unique([couponId, userId, orderId])\n  @@index([couponId, userId])\n}\n\nenum UserRoles {\n  CUSTOMER\n  SUPER_ADMIN\n  ADMIN\n  STUFF\n}\n\nenum UserStatus {\n  ACTIVE\n  INACTIVE\n  SUSPENDED\n}\n\nenum AddressType {\n  HOME\n  OFFICE\n  OTHER\n}\n\nenum StockManagementType {\n  PURCHASE\n  SALE\n  RETURN\n  RESTOCK\n  ADJUSTMENT\n  RESERVED\n  RELEASED\n  STOCK_IN\n  STOCK_OUT\n  TRANSFER_IN\n  TRANSFER_OUT\n  RESERVATION\n  RESERVATION_RELEASE\n  ORDER_DEDUCTION\n}\n\nenum StockOperationType {\n  STOCK_IN\n  STOCK_OUT\n  ADJUSTMENT\n  TRANSFER\n  RESERVATION\n}\n\nenum StockOperationStatus {\n  PENDING\n  APPROVED\n  IN_TRANSIT\n  COMPLETED\n  CANCELLED\n  RESERVED\n  RELEASED\n}\n\nenum StockAdjustmentType {\n  INCREASE\n  DECREASE\n  CORRECTION\n}\n\nenum ProductVariantStatus {\n  ACTIVE\n  INACTIVE\n  OUT_OF_STOCK\n}\n\nenum ProductStatus {\n  DRAFT\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum CategoryStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum BrandStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum ProductReviewStatus {\n  PENDING\n  APPROVED\n  REJECTED\n}\n\nenum CouponType {\n  PERCENTAGE\n  FIXED_AMOUNT\n}\n\nenum CouponStatus {\n  ACTIVE\n  INACTIVE\n  EXPIRES\n}\n\nenum OrderStatus {\n  PENDING\n  CONFIRMED\n  PROCESSING\n  READY_TO_SHIP\n  SHIPPED\n  OUT_FOR_DELIVERY\n  DELIVERED\n  CANCELLED\n  RETURNED\n  FAILED\n}\n\nenum ShippingStatus {\n  PENDING\n  CONFIRMED\n  PICKED_UP\n  IN_TRANSIT\n  OUT_FOR_DELIVERY\n  DELIVERED\n  FAILED\n  RETURNED\n}\n\nenum PaymentMethod {\n  CASH_ON\n  CARD\n  MOBILE_BANKING\n}\n\nenum PaymentStatus {\n  PENDING\n  PROCESSING\n  PAID\n  FAILED\n  CANCELLED\n  REFUNDED\n  PARTIALLY_REFUNDED\n}\n\nenum RefundStatus {\n  PENDING\n  APPROVED\n  PROCESSING\n  COMPLETED\n  REJECTED\n  FAILED\n  CANCELLED\n}\n\nenum GatewayProvider {\n  CASH_ON\n  BKASH\n  STRIPE\n  SSLCOMMERZ\n}\n\nenum BannerPosition {\n  HOME_HERO\n  HOME_MIDDLE\n  HOME_BOTTOM\n  CATEGORY\n}\n\nenum BannerStatus {\n  DRAFT\n  ARCHIVED\n  INACTIVE\n  ACTIVE\n}\n\nenum FaqStatus {\n  DRAFT\n  PUBLISHED\n  ARCHIVED\n}\n\nenum NotificationType {\n  ORDER\n  PAYMENT\n  SHIPPING\n  PROMOTION\n  ACCOUNT\n  SYSTEM\n}\n\nenum NotificationPriority {\n  LOW\n  NORMAL\n  HIGH\n  URGENT\n}\n\nenum NotificationChannels {\n  IN_APP\n  EMAIL\n  SMS\n  PUSH\n}\n\nenum ContactMessageCategory {\n  GENERAL\n  ORDER\n  PAYMENT\n  SHIPPING\n  RETURN_REFUND\n  PRODUCT\n  TECHNICAL\n  OTHER\n}\n\nenum ContactMessageStatus {\n  NEW\n  IN_PROGRESS\n  REPLIED\n  RESOLVED\n  SPAM\n}\n\nenum MeasurementUnit {\n  CM\n  INCH\n}\n\nmodel Faqs {\n  id           String    @id @default(uuid()) @db.Uuid\n  question     String    @db.VarChar(50)\n  answer       String    @db.VarChar(50)\n  category     String    @db.VarChar(30)\n  displayOrder Int       @db.SmallInt\n  status       FaqStatus @default(DRAFT)\n  createdAt    DateTime  @default(now())\n  updatedAt    DateTime  @updatedAt()\n\n  @@index([status, category])\n  @@index([displayOrder])\n}\n\nmodel Inventories {\n  id               String   @id @default(uuid()) @db.Uuid\n  variantId        String   @db.Uuid\n  warehouseId      String   @db.Uuid\n  quantityOnHand   Int\n  quantityReserved Int\n  reOrderLevel     Int\n  isDeleted        Boolean  @default(false)\n  createdAt        DateTime @default(now())\n  updatedAt        DateTime @updatedAt()\n\n  variant   ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n  warehouse Warehouses      @relation(fields: [warehouseId], references: [id], onDelete: Restrict)\n\n  stocks                    StockManagements[]\n  sourceOperationItems      StockOperationItems[] @relation("SourceInventory")\n  destinationOperationItems StockOperationItems[] @relation("DestinationInventory")\n\n  @@unique([variantId, warehouseId])\n  @@index([warehouseId])\n  @@index([quantityOnHand, quantityReserved])\n}\n\nmodel Notifications {\n  id            String               @id @default(uuid()) @db.Uuid\n  userId        String               @db.Uuid\n  title         String               @db.VarChar(30)\n  message       String               @db.VarChar(100)\n  type          NotificationType     @default(SYSTEM)\n  priority      NotificationPriority @default(NORMAL)\n  channel       NotificationChannels @default(IN_APP)\n  accountUrl    String               @db.Text()\n  metaData      Json                 @db.JsonB\n  isRead        Boolean              @default(false)\n  readAt        DateTime?\n  sentAt        DateTime?\n  failedAt      DateTime?\n  failureReason String?              @db.VarChar(200)\n  createdAt     DateTime             @default(now())\n  updatedAt     DateTime             @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id])\n\n  @@index([userId, isRead, createdAt])\n  @@index([type, createdAt])\n  @@index([channel, sentAt])\n}\n\nmodel Orders {\n  id             String      @id @default(uuid()) @db.Uuid\n  orderNumber    String      @db.VarChar(15)\n  userId         String?     @db.Uuid\n  customerName   String      @db.VarChar(50)\n  customerEmail  String      @db.VarChar(50)\n  customerPhone  String      @db.VarChar(15)\n  payment        Payments?\n  shipping       Shippings?\n  status         OrderStatus @default(PENDING)\n  subtotal       Decimal     @db.Decimal(10, 2)\n  discountAmount Decimal     @db.Decimal(10, 2)\n  shippingCost   Decimal     @db.Decimal(10, 2)\n  taxAmount      Decimal     @db.Decimal(10, 2)\n  totalAmount    Decimal     @db.Decimal(10, 2)\n  customerNote   String?     @db.VarChar(200)\n  adminNote      String?     @db.VarChar(200)\n  isDeleted      Boolean     @default(false)\n  confirmedAt    DateTime?\n  cancelledAt    DateTime?\n  createdAt      DateTime    @default(now())\n  updatedAt      DateTime    @updatedAt()\n\n  user Users? @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  couponUsages     CouponUsages?\n  refunds          Refunds?\n  shippingAddress  OrderAddresses?\n  items            OrderItems[]\n  stockManagements StockManagements[]\n  stockOperations  StockOperations[]\n\n  @@index([userId])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel OrderAddresses {\n  id                   String   @id @default(uuid()) @db.Uuid\n  orderId              String   @unique @db.Uuid\n  name                 String   @db.VarChar(50)\n  phone                String   @db.VarChar(15)\n  addressLine          String   @db.VarChar(100)\n  city                 String   @db.VarChar(30)\n  district             String   @db.VarChar(30)\n  postalCode           String   @db.VarChar(15)\n  country              String   @db.VarChar(30)\n  landmark             String   @db.Text()\n  deliveryInstructions String?  @db.VarChar(200)\n  isDeleted            Boolean  @default(false)\n  createdAt            DateTime @default(now())\n  updatedAt            DateTime @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n}\n\nmodel OrderItems {\n  id             String   @id @default(uuid()) @db.Uuid\n  orderId        String   @db.Uuid\n  variantId      String   @db.Uuid\n  description    String?  @db.VarChar(255)\n  categories     String\n  productName    String   @db.VarChar(100)\n  productSlug    String   @db.VarChar(110)\n  productImage   String   @db.Text()\n  sku            String   @db.VarChar(50)\n  variantName    String   @db.VarChar(100)\n  quantity       Int\n  unitPrice      Decimal  @db.Decimal(10, 2)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  totalPrice     Decimal  @db.Decimal(10, 2)\n  isDeleted      Boolean  @default(false)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  order   Orders          @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  stockManagements StockManagements[]\n\n  @@index([orderId])\n  @@index([variantId])\n}\n\nmodel PasswordReset {\n  id        String    @id @default(uuid()) @db.Uuid\n  userId    String    @db.Uuid\n  tokenHash String    @unique @db.Text()\n  expiresAt DateTime\n  usedAt    DateTime?\n  createdAt DateTime  @default(now())\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n}\n\nmodel Payments {\n  id          String        @id @default(uuid()) @db.Uuid\n  orderId     String        @unique @db.Uuid\n  method      PaymentMethod @default(CASH_ON)\n  status      PaymentStatus @default(PENDING)\n  description String?       @db.Text()\n  amount      Decimal       @db.Decimal(10, 2)\n  currency    String        @default("BDT")\n  gatewayInfo Json          @db.JsonB\n  createdAt   DateTime      @default(now())\n  updatedAt   DateTime      @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Restrict)\n\n  refunds Refunds?\n\n  @@index([orderId])\n  @@index([status])\n  @@index([method])\n}\n\nmodel Products {\n  id               String        @id @default(uuid()) @db.Uuid\n  brandId          String?       @db.Uuid\n  sizeChartId      String?       @db.Uuid\n  name             String        @db.VarChar(50)\n  slug             String        @unique @db.VarChar(60)\n  shortDescription String        @db.VarChar(100)\n  description      String        @db.Text()\n  price            Decimal       @db.Decimal(10, 2)\n  salePrice        Decimal?      @db.Decimal(10, 2)\n  image            String        @db.Text()\n  imagePublicId    String        @db.Text()\n  status           ProductStatus @default(DRAFT)\n  isFeatured       Boolean       @default(false)\n  isNewArrival     Boolean       @default(false)\n  isBestSeller     Boolean       @default(false)\n  metaTitle        String?       @db.Text()\n  metaDescription  String?       @db.Text()\n  isDeleted        Boolean       @default(false)\n  publishedAt      DateTime?\n  createdAt        DateTime      @default(now())\n  updatedAt        DateTime      @updatedAt()\n\n  sizeChart SizeCharts? @relation(fields: [sizeChartId], references: [id], onDelete: SetNull)\n  brand     Brands?     @relation(fields: [brandId], references: [id], onDelete: SetNull)\n\n  gallery          ProductImages[]\n  variant          ProductVariants[]\n  review           ProductReviews[]\n  wishlistItems    WishlistItems[]\n  categoryProducts CategoryProducts[]\n\n  @@index([brandId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([createdAt])\n}\n\nmodel ProductImages {\n  id            String   @id @default(uuid()) @db.Uuid\n  productId     String   @db.Uuid\n  url           String   @db.Text()\n  imagePublicId String   @db.Text()\n  alt           String?  @db.Text()\n  logo          String?  @db.Text()\n  isPrimary     Boolean  @default(false)\n  sortOrder     Int      @db.SmallInt\n  isDeleted     Boolean  @default(false)\n  createdAt     DateTime @default(now())\n  updatedAt     DateTime @updatedAt()\n\n  product Products @relation(fields: productId, references: [id], onDelete: Cascade)\n\n  @@index([productId])\n}\n\nmodel ProductReviews {\n  id                 String              @id @default(uuid()) @db.Uuid\n  productId          String              @db.Uuid\n  userId             String              @db.Uuid\n  rating             Int\n  title              String?\n  comment            String              @db.VarChar(100)\n  isVerifiedPurchase Boolean             @default(false)\n  status             ProductReviewStatus @default(PENDING)\n  helpfulContent     Int?\n  createdAt          DateTime            @default(now())\n  updatedAt          DateTime            @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n  user    Users    @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@unique([userId, productId])\n  @@index([productId, status])\n  @@index([userId])\n  @@index([rating])\n}\n\nmodel ProductVariants {\n  id                String               @id @default(uuid()) @db.Uuid\n  productId         String               @db.Uuid\n  sku               String               @db.VarChar(20)\n  barcode           String?              @db.Text()\n  color             String?              @db.VarChar(15)\n  size              String?              @db.VarChar(5)\n  colorCode         String?              @db.VarChar(10)\n  unit_cost         Decimal?             @db.Decimal(10, 2)\n  price             Decimal              @db.Decimal(10, 2)\n  salePrice         Decimal?             @db.Decimal(10, 2)\n  stock             Int\n  reservedStock     Int\n  lowStockThreshold Int\n  image             String               @db.Text()\n  imagePublicId     String               @db.Text()\n  status            ProductVariantStatus @default(INACTIVE)\n  isDeleted         Boolean              @default(false)\n  createdAt         DateTime             @default(now())\n  updatedAt         DateTime             @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  inventories         Inventories[]\n  stockOperationItems StockOperationItems[]\n  cartItems           CartItems[]\n  orderItems          OrderItems[]\n\n  @@index([productId])\n  @@index([status])\n}\n\nmodel Refunds {\n  id                   String       @id @default(uuid()) @db.Uuid\n  orderId              String       @unique @db.Uuid\n  paymentId            String       @unique @db.Uuid\n  refundNumber         String       @db.VarChar(10)\n  amount               Decimal      @db.Decimal(10, 2)\n  currency             String       @db.VarChar(5)\n  description          String?      @db.VarChar(255)\n  status               RefundStatus @default(PENDING)\n  gatewayRefundId      String?      @db.Text()\n  transactionReference String?      @db.Text()\n  processedBy          String?\n  requestedBy          String?      @db.Uuid\n  processedAt          DateTime?\n  completedAt          DateTime?\n  isDeleted            Boolean      @default(false)\n  createdAt            DateTime     @default(now())\n  updatedAt            DateTime     @updatedAt()\n\n  order         Orders   @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  payment       Payments @relation(fields: [paymentId], references: [id], onDelete: Restrict)\n  requestedUser Users?   @relation("RefundRequester", fields: [requestedBy], references: [id], onDelete: SetNull)\n\n  @@index([orderId])\n  @@index([paymentId])\n  @@index([requestedBy])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel Shippings {\n  id                String         @id @default(uuid()) @db.Uuid\n  orderId           String         @unique @db.Uuid\n  courierName       String?        @db.VarChar(30)\n  courierService    String?        @db.VarChar(30)\n  trackingNumber    String?        @unique @db.Text()\n  consignmentId     String?        @unique @db.Text()\n  status            ShippingStatus @default(PENDING)\n  estimatedDelivery DateTime?\n  shippingAt        DateTime?\n  deliveredAt       DateTime?\n  trackingUrl       String?        @db.Text()\n  deliveryNote      String?        @db.VarChar(200)\n  isDeleted         Boolean        @default(false)\n  createdAt         DateTime       @default(now())\n  updatedAt         DateTime       @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@index([orderId])\n  @@index([status])\n  @@index([consignmentId])\n}\n\nmodel SiteSettings {\n  id          String   @id @default(uuid()) @db.Uuid\n  key         String   @db.VarChar(30)\n  value       Json     @db.Json\n  group       String   @db.VarChar(30)\n  label       String?  @db.VarChar(30)\n  description String?  @db.VarChar(200)\n  isPublic    Boolean  @default(false)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  @@index([group])\n  @@index([isPublic])\n}\n\nmodel SizeCharts {\n  id          String          @id @default(uuid()) @db.Uuid\n  name        String          @unique @db.VarChar(150)\n  description String?         @db.Text()\n  categoryId  String?         @db.Uuid\n  unit        MeasurementUnit @default(CM)\n  isActive    Boolean         @default(true)\n  isDeleted   Boolean?        @default(false)\n\n  category Categories? @relation(fields: [categoryId], references: [id])\n\n  measurements SizeChartMeasurements[]\n  products     Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n}\n\nmodel SizeChartMeasurements {\n  id           String  @id @default(uuid()) @db.Uuid\n  sizeChartId  String  @db.Uuid\n  size         String  @db.VarChar(20)\n  measurements Json    @db.JsonB\n  sortOrder    Int     @db.SmallInt\n  isActive     Boolean @default(true)\n\n  sizeChart SizeCharts @relation(fields: [sizeChartId], references: [id], onDelete: Cascade)\n\n  @@unique([sizeChartId, size])\n  @@index([sizeChartId, sortOrder])\n}\n\nmodel StockManagements {\n  id             String              @id @default(uuid()) @db.Uuid\n  inventoryId    String              @db.Uuid\n  orderId        String?             @db.Uuid\n  orderItemId    String?             @db.Uuid\n  performedById  String?             @db.Uuid\n  type           StockManagementType\n  quantity       Int\n  stockBefore    Int\n  stockAfter     Int\n  reservedBefore Int?\n  reservedAfter  Int?\n  note           String?             @db.VarChar(255)\n  isDeleted      Boolean             @default(false)\n  operationId    String?             @db.Uuid\n  referenceId    String?             @db.VarChar(100)\n  referenceType  String?             @db.VarChar(30)\n  reason         String?             @db.VarChar(255)\n  idempotencyKey String?             @unique @db.VarChar(100)\n  createdAt      DateTime            @default(now())\n  updatedAt      DateTime            @updatedAt()\n\n  inventory   Inventories      @relation(fields: [inventoryId], references: [id], onDelete: Restrict)\n  order       Orders?          @relation(fields: [orderId], references: [id], onDelete: SetNull)\n  orderItem   OrderItems?      @relation(fields: [orderItemId], references: [id], onDelete: SetNull)\n  performedBy Users?           @relation(fields: [performedById], references: [id], onDelete: Restrict)\n  operation   StockOperations? @relation(fields: [operationId], references: [id], onDelete: Restrict)\n\n  @@index([inventoryId, createdAt])\n  @@index([orderId])\n  @@index([orderItemId])\n  @@index([type])\n  @@index([referenceId, referenceType])\n}\n\nmodel StockOperations {\n  id                     String               @id @default(uuid()) @db.Uuid\n  type                   StockOperationType\n  status                 StockOperationStatus @default(COMPLETED)\n  warehouseId            String               @db.Uuid\n  destinationWarehouseId String?              @db.Uuid\n  orderId                String?              @db.Uuid\n  supplier               String?              @db.VarChar(150)\n  reference              String?              @db.VarChar(100)\n  reason                 String?              @db.VarChar(255)\n  note                   String?              @db.VarChar(500)\n  idempotencyKey         String?              @unique @db.VarChar(100)\n  createdById            String?              @db.Uuid\n  isDeleted              Boolean              @default(false)\n  createdAt              DateTime             @default(now())\n  updatedAt              DateTime             @updatedAt()\n\n  warehouse            Warehouses            @relation("SourceWarehouse", fields: [warehouseId], references: [id], onDelete: Restrict)\n  destinationWarehouse Warehouses?           @relation("TargetWarehouse", fields: [destinationWarehouseId], references: [id], onDelete: Restrict)\n  order                Orders?               @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  createdBy            Users?                @relation(fields: [createdById], references: [id], onDelete: Restrict)\n  items                StockOperationItems[]\n  movements            StockManagements[]\n\n  @@unique([orderId, type])\n  @@index([type, status, createdAt])\n  @@index([warehouseId, createdAt])\n  @@index([orderId])\n}\n\nmodel StockOperationItems {\n  id                     String               @id @default(uuid()) @db.Uuid\n  operationId            String               @db.Uuid\n  inventoryId            String               @db.Uuid\n  destinationInventoryId String?              @db.Uuid\n  variantId              String               @db.Uuid\n  quantity               Int\n  unitCost               Decimal?             @db.Decimal(10, 2)\n  adjustmentType         StockAdjustmentType?\n  previousQuantity       Int?\n  adjustedQuantity       Int?\n  resultingQuantity      Int?\n  createdAt              DateTime             @default(now())\n\n  operation            StockOperations @relation(fields: [operationId], references: [id], onDelete: Restrict)\n  inventory            Inventories     @relation("SourceInventory", fields: [inventoryId], references: [id], onDelete: Restrict)\n  destinationInventory Inventories?    @relation("DestinationInventory", fields: [destinationInventoryId], references: [id], onDelete: Restrict)\n  variant              ProductVariants @relation(fields: [variantId], references: [id], onDelete: Restrict)\n\n  @@index([operationId])\n  @@index([inventoryId])\n  @@index([variantId])\n}\n\nmodel Users {\n  id              String     @id @default(uuid()) @db.Uuid\n  email           String     @unique @db.VarChar(50)\n  name            String     @db.VarChar(50)\n  password        String?    @db.Text()\n  googleId        String?    @unique @db.Text()\n  dateOfBirth     DateTime?\n  phone           String?    @unique @db.VarChar(15)\n  image           String?    @db.Text()\n  imagePublicId   String?    @db.Text()\n  role            UserRoles  @default(CUSTOMER)\n  status          UserStatus @default(ACTIVE)\n  emailVerifiedAt DateTime?\n  phoneVerifiedAt DateTime?\n  lastLoggedInAt  DateTime?\n  isDeleted       Boolean    @default(false)\n  tokenVersion    Int?       @default(0)\n  createdAt       DateTime   @default(now())\n  updatedAt       DateTime   @updatedAt()\n\n  carts            Carts?\n  wishlists        Wishlists?\n  addresses        Addresses[]\n  contactMessages  ContactMessages[]\n  couponUsages     CouponUsages[]\n  stockManagements StockManagements[]\n  stockOperations  StockOperations[]\n  productReviews   ProductReviews[]\n  notifications    Notifications[]\n  orders           Orders[]\n  refundRequests   Refunds[]          @relation("RefundRequester")\n  passwordReset    PasswordReset[]\n  categories       Categories[]\n\n  @@index([role])\n  @@index([status])\n  @@index([createdAt])\n  @@index([isDeleted])\n}\n\nmodel Warehouses {\n  id        String   @id @default(uuid()) @db.Uuid\n  name      String   @unique @db.VarChar(100)\n  code      String   @unique @db.VarChar(30)\n  isDefault Boolean  @default(false)\n  isDeleted Boolean  @default(false)\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  inventories      Inventories[]\n  sourceOperations StockOperations[] @relation("SourceWarehouse")\n  targetOperations StockOperations[] @relation("TargetWarehouse")\n\n  @@index([isDefault, isDeleted])\n}\n\nmodel Wishlists {\n  id        String   @id @default(uuid()) @db.Uuid\n  userId    String   @unique @db.Uuid\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items WishlistItems[]\n}\n\nmodel WishlistItems {\n  id         String   @id @default(uuid()) @db.Uuid\n  wishlistId String   @db.Uuid\n  productId  String   @db.Uuid\n  createdAt  DateTime @default(now())\n  updatedAt  DateTime @updatedAt()\n\n  wishlist Wishlists @relation(fields: [wishlistId], references: [id], onDelete: Cascade)\n  product  Products  @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  @@unique([wishlistId, productId])\n  @@index([productId])\n}\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config2.runtimeDataModel = JSON.parse('{"models":{"Addresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressType","kind":"enum","type":"AddressType"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"isDefaultBilling","kind":"scalar","type":"Boolean"},{"name":"isDefaultShipping","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"AddressesToUsers"}],"dbName":null,"schema":null},"Banners":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"subtitle","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"mobileImage","kind":"scalar","type":"String"},{"name":"buttonText","kind":"scalar","type":"String"},{"name":"buttonLink","kind":"scalar","type":"String"},{"name":"position","kind":"enum","type":"BannerPosition"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"endsAt","kind":"scalar","type":"DateTime"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"BannerStatus"},{"name":"altText","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Brands":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"logoPublicId","kind":"scalar","type":"String"},{"name":"banner","kind":"scalar","type":"String"},{"name":"bannerPublicId","kind":"scalar","type":"String"},{"name":"website","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"BrandStatus"},{"name":"products","kind":"object","type":"Products","relationName":"BrandsToProducts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Carts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"CartsToUsers"},{"name":"items","kind":"object","type":"CartItems","relationName":"CartItemsToCarts"}],"dbName":null,"schema":null},"CartItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"cartId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"cart","kind":"object","type":"Carts","relationName":"CartItemsToCarts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"CartItemsToProductVariants"}],"dbName":null,"schema":null},"Categories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"creatorId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"parentId","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"icon","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CategoryStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"createdBy","kind":"object","type":"Users","relationName":"CategoriesToUsers"},{"name":"parent","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"children","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"categoryProduct","kind":"object","type":"CategoryProducts","relationName":"CategoriesToCategoryProducts"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"CategoriesToSizeCharts"}],"dbName":null,"schema":null},"CategoryProducts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToCategoryProducts"},{"name":"product","kind":"object","type":"Products","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ContactMessages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"subject","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"category","kind":"enum","type":"ContactMessageCategory"},{"name":"status","kind":"enum","type":"ContactMessageStatus"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"repliedAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"ContactMessagesToUsers"}],"dbName":null,"schema":null},"Coupons":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"code","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"CouponType"},{"name":"value","kind":"scalar","type":"Decimal"},{"name":"maxDiscount","kind":"scalar","type":"Decimal"},{"name":"minOrderAmount","kind":"scalar","type":"Decimal"},{"name":"usageLimit","kind":"scalar","type":"Int"},{"name":"usagePerUser","kind":"scalar","type":"Int"},{"name":"usedCount","kind":"scalar","type":"Int"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"firstOrderOnly","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CouponStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"usages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToCoupons"}],"dbName":null,"schema":null},"CouponUsages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"couponId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"couponCode","kind":"scalar","type":"String"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"coupon","kind":"object","type":"Coupons","relationName":"CouponUsagesToCoupons"},{"name":"user","kind":"object","type":"Users","relationName":"CouponUsagesToUsers"},{"name":"order","kind":"object","type":"Orders","relationName":"CouponUsagesToOrders"}],"dbName":null,"schema":null},"Faqs":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"question","kind":"scalar","type":"String"},{"name":"answer","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"FaqStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Inventories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"warehouseId","kind":"scalar","type":"String"},{"name":"quantityOnHand","kind":"scalar","type":"Int"},{"name":"quantityReserved","kind":"scalar","type":"Int"},{"name":"reOrderLevel","kind":"scalar","type":"Int"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"InventoriesToProductVariants"},{"name":"warehouse","kind":"object","type":"Warehouses","relationName":"InventoriesToWarehouses"},{"name":"stocks","kind":"object","type":"StockManagements","relationName":"InventoriesToStockManagements"},{"name":"sourceOperationItems","kind":"object","type":"StockOperationItems","relationName":"SourceInventory"},{"name":"destinationOperationItems","kind":"object","type":"StockOperationItems","relationName":"DestinationInventory"}],"dbName":null,"schema":null},"Notifications":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"NotificationType"},{"name":"priority","kind":"enum","type":"NotificationPriority"},{"name":"channel","kind":"enum","type":"NotificationChannels"},{"name":"accountUrl","kind":"scalar","type":"String"},{"name":"metaData","kind":"scalar","type":"Json"},{"name":"isRead","kind":"scalar","type":"Boolean"},{"name":"readAt","kind":"scalar","type":"DateTime"},{"name":"sentAt","kind":"scalar","type":"DateTime"},{"name":"failedAt","kind":"scalar","type":"DateTime"},{"name":"failureReason","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"NotificationsToUsers"}],"dbName":null,"schema":null},"Orders":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderNumber","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"customerName","kind":"scalar","type":"String"},{"name":"customerEmail","kind":"scalar","type":"String"},{"name":"customerPhone","kind":"scalar","type":"String"},{"name":"payment","kind":"object","type":"Payments","relationName":"OrdersToPayments"},{"name":"shipping","kind":"object","type":"Shippings","relationName":"OrdersToShippings"},{"name":"status","kind":"enum","type":"OrderStatus"},{"name":"subtotal","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"shippingCost","kind":"scalar","type":"Decimal"},{"name":"taxAmount","kind":"scalar","type":"Decimal"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"customerNote","kind":"scalar","type":"String"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"confirmedAt","kind":"scalar","type":"DateTime"},{"name":"cancelledAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"OrdersToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToOrders"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"OrdersToRefunds"},{"name":"shippingAddress","kind":"object","type":"OrderAddresses","relationName":"OrderAddressesToOrders"},{"name":"items","kind":"object","type":"OrderItems","relationName":"OrderItemsToOrders"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrdersToStockManagements"},{"name":"stockOperations","kind":"object","type":"StockOperations","relationName":"OrdersToStockOperations"}],"dbName":null,"schema":null},"OrderAddresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderAddressesToOrders"}],"dbName":null,"schema":null},"OrderItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categories","kind":"scalar","type":"String"},{"name":"productName","kind":"scalar","type":"String"},{"name":"productSlug","kind":"scalar","type":"String"},{"name":"productImage","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"variantName","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"unitPrice","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"totalPrice","kind":"scalar","type":"Decimal"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderItemsToOrders"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"OrderItemsToProductVariants"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrderItemsToStockManagements"}],"dbName":null,"schema":null},"PasswordReset":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"tokenHash","kind":"scalar","type":"String"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"PasswordResetToUsers"}],"dbName":null,"schema":null},"Payments":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"method","kind":"enum","type":"PaymentMethod"},{"name":"status","kind":"enum","type":"PaymentStatus"},{"name":"description","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"gatewayInfo","kind":"scalar","type":"Json"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToPayments"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"PaymentsToRefunds"}],"dbName":null,"schema":null},"Products":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"brandId","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"shortDescription","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductStatus"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"isNewArrival","kind":"scalar","type":"Boolean"},{"name":"isBestSeller","kind":"scalar","type":"Boolean"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"publishedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"ProductsToSizeCharts"},{"name":"brand","kind":"object","type":"Brands","relationName":"BrandsToProducts"},{"name":"gallery","kind":"object","type":"ProductImages","relationName":"ProductImagesToProducts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"ProductVariantsToProducts"},{"name":"review","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToProducts"},{"name":"wishlistItems","kind":"object","type":"WishlistItems","relationName":"ProductsToWishlistItems"},{"name":"categoryProducts","kind":"object","type":"CategoryProducts","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ProductImages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"url","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"alt","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"isPrimary","kind":"scalar","type":"Boolean"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductImagesToProducts"}],"dbName":null,"schema":null},"ProductReviews":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"title","kind":"scalar","type":"String"},{"name":"comment","kind":"scalar","type":"String"},{"name":"isVerifiedPurchase","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"ProductReviewStatus"},{"name":"helpfulContent","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductReviewsToProducts"},{"name":"user","kind":"object","type":"Users","relationName":"ProductReviewsToUsers"}],"dbName":null,"schema":null},"ProductVariants":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"barcode","kind":"scalar","type":"String"},{"name":"color","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"colorCode","kind":"scalar","type":"String"},{"name":"unit_cost","kind":"scalar","type":"Decimal"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"stock","kind":"scalar","type":"Int"},{"name":"reservedStock","kind":"scalar","type":"Int"},{"name":"lowStockThreshold","kind":"scalar","type":"Int"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductVariantStatus"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductVariantsToProducts"},{"name":"inventories","kind":"object","type":"Inventories","relationName":"InventoriesToProductVariants"},{"name":"stockOperationItems","kind":"object","type":"StockOperationItems","relationName":"ProductVariantsToStockOperationItems"},{"name":"cartItems","kind":"object","type":"CartItems","relationName":"CartItemsToProductVariants"},{"name":"orderItems","kind":"object","type":"OrderItems","relationName":"OrderItemsToProductVariants"}],"dbName":null,"schema":null},"Refunds":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"paymentId","kind":"scalar","type":"String"},{"name":"refundNumber","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"RefundStatus"},{"name":"gatewayRefundId","kind":"scalar","type":"String"},{"name":"transactionReference","kind":"scalar","type":"String"},{"name":"processedBy","kind":"scalar","type":"String"},{"name":"requestedBy","kind":"scalar","type":"String"},{"name":"processedAt","kind":"scalar","type":"DateTime"},{"name":"completedAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToRefunds"},{"name":"payment","kind":"object","type":"Payments","relationName":"PaymentsToRefunds"},{"name":"requestedUser","kind":"object","type":"Users","relationName":"RefundRequester"}],"dbName":null,"schema":null},"Shippings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"courierName","kind":"scalar","type":"String"},{"name":"courierService","kind":"scalar","type":"String"},{"name":"trackingNumber","kind":"scalar","type":"String"},{"name":"consignmentId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ShippingStatus"},{"name":"estimatedDelivery","kind":"scalar","type":"DateTime"},{"name":"shippingAt","kind":"scalar","type":"DateTime"},{"name":"deliveredAt","kind":"scalar","type":"DateTime"},{"name":"trackingUrl","kind":"scalar","type":"String"},{"name":"deliveryNote","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToShippings"}],"dbName":null,"schema":null},"SiteSettings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"key","kind":"scalar","type":"String"},{"name":"value","kind":"scalar","type":"Json"},{"name":"group","kind":"scalar","type":"String"},{"name":"label","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"isPublic","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeCharts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"unit","kind":"enum","type":"MeasurementUnit"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToSizeCharts"},{"name":"measurements","kind":"object","type":"SizeChartMeasurements","relationName":"SizeChartMeasurementsToSizeCharts"},{"name":"products","kind":"object","type":"Products","relationName":"ProductsToSizeCharts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeChartMeasurements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"measurements","kind":"scalar","type":"Json"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"SizeChartMeasurementsToSizeCharts"}],"dbName":null,"schema":null},"StockManagements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"inventoryId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"orderItemId","kind":"scalar","type":"String"},{"name":"performedById","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"StockManagementType"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"stockBefore","kind":"scalar","type":"Int"},{"name":"stockAfter","kind":"scalar","type":"Int"},{"name":"reservedBefore","kind":"scalar","type":"Int"},{"name":"reservedAfter","kind":"scalar","type":"Int"},{"name":"note","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"operationId","kind":"scalar","type":"String"},{"name":"referenceId","kind":"scalar","type":"String"},{"name":"referenceType","kind":"scalar","type":"String"},{"name":"reason","kind":"scalar","type":"String"},{"name":"idempotencyKey","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"inventory","kind":"object","type":"Inventories","relationName":"InventoriesToStockManagements"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToStockManagements"},{"name":"orderItem","kind":"object","type":"OrderItems","relationName":"OrderItemsToStockManagements"},{"name":"performedBy","kind":"object","type":"Users","relationName":"StockManagementsToUsers"},{"name":"operation","kind":"object","type":"StockOperations","relationName":"StockManagementsToStockOperations"}],"dbName":null,"schema":null},"StockOperations":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"StockOperationType"},{"name":"status","kind":"enum","type":"StockOperationStatus"},{"name":"warehouseId","kind":"scalar","type":"String"},{"name":"destinationWarehouseId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"supplier","kind":"scalar","type":"String"},{"name":"reference","kind":"scalar","type":"String"},{"name":"reason","kind":"scalar","type":"String"},{"name":"note","kind":"scalar","type":"String"},{"name":"idempotencyKey","kind":"scalar","type":"String"},{"name":"createdById","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"warehouse","kind":"object","type":"Warehouses","relationName":"SourceWarehouse"},{"name":"destinationWarehouse","kind":"object","type":"Warehouses","relationName":"TargetWarehouse"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToStockOperations"},{"name":"createdBy","kind":"object","type":"Users","relationName":"StockOperationsToUsers"},{"name":"items","kind":"object","type":"StockOperationItems","relationName":"StockOperationItemsToStockOperations"},{"name":"movements","kind":"object","type":"StockManagements","relationName":"StockManagementsToStockOperations"}],"dbName":null,"schema":null},"StockOperationItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"operationId","kind":"scalar","type":"String"},{"name":"inventoryId","kind":"scalar","type":"String"},{"name":"destinationInventoryId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"unitCost","kind":"scalar","type":"Decimal"},{"name":"adjustmentType","kind":"enum","type":"StockAdjustmentType"},{"name":"previousQuantity","kind":"scalar","type":"Int"},{"name":"adjustedQuantity","kind":"scalar","type":"Int"},{"name":"resultingQuantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"operation","kind":"object","type":"StockOperations","relationName":"StockOperationItemsToStockOperations"},{"name":"inventory","kind":"object","type":"Inventories","relationName":"SourceInventory"},{"name":"destinationInventory","kind":"object","type":"Inventories","relationName":"DestinationInventory"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"ProductVariantsToStockOperationItems"}],"dbName":null,"schema":null},"Users":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"googleId","kind":"scalar","type":"String"},{"name":"dateOfBirth","kind":"scalar","type":"DateTime"},{"name":"phone","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"UserRoles"},{"name":"status","kind":"enum","type":"UserStatus"},{"name":"emailVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"phoneVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"lastLoggedInAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"tokenVersion","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"carts","kind":"object","type":"Carts","relationName":"CartsToUsers"},{"name":"wishlists","kind":"object","type":"Wishlists","relationName":"UsersToWishlists"},{"name":"addresses","kind":"object","type":"Addresses","relationName":"AddressesToUsers"},{"name":"contactMessages","kind":"object","type":"ContactMessages","relationName":"ContactMessagesToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToUsers"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"StockManagementsToUsers"},{"name":"stockOperations","kind":"object","type":"StockOperations","relationName":"StockOperationsToUsers"},{"name":"productReviews","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToUsers"},{"name":"notifications","kind":"object","type":"Notifications","relationName":"NotificationsToUsers"},{"name":"orders","kind":"object","type":"Orders","relationName":"OrdersToUsers"},{"name":"refundRequests","kind":"object","type":"Refunds","relationName":"RefundRequester"},{"name":"passwordReset","kind":"object","type":"PasswordReset","relationName":"PasswordResetToUsers"},{"name":"categories","kind":"object","type":"Categories","relationName":"CategoriesToUsers"}],"dbName":null,"schema":null},"Warehouses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"code","kind":"scalar","type":"String"},{"name":"isDefault","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"inventories","kind":"object","type":"Inventories","relationName":"InventoriesToWarehouses"},{"name":"sourceOperations","kind":"object","type":"StockOperations","relationName":"SourceWarehouse"},{"name":"targetOperations","kind":"object","type":"StockOperations","relationName":"TargetWarehouse"}],"dbName":null,"schema":null},"Wishlists":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"UsersToWishlists"},{"name":"items","kind":"object","type":"WishlistItems","relationName":"WishlistItemsToWishlists"}],"dbName":null,"schema":null},"WishlistItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"wishlistId","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"wishlist","kind":"object","type":"Wishlists","relationName":"WishlistItemsToWishlists"},{"name":"product","kind":"object","type":"Products","relationName":"ProductsToWishlistItems"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config2.parameterizationSchema = {
  strings: JSON.parse('["where","user","orderBy","cursor","cart","createdBy","parent","children","category","product","categoryProduct","sizeChart","_count","measurements","products","brand","gallery","variant","review","items","wishlist","wishlistItems","categoryProducts","inventories","warehouse","destinationWarehouse","order","payment","requestedUser","refunds","shipping","usages","coupon","couponUsages","shippingAddress","inventory","orderItem","performedBy","operation","stockManagements","stockOperations","destinationInventory","movements","sourceOperations","targetOperations","stocks","sourceOperationItems","destinationOperationItems","stockOperationItems","cartItems","orderItems","carts","wishlists","addresses","contactMessages","productReviews","notifications","orders","refundRequests","passwordReset","categories","Addresses.findUnique","Addresses.findUniqueOrThrow","Addresses.findFirst","Addresses.findFirstOrThrow","Addresses.findMany","data","Addresses.createOne","Addresses.createMany","Addresses.createManyAndReturn","Addresses.updateOne","Addresses.updateMany","Addresses.updateManyAndReturn","create","update","Addresses.upsertOne","Addresses.deleteOne","Addresses.deleteMany","having","_min","_max","Addresses.groupBy","Addresses.aggregate","Banners.findUnique","Banners.findUniqueOrThrow","Banners.findFirst","Banners.findFirstOrThrow","Banners.findMany","Banners.createOne","Banners.createMany","Banners.createManyAndReturn","Banners.updateOne","Banners.updateMany","Banners.updateManyAndReturn","Banners.upsertOne","Banners.deleteOne","Banners.deleteMany","_avg","_sum","Banners.groupBy","Banners.aggregate","Brands.findUnique","Brands.findUniqueOrThrow","Brands.findFirst","Brands.findFirstOrThrow","Brands.findMany","Brands.createOne","Brands.createMany","Brands.createManyAndReturn","Brands.updateOne","Brands.updateMany","Brands.updateManyAndReturn","Brands.upsertOne","Brands.deleteOne","Brands.deleteMany","Brands.groupBy","Brands.aggregate","Carts.findUnique","Carts.findUniqueOrThrow","Carts.findFirst","Carts.findFirstOrThrow","Carts.findMany","Carts.createOne","Carts.createMany","Carts.createManyAndReturn","Carts.updateOne","Carts.updateMany","Carts.updateManyAndReturn","Carts.upsertOne","Carts.deleteOne","Carts.deleteMany","Carts.groupBy","Carts.aggregate","CartItems.findUnique","CartItems.findUniqueOrThrow","CartItems.findFirst","CartItems.findFirstOrThrow","CartItems.findMany","CartItems.createOne","CartItems.createMany","CartItems.createManyAndReturn","CartItems.updateOne","CartItems.updateMany","CartItems.updateManyAndReturn","CartItems.upsertOne","CartItems.deleteOne","CartItems.deleteMany","CartItems.groupBy","CartItems.aggregate","Categories.findUnique","Categories.findUniqueOrThrow","Categories.findFirst","Categories.findFirstOrThrow","Categories.findMany","Categories.createOne","Categories.createMany","Categories.createManyAndReturn","Categories.updateOne","Categories.updateMany","Categories.updateManyAndReturn","Categories.upsertOne","Categories.deleteOne","Categories.deleteMany","Categories.groupBy","Categories.aggregate","CategoryProducts.findUnique","CategoryProducts.findUniqueOrThrow","CategoryProducts.findFirst","CategoryProducts.findFirstOrThrow","CategoryProducts.findMany","CategoryProducts.createOne","CategoryProducts.createMany","CategoryProducts.createManyAndReturn","CategoryProducts.updateOne","CategoryProducts.updateMany","CategoryProducts.updateManyAndReturn","CategoryProducts.upsertOne","CategoryProducts.deleteOne","CategoryProducts.deleteMany","CategoryProducts.groupBy","CategoryProducts.aggregate","ContactMessages.findUnique","ContactMessages.findUniqueOrThrow","ContactMessages.findFirst","ContactMessages.findFirstOrThrow","ContactMessages.findMany","ContactMessages.createOne","ContactMessages.createMany","ContactMessages.createManyAndReturn","ContactMessages.updateOne","ContactMessages.updateMany","ContactMessages.updateManyAndReturn","ContactMessages.upsertOne","ContactMessages.deleteOne","ContactMessages.deleteMany","ContactMessages.groupBy","ContactMessages.aggregate","Coupons.findUnique","Coupons.findUniqueOrThrow","Coupons.findFirst","Coupons.findFirstOrThrow","Coupons.findMany","Coupons.createOne","Coupons.createMany","Coupons.createManyAndReturn","Coupons.updateOne","Coupons.updateMany","Coupons.updateManyAndReturn","Coupons.upsertOne","Coupons.deleteOne","Coupons.deleteMany","Coupons.groupBy","Coupons.aggregate","CouponUsages.findUnique","CouponUsages.findUniqueOrThrow","CouponUsages.findFirst","CouponUsages.findFirstOrThrow","CouponUsages.findMany","CouponUsages.createOne","CouponUsages.createMany","CouponUsages.createManyAndReturn","CouponUsages.updateOne","CouponUsages.updateMany","CouponUsages.updateManyAndReturn","CouponUsages.upsertOne","CouponUsages.deleteOne","CouponUsages.deleteMany","CouponUsages.groupBy","CouponUsages.aggregate","Faqs.findUnique","Faqs.findUniqueOrThrow","Faqs.findFirst","Faqs.findFirstOrThrow","Faqs.findMany","Faqs.createOne","Faqs.createMany","Faqs.createManyAndReturn","Faqs.updateOne","Faqs.updateMany","Faqs.updateManyAndReturn","Faqs.upsertOne","Faqs.deleteOne","Faqs.deleteMany","Faqs.groupBy","Faqs.aggregate","Inventories.findUnique","Inventories.findUniqueOrThrow","Inventories.findFirst","Inventories.findFirstOrThrow","Inventories.findMany","Inventories.createOne","Inventories.createMany","Inventories.createManyAndReturn","Inventories.updateOne","Inventories.updateMany","Inventories.updateManyAndReturn","Inventories.upsertOne","Inventories.deleteOne","Inventories.deleteMany","Inventories.groupBy","Inventories.aggregate","Notifications.findUnique","Notifications.findUniqueOrThrow","Notifications.findFirst","Notifications.findFirstOrThrow","Notifications.findMany","Notifications.createOne","Notifications.createMany","Notifications.createManyAndReturn","Notifications.updateOne","Notifications.updateMany","Notifications.updateManyAndReturn","Notifications.upsertOne","Notifications.deleteOne","Notifications.deleteMany","Notifications.groupBy","Notifications.aggregate","Orders.findUnique","Orders.findUniqueOrThrow","Orders.findFirst","Orders.findFirstOrThrow","Orders.findMany","Orders.createOne","Orders.createMany","Orders.createManyAndReturn","Orders.updateOne","Orders.updateMany","Orders.updateManyAndReturn","Orders.upsertOne","Orders.deleteOne","Orders.deleteMany","Orders.groupBy","Orders.aggregate","OrderAddresses.findUnique","OrderAddresses.findUniqueOrThrow","OrderAddresses.findFirst","OrderAddresses.findFirstOrThrow","OrderAddresses.findMany","OrderAddresses.createOne","OrderAddresses.createMany","OrderAddresses.createManyAndReturn","OrderAddresses.updateOne","OrderAddresses.updateMany","OrderAddresses.updateManyAndReturn","OrderAddresses.upsertOne","OrderAddresses.deleteOne","OrderAddresses.deleteMany","OrderAddresses.groupBy","OrderAddresses.aggregate","OrderItems.findUnique","OrderItems.findUniqueOrThrow","OrderItems.findFirst","OrderItems.findFirstOrThrow","OrderItems.findMany","OrderItems.createOne","OrderItems.createMany","OrderItems.createManyAndReturn","OrderItems.updateOne","OrderItems.updateMany","OrderItems.updateManyAndReturn","OrderItems.upsertOne","OrderItems.deleteOne","OrderItems.deleteMany","OrderItems.groupBy","OrderItems.aggregate","PasswordReset.findUnique","PasswordReset.findUniqueOrThrow","PasswordReset.findFirst","PasswordReset.findFirstOrThrow","PasswordReset.findMany","PasswordReset.createOne","PasswordReset.createMany","PasswordReset.createManyAndReturn","PasswordReset.updateOne","PasswordReset.updateMany","PasswordReset.updateManyAndReturn","PasswordReset.upsertOne","PasswordReset.deleteOne","PasswordReset.deleteMany","PasswordReset.groupBy","PasswordReset.aggregate","Payments.findUnique","Payments.findUniqueOrThrow","Payments.findFirst","Payments.findFirstOrThrow","Payments.findMany","Payments.createOne","Payments.createMany","Payments.createManyAndReturn","Payments.updateOne","Payments.updateMany","Payments.updateManyAndReturn","Payments.upsertOne","Payments.deleteOne","Payments.deleteMany","Payments.groupBy","Payments.aggregate","Products.findUnique","Products.findUniqueOrThrow","Products.findFirst","Products.findFirstOrThrow","Products.findMany","Products.createOne","Products.createMany","Products.createManyAndReturn","Products.updateOne","Products.updateMany","Products.updateManyAndReturn","Products.upsertOne","Products.deleteOne","Products.deleteMany","Products.groupBy","Products.aggregate","ProductImages.findUnique","ProductImages.findUniqueOrThrow","ProductImages.findFirst","ProductImages.findFirstOrThrow","ProductImages.findMany","ProductImages.createOne","ProductImages.createMany","ProductImages.createManyAndReturn","ProductImages.updateOne","ProductImages.updateMany","ProductImages.updateManyAndReturn","ProductImages.upsertOne","ProductImages.deleteOne","ProductImages.deleteMany","ProductImages.groupBy","ProductImages.aggregate","ProductReviews.findUnique","ProductReviews.findUniqueOrThrow","ProductReviews.findFirst","ProductReviews.findFirstOrThrow","ProductReviews.findMany","ProductReviews.createOne","ProductReviews.createMany","ProductReviews.createManyAndReturn","ProductReviews.updateOne","ProductReviews.updateMany","ProductReviews.updateManyAndReturn","ProductReviews.upsertOne","ProductReviews.deleteOne","ProductReviews.deleteMany","ProductReviews.groupBy","ProductReviews.aggregate","ProductVariants.findUnique","ProductVariants.findUniqueOrThrow","ProductVariants.findFirst","ProductVariants.findFirstOrThrow","ProductVariants.findMany","ProductVariants.createOne","ProductVariants.createMany","ProductVariants.createManyAndReturn","ProductVariants.updateOne","ProductVariants.updateMany","ProductVariants.updateManyAndReturn","ProductVariants.upsertOne","ProductVariants.deleteOne","ProductVariants.deleteMany","ProductVariants.groupBy","ProductVariants.aggregate","Refunds.findUnique","Refunds.findUniqueOrThrow","Refunds.findFirst","Refunds.findFirstOrThrow","Refunds.findMany","Refunds.createOne","Refunds.createMany","Refunds.createManyAndReturn","Refunds.updateOne","Refunds.updateMany","Refunds.updateManyAndReturn","Refunds.upsertOne","Refunds.deleteOne","Refunds.deleteMany","Refunds.groupBy","Refunds.aggregate","Shippings.findUnique","Shippings.findUniqueOrThrow","Shippings.findFirst","Shippings.findFirstOrThrow","Shippings.findMany","Shippings.createOne","Shippings.createMany","Shippings.createManyAndReturn","Shippings.updateOne","Shippings.updateMany","Shippings.updateManyAndReturn","Shippings.upsertOne","Shippings.deleteOne","Shippings.deleteMany","Shippings.groupBy","Shippings.aggregate","SiteSettings.findUnique","SiteSettings.findUniqueOrThrow","SiteSettings.findFirst","SiteSettings.findFirstOrThrow","SiteSettings.findMany","SiteSettings.createOne","SiteSettings.createMany","SiteSettings.createManyAndReturn","SiteSettings.updateOne","SiteSettings.updateMany","SiteSettings.updateManyAndReturn","SiteSettings.upsertOne","SiteSettings.deleteOne","SiteSettings.deleteMany","SiteSettings.groupBy","SiteSettings.aggregate","SizeCharts.findUnique","SizeCharts.findUniqueOrThrow","SizeCharts.findFirst","SizeCharts.findFirstOrThrow","SizeCharts.findMany","SizeCharts.createOne","SizeCharts.createMany","SizeCharts.createManyAndReturn","SizeCharts.updateOne","SizeCharts.updateMany","SizeCharts.updateManyAndReturn","SizeCharts.upsertOne","SizeCharts.deleteOne","SizeCharts.deleteMany","SizeCharts.groupBy","SizeCharts.aggregate","SizeChartMeasurements.findUnique","SizeChartMeasurements.findUniqueOrThrow","SizeChartMeasurements.findFirst","SizeChartMeasurements.findFirstOrThrow","SizeChartMeasurements.findMany","SizeChartMeasurements.createOne","SizeChartMeasurements.createMany","SizeChartMeasurements.createManyAndReturn","SizeChartMeasurements.updateOne","SizeChartMeasurements.updateMany","SizeChartMeasurements.updateManyAndReturn","SizeChartMeasurements.upsertOne","SizeChartMeasurements.deleteOne","SizeChartMeasurements.deleteMany","SizeChartMeasurements.groupBy","SizeChartMeasurements.aggregate","StockManagements.findUnique","StockManagements.findUniqueOrThrow","StockManagements.findFirst","StockManagements.findFirstOrThrow","StockManagements.findMany","StockManagements.createOne","StockManagements.createMany","StockManagements.createManyAndReturn","StockManagements.updateOne","StockManagements.updateMany","StockManagements.updateManyAndReturn","StockManagements.upsertOne","StockManagements.deleteOne","StockManagements.deleteMany","StockManagements.groupBy","StockManagements.aggregate","StockOperations.findUnique","StockOperations.findUniqueOrThrow","StockOperations.findFirst","StockOperations.findFirstOrThrow","StockOperations.findMany","StockOperations.createOne","StockOperations.createMany","StockOperations.createManyAndReturn","StockOperations.updateOne","StockOperations.updateMany","StockOperations.updateManyAndReturn","StockOperations.upsertOne","StockOperations.deleteOne","StockOperations.deleteMany","StockOperations.groupBy","StockOperations.aggregate","StockOperationItems.findUnique","StockOperationItems.findUniqueOrThrow","StockOperationItems.findFirst","StockOperationItems.findFirstOrThrow","StockOperationItems.findMany","StockOperationItems.createOne","StockOperationItems.createMany","StockOperationItems.createManyAndReturn","StockOperationItems.updateOne","StockOperationItems.updateMany","StockOperationItems.updateManyAndReturn","StockOperationItems.upsertOne","StockOperationItems.deleteOne","StockOperationItems.deleteMany","StockOperationItems.groupBy","StockOperationItems.aggregate","Users.findUnique","Users.findUniqueOrThrow","Users.findFirst","Users.findFirstOrThrow","Users.findMany","Users.createOne","Users.createMany","Users.createManyAndReturn","Users.updateOne","Users.updateMany","Users.updateManyAndReturn","Users.upsertOne","Users.deleteOne","Users.deleteMany","Users.groupBy","Users.aggregate","Warehouses.findUnique","Warehouses.findUniqueOrThrow","Warehouses.findFirst","Warehouses.findFirstOrThrow","Warehouses.findMany","Warehouses.createOne","Warehouses.createMany","Warehouses.createManyAndReturn","Warehouses.updateOne","Warehouses.updateMany","Warehouses.updateManyAndReturn","Warehouses.upsertOne","Warehouses.deleteOne","Warehouses.deleteMany","Warehouses.groupBy","Warehouses.aggregate","Wishlists.findUnique","Wishlists.findUniqueOrThrow","Wishlists.findFirst","Wishlists.findFirstOrThrow","Wishlists.findMany","Wishlists.createOne","Wishlists.createMany","Wishlists.createManyAndReturn","Wishlists.updateOne","Wishlists.updateMany","Wishlists.updateManyAndReturn","Wishlists.upsertOne","Wishlists.deleteOne","Wishlists.deleteMany","Wishlists.groupBy","Wishlists.aggregate","WishlistItems.findUnique","WishlistItems.findUniqueOrThrow","WishlistItems.findFirst","WishlistItems.findFirstOrThrow","WishlistItems.findMany","WishlistItems.createOne","WishlistItems.createMany","WishlistItems.createManyAndReturn","WishlistItems.updateOne","WishlistItems.updateMany","WishlistItems.updateManyAndReturn","WishlistItems.upsertOne","WishlistItems.deleteOne","WishlistItems.deleteMany","WishlistItems.groupBy","WishlistItems.aggregate","AND","OR","NOT","id","wishlistId","productId","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","userId","every","some","none","name","code","isDefault","isDeleted","email","password","googleId","dateOfBirth","phone","image","imagePublicId","UserRoles","role","UserStatus","status","emailVerifiedAt","phoneVerifiedAt","lastLoggedInAt","tokenVersion","operationId","inventoryId","destinationInventoryId","variantId","quantity","unitCost","StockAdjustmentType","adjustmentType","previousQuantity","adjustedQuantity","resultingQuantity","StockOperationType","type","StockOperationStatus","warehouseId","destinationWarehouseId","orderId","supplier","reference","reason","note","idempotencyKey","createdById","orderItemId","performedById","StockManagementType","stockBefore","stockAfter","reservedBefore","reservedAfter","referenceId","referenceType","sizeChartId","size","sortOrder","isActive","string_contains","string_starts_with","string_ends_with","array_starts_with","array_ends_with","array_contains","description","categoryId","MeasurementUnit","unit","key","value","group","label","isPublic","courierName","courierService","trackingNumber","consignmentId","ShippingStatus","estimatedDelivery","shippingAt","deliveredAt","trackingUrl","deliveryNote","paymentId","refundNumber","amount","currency","RefundStatus","gatewayRefundId","transactionReference","processedBy","requestedBy","processedAt","completedAt","sku","barcode","color","colorCode","unit_cost","price","salePrice","stock","reservedStock","lowStockThreshold","ProductVariantStatus","rating","title","comment","isVerifiedPurchase","ProductReviewStatus","helpfulContent","url","alt","logo","isPrimary","brandId","slug","shortDescription","ProductStatus","isFeatured","isNewArrival","isBestSeller","metaTitle","metaDescription","publishedAt","PaymentMethod","method","PaymentStatus","gatewayInfo","tokenHash","expiresAt","usedAt","productName","productSlug","productImage","variantName","unitPrice","discountAmount","totalPrice","addressLine","city","district","postalCode","country","landmark","deliveryInstructions","orderNumber","customerName","customerEmail","customerPhone","OrderStatus","subtotal","shippingCost","taxAmount","totalAmount","customerNote","adminNote","confirmedAt","cancelledAt","message","NotificationType","NotificationPriority","priority","NotificationChannels","channel","accountUrl","metaData","isRead","readAt","sentAt","failedAt","failureReason","quantityOnHand","quantityReserved","reOrderLevel","question","answer","displayOrder","FaqStatus","couponId","couponCode","CouponType","maxDiscount","minOrderAmount","usageLimit","usagePerUser","usedCount","startsAt","firstOrderOnly","CouponStatus","subject","ContactMessageCategory","ContactMessageStatus","repliedAt","creatorId","parentId","icon","CategoryStatus","cartId","logoPublicId","banner","bannerPublicId","website","BrandStatus","subtitle","mobileImage","buttonText","buttonLink","BannerPosition","position","endsAt","BannerStatus","altText","AddressType","addressType","isDefaultBilling","isDefaultShipping","couponId_userId_orderId","orderId_type","variantId_warehouseId","wishlistId_productId","userId_productId","sizeChartId_size","productId_categoryId","cartId_variantId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "nRPJAqAEFAEAAOgHACDlBAAAxgkAMOYEAACQAQAQ5wQAAMYJADDoBAEAAAAB6wRAAIgIACHsBEAAiAgAIfgEAQC7CAAh_AQBAIYIACGEBQEAhggAIYQGAQCGCAAhhQYBAIYIACGGBgEAhggAIYcGAQCHCAAhiAYBAIYIACGJBgEAhwgAIYoGAQCGCAAhzwYAAMcJzwYi0AYgAMUJACHRBiAAxQkAIQEAAAABACAKAQAA6AcAIBMAAJoJACDlBAAAmQkAMOYEAAADABDnBAAAmQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhkwYQAOMIACEBAAAAAwAgCwQAAIAKACARAADNCQAg5QQAAP8JADDmBAAABQAQ5wQAAP8JADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACGSBQEAuwgAIZMFAgD9CAAhvwYBALsIACECBAAAoQ8AIBEAAPIQACAMBAAAgAoAIBEAAM0JACDlBAAA_wkAMOYEAAAFABDnBAAA_wkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAhkgUBALsIACGTBQIA_QgAIb8GAQC7CAAh2QYAAP4JACADAAAABQAgAgAABgAwAwAABwAgDwgAAPYJACANAAD3CQAgDgAAoQkAIOUEAAD0CQAw5gQAAAkAEOcEAAD0CQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH_BCAAxQkAIbIFIADxBwAhuQUBAIcIACG6BQEAswkAIbwFAAD1CbwFIgEAAAAJACAZBQAA6AcAIAYAAPYJACAHAACXCAAgCgAA8AkAIAsAAP0JACDlBAAA-wkAMOYEAAALABDnBAAA-wkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGFBQEAhwgAIYYFAQCHCAAhigUAAPwJvwYiuQUBAIcIACHtBQEAhwgAIfAFIADxBwAh8wUBAIcIACH0BQEAhwgAIaoGAgCLCAAhuwYBALsIACG8BgEAswkAIb0GAQCHCAAhAQAAAAsAIAEAAAALACAOBQAAnQoAIAYAAP0QACAHAACsDwAgCgAA_BAAIAsAAP8QACCFBQAArQsAIIYFAACtCwAguQUAAK0LACDtBQAArQsAIPMFAACtCwAg9AUAAK0LACCqBgAArQsAILwGAACtCwAgvQYAAK0LACAZBQAA6AcAIAYAAPYJACAHAACXCAAgCgAA8AkAIAsAAP0JACDlBAAA-wkAMOYEAAALABDnBAAA-wkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh_AQBAAAAAf8EIADxBwAhhQUBAIcIACGGBQEAhwgAIYoFAAD8Cb8GIrkFAQCHCAAh7QUBAAAAAfAFIADxBwAh8wUBAIcIACH0BQEAhwgAIaoGAgCLCAAhuwYBALsIACG8BgEAswkAIb0GAQCHCAAhAwAAAAsAIAIAAA4AMAMAAA8AIAkIAAD6CQAgCQAA4wkAIOUEAAD5CQAw5gQAABEAEOcEAAD5CQAw6AQBALsIACHqBAEAuwgAIf8EIADxBwAhugUBALsIACECCAAA_RAAIAkAAPcQACAKCAAA-gkAIAkAAOMJACDlBAAA-QkAMOYEAAARABDnBAAA-QkAMOgEAQAAAAHqBAEAuwgAIf8EIADxBwAhugUBALsIACHYBgAA-AkAIAMAAAARACACAAASADADAAATACAGCAAA_RAAIA0AAP4QACAOAADeEAAg_wQAAK0LACC5BQAArQsAILoFAACtCwAgDwgAAPYJACANAAD3CQAgDgAAoQkAIOUEAAD0CQAw5gQAAAkAEOcEAAD0CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH8BAEAAAAB_wQgAMUJACGyBSAA8QcAIbkFAQCHCAAhugUBALMJACG8BQAA9Qm8BSIDAAAACQAgAgAAFQAwAwAAFgAgAQAAAAsAIAEAAAARACABAAAACQAgCgsAAPMJACANAAC8CAAg5QQAAPIJADDmBAAAGwAQ5wQAAPIJADDoBAEAuwgAIa8FAQC7CAAhsAUBAIYIACGxBQIA_QgAIbIFIADxBwAhAQsAAPgQACALCwAA8wkAIA0AALwIACDlBAAA8gkAMOYEAAAbABDnBAAA8gkAMOgEAQAAAAGvBQEAuwgAIbAFAQCGCAAhsQUCAP0IACGyBSAA8QcAIdcGAADxCQAgAwAAABsAIAIAABwAMAMAAB0AIB8LAADsCQAgDwAA7QkAIBAAAO4JACARAADvCQAgEgAAkggAIBUAAOkHACAWAADwCQAg5QQAAOoJADDmBAAAHwAQ5wQAAOoJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIYIACGGBQEAhggAIYoFAADrCfAFIq8FAQCzCQAhuQUBAIYIACHcBRAA4wgAId0FEACJCQAh7AUBALMJACHtBQEAhggAIe4FAQCGCAAh8AUgAPEHACHxBSAA8QcAIfIFIADxBwAh8wUBAIcIACH0BQEAhwgAIfUFQACICAAhDQsAAPgQACAPAAD5EAAgEAAA-hAAIBEAAPsQACASAACnDwAgFQAAngoAIBYAAPwQACCvBQAArQsAIN0FAACtCwAg7AUAAK0LACDzBQAArQsAIPQFAACtCwAg9QUAAK0LACAfCwAA7AkAIA8AAO0JACAQAADuCQAgEQAA7wkAIBIAAJIIACAVAADpBwAgFgAA8AkAIOUEAADqCQAw5gQAAB8AEOcEAADqCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIYIACGGBQEAhggAIYoFAADrCfAFIq8FAQCzCQAhuQUBAIYIACHcBRAA4wgAId0FEACJCQAh7AUBALMJACHtBQEAAAAB7gUBAIYIACHwBSAA8QcAIfEFIADxBwAh8gUgAPEHACHzBQEAhwgAIfQFAQCHCAAh9QVAAIgIACEDAAAAHwAgAgAAIAAwAwAAIQAgAQAAABsAIAEAAAAfACAUDgAAoQkAIOUEAACfCQAw5gQAACUAEOcEAACfCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACGKBQAAoAnFBiK5BQEAhwgAIeoFAQCGCAAh7QUBAIYIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIA_QgAIcAGAQCGCAAhwQYBAIcIACHCBgEAhwgAIcMGAQCHCAAhAQAAACUAIAMAAAAfACACAAAgADADAAAhACABAAAAHwAgDwkAAOMJACDlBAAA6QkAMOYEAAApABDnBAAA6QkAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGGBQEAhggAIbEFAgD9CAAh6AUBAIYIACHpBQEAhwgAIeoFAQCHCAAh6wUgAPEHACEDCQAA9xAAIOkFAACtCwAg6gUAAK0LACAPCQAA4wkAIOUEAADpCQAw5gQAACkAEOcEAADpCQAw6AQBAAAAAeoEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhhgUBAIYIACGxBQIA_QgAIegFAQCGCAAh6QUBAIcIACHqBQEAhwgAIesFIADxBwAhAwAAACkAIAIAACoAMAMAACsAIBsJAADjCQAgFwAA8gcAIDAAAN0JACAxAACaCQAgMgAAvQkAIOUEAADnCQAw5gQAAC0AEOcEAADnCQAw6AQBALsIACHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYUFAQCGCAAhhgUBAIYIACGKBQAA6AniBSKwBQEAhwgAIdcFAQCGCAAh2AUBAIcIACHZBQEAhwgAIdoFAQCHCAAh2wUQAIkJACHcBRAA4wgAId0FEACJCQAh3gUCAP0IACHfBQIA_QgAIeAFAgD9CAAhCwkAAPcQACAXAACrCwAgMAAA9hAAIDEAAMwQACAyAADvEAAgsAUAAK0LACDYBQAArQsAINkFAACtCwAg2gUAAK0LACDbBQAArQsAIN0FAACtCwAgGwkAAOMJACAXAADyBwAgMAAA3QkAIDEAAJoJACAyAAC9CQAg5QQAAOcJADDmBAAALQAQ5wQAAOcJADDoBAEAAAAB6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGFBQEAhggAIYYFAQCGCAAhigUAAOgJ4gUisAUBAIcIACHXBQEAhggAIdgFAQCHCAAh2QUBAIcIACHaBQEAhwgAIdsFEACJCQAh3AUQAOMIACHdBRAAiQkAId4FAgD9CAAh3wUCAP0IACHgBQIA_QgAIQMAAAAtACACAAAuADADAAAvACAQAQAA6AcAIAkAAOMJACDlBAAA5QkAMOYEAAAxABDnBAAA5QkAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACGKBQAA5gnnBSLiBQIA_QgAIeMFAQCHCAAh5AUBAIYIACHlBSAA8QcAIecFAgCLCAAhBAEAAJ0KACAJAAD3EAAg4wUAAK0LACDnBQAArQsAIBEBAADoBwAgCQAA4wkAIOUEAADlCQAw5gQAADEAEOcEAADlCQAw6AQBAAAAAeoEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhigUAAOYJ5wUi4gUCAP0IACHjBQEAhwgAIeQFAQCGCAAh5QUgAPEHACHnBQIAiwgAIdYGAADkCQAgAwAAADEAIAIAADIAMAMAADMAIAoJAADjCQAgFAAA4gkAIOUEAADhCQAw5gQAADUAEOcEAADhCQAw6AQBALsIACHpBAEAuwgAIeoEAQC7CAAh6wRAAOcHACHsBEAA5wcAIQIJAAD3EAAgFAAAog8AIAsJAADjCQAgFAAA4gkAIOUEAADhCQAw5gQAADUAEOcEAADhCQAw6AQBAAAAAekEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh1QYAAOAJACADAAAANQAgAgAANgAwAwAANwAgAwAAADUAIAIAADYAMAMAADcAIAEAAAA1ACADAAAAEQAgAgAAEgAwAwAAEwAgAQAAACkAIAEAAAAtACABAAAAMQAgAQAAADUAIAEAAAARACAREQAAzQkAIBgAANsJACAtAACRCAAgLgAA3QkAIC8AAN0JACDlBAAA3wkAMOYEAABBABDnBAAA3wkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGdBQEAuwgAIaUGAgD9CAAhpgYCAP0IACGnBgIA_QgAIQURAADyEAAgGAAA9RAAIC0AAKYPACAuAAD2EAAgLwAA9hAAIBIRAADNCQAgGAAA2wkAIC0AAJEIACAuAADdCQAgLwAA3QkAIOUEAADfCQAw5gQAAEEAEOcEAADfCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhnQUBALsIACGlBgIA_QgAIaYGAgD9CAAhpwYCAP0IACHUBgAA3gkAIAMAAABBACACAABCADADAABDACADAAAAQQAgAgAAQgAwAwAAQwAgGAUAALUJACATAADdCQAgGAAA2wkAIBkAANwJACAaAADQCQAgKgAAkQgAIOUEAADYCQAw5gQAAEYAEOcEAADYCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAA2gmdBSKbBQAA2QmbBSKdBQEAuwgAIZ4FAQCzCQAhnwUBALMJACGgBQEAhwgAIaEFAQCHCAAhogUBAIcIACGjBQEAhwgAIaQFAQCHCAAhpQUBALMJACEOBQAAnQoAIBMAAPYQACAYAAD1EAAgGQAA9RAAIBoAAM4PACAqAACmDwAgngUAAK0LACCfBQAArQsAIKAFAACtCwAgoQUAAK0LACCiBQAArQsAIKMFAACtCwAgpAUAAK0LACClBQAArQsAIBkFAAC1CQAgEwAA3QkAIBgAANsJACAZAADcCQAgGgAA0AkAICoAAJEIACDlBAAA2AkAMOYEAABGABDnBAAA2AkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAA2gmdBSKbBQAA2QmbBSKdBQEAuwgAIZ4FAQCzCQAhnwUBALMJACGgBQEAhwgAIaEFAQCHCAAhogUBAIcIACGjBQEAhwgAIaQFAQAAAAGlBQEAswkAIdMGAADXCQAgAwAAAEYAIAIAAEcAMAMAAEgAIA0XAADyBwAgKwAA8wcAICwAAPMHACDlBAAA8AcAMOYEAABKABDnBAAA8AcAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_QQBAIYIACH-BCAA8QcAIf8EIADxBwAhAQAAAEoAIB8BAAC1CQAgEwAAvQkAIBsAALkJACAdAADkCAAgHgAAugkAICEAALsJACAiAAC8CQAgJwAAkQgAICgAAPMHACDlBAAAtwkAMOYEAABMABDnBAAAtwkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGKBQAAuAmQBiKCBhAA4wgAIYsGAQCGCAAhjAYBAIYIACGNBgEAhggAIY4GAQCGCAAhkAYQAOMIACGRBhAA4wgAIZIGEADjCAAhkwYQAOMIACGUBgEAhwgAIZUGAQCHCAAhlgZAAIgIACGXBkAAiAgAIQEAAABMACAPGgAAxAgAIB0AAOQIACDlBAAA4AgAMOYEAABOABDnBAAA4AgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIYoFAADiCPkFIp8FAQC7CAAhuQUBAIcIACHOBRAA4wgAIc8FAQCGCAAh9wUAAOEI9wUi-QUAALwIACABAAAATgAgFxoAAMQIACAbAAC0CQAgHAAAtQkAIOUEAACxCQAw5gQAAFAAEOcEAACxCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAAsgnRBSKfBQEAuwgAIbkFAQCHCAAhzAUBALsIACHNBQEAhggAIc4FEADjCAAhzwUBAIYIACHRBQEAhwgAIdIFAQCHCAAh0wUBAIcIACHUBQEAswkAIdUFQACICAAh1gVAAIgIACEBAAAAUAAgIiEAAJAIACAnAACRCAAgKAAA8wcAIDMAAIwIACA0AACNCAAgNQAAjggAIDYAAI8IACA3AACSCAAgOAAAkwgAIDkAAJQIACA6AACVCAAgOwAAlggAIDwAAJcIACDlBAAAhQgAMOYEAABSABDnBAAAhQgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGABQEAhggAIYEFAQCHCAAhggUBAIcIACGDBUAAiAgAIYQFAQCHCAAhhQUBAIcIACGGBQEAhwgAIYgFAACJCIgFIooFAACKCIoFIosFQACICAAhjAVAAIgIACGNBUAAiAgAIY4FAgCLCAAhAQAAAFIAIBMaAADECAAg5QQAAMIIADDmBAAAVAAQ5wQAAMIIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYoFAADDCMcFIp8FAQC7CAAhwgUBAIcIACHDBQEAhwgAIcQFAQCHCAAhxQUBAIcIACHHBUAAiAgAIcgFQACICAAhyQVAAIgIACHKBQEAhwgAIcsFAQCHCAAhAQAAAFQAIAEAAABSACAQAQAAtQkAIBoAAMQIACAgAADWCQAg5QQAANUJADDmBAAAVwAQ5wQAANUJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH4BAEAswkAIf8EIADxBwAhnwUBALsIACH8BUAA5wcAIYIGEADjCAAhrAYBALsIACGtBgEAhggAIQEAAABXACAEAQAAnQoAIBoAAM4PACAgAAD0EAAg-AQAAK0LACARAQAAtQkAIBoAAMQIACAgAADWCQAg5QQAANUJADDmBAAAVwAQ5wQAANUJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGfBQEAAAAB_AVAAOcHACGCBhAA4wgAIawGAQC7CAAhrQYBAIYIACHSBgAA1AkAIAMAAABXACACAABZADADAABaACABAAAAVwAgAQAAAFIAIAEAAABQACASGgAAxAgAIOUEAADoCAAw5gQAAF8AEOcEAADoCAAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH_BCAA8QcAIYQFAQCGCAAhnwUBALsIACGEBgEAhggAIYUGAQCGCAAhhgYBAIYIACGHBgEAhggAIYgGAQCGCAAhiQYBAIYIACGKBgEAhwgAIQEAAABfACAXEQAAzQkAIBoAAMQIACAnAACRCAAgPAEAhggAIeUEAADTCQAw5gQAAGEAEOcEAADTCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGSBQEAuwgAIZMFAgD9CAAhnwUBALsIACG5BQEAhwgAIdcFAQCGCAAh_QUBAIYIACH-BQEAhggAIf8FAQCGCAAhgAYBAIYIACGBBhAA4wgAIYIGEADjCAAhgwYQAOMIACEEEQAA8hAAIBoAAM4PACAnAACmDwAguQUAAK0LACAXEQAAzQkAIBoAAMQIACAnAACRCAAgPAEAhggAIeUEAADTCQAw5gQAAGEAEOcEAADTCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhkwUCAP0IACGfBQEAuwgAIbkFAQCHCAAh1wUBAIYIACH9BQEAhggAIf4FAQCGCAAh_wUBAIYIACGABgEAhggAIYEGEADjCAAhggYQAOMIACGDBhAA4wgAIQMAAABhACACAABiADADAABjACAcGgAA0AkAICMAAMsJACAkAADRCQAgJQAAtQkAICYAANIJACDlBAAAzgkAMOYEAABlABDnBAAAzgkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhjwUBALMJACGQBQEAuwgAIZMFAgD9CAAhmwUAAM8JqQUinwUBALMJACGiBQEAhwgAIaMFAQCHCAAhpAUBAIcIACGmBQEAswkAIacFAQCzCQAhqQUCAP0IACGqBQIA_QgAIasFAgCLCAAhrAUCAIsIACGtBQEAhwgAIa4FAQCHCAAhEBoAAM4PACAjAADxEAAgJAAA8xAAICUAAJ0KACAmAADwEAAgjwUAAK0LACCfBQAArQsAIKIFAACtCwAgowUAAK0LACCkBQAArQsAIKYFAACtCwAgpwUAAK0LACCrBQAArQsAIKwFAACtCwAgrQUAAK0LACCuBQAArQsAIBwaAADQCQAgIwAAywkAICQAANEJACAlAAC1CQAgJgAA0gkAIOUEAADOCQAw5gQAAGUAEOcEAADOCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIY8FAQCzCQAhkAUBALsIACGTBQIA_QgAIZsFAADPCakFIp8FAQCzCQAhogUBAIcIACGjBQEAhwgAIaQFAQAAAAGmBQEAswkAIacFAQCzCQAhqQUCAP0IACGqBQIA_QgAIasFAgCLCAAhrAUCAIsIACGtBQEAhwgAIa4FAQCHCAAhAwAAAGUAIAIAAGYAMAMAAGcAIAEAAABMACABAAAAYQAgAQAAAFIAIAEAAABGACABAAAAZQAgAwAAAGUAIAIAAGYAMAMAAGcAIAMAAABGACACAABHADADAABIACABAAAAYQAgAQAAAGUAIAEAAABGACABAAAAUgAgExEAAM0JACAjAADLCQAgJgAAygkAICkAAMwJACDlBAAAyAkAMOYEAAB0ABDnBAAAyAkAMOgEAQC7CAAh6wRAAOcHACGPBQEAuwgAIZAFAQC7CAAhkQUBALMJACGSBQEAuwgAIZMFAgD9CAAhlAUQAIkJACGWBQAAyQmWBSOXBQIAiwgAIZgFAgCLCAAhmQUCAIsIACEKEQAA8hAAICMAAPEQACAmAADwEAAgKQAA8RAAIJEFAACtCwAglAUAAK0LACCWBQAArQsAIJcFAACtCwAgmAUAAK0LACCZBQAArQsAIBMRAADNCQAgIwAAywkAICYAAMoJACApAADMCQAg5QQAAMgJADDmBAAAdAAQ5wQAAMgJADDoBAEAAAAB6wRAAOcHACGPBQEAuwgAIZAFAQC7CAAhkQUBALMJACGSBQEAuwgAIZMFAgD9CAAhlAUQAIkJACGWBQAAyQmWBSOXBQIAiwgAIZgFAgCLCAAhmQUCAIsIACEDAAAAdAAgAgAAdQAwAwAAdgAgAQAAAEEAIAMAAABlACACAABmADADAABnACABAAAAdAAgAQAAAGUAIAMAAABGACACAABHADADAABIACABAAAAQQAgAQAAAEYAIAEAAABGACADAAAAZQAgAgAAZgAwAwAAZwAgAwAAAHQAIAIAAHUAMAMAAHYAIAMAAAB0ACACAAB1ADADAAB2ACABAAAAZQAgAQAAAHQAIAEAAAB0ACADAAAAdAAgAgAAdQAwAwAAdgAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAABhACACAABiADADAABjACABAAAAQQAgAQAAAHQAIAEAAAAFACABAAAAYQAgAQAAAAUAIAkBAADoBwAgEwAA6QcAIOUEAADmBwAw5gQAAI4BABDnBAAA5gcAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhAQAAAI4BACAUAQAA6AcAIOUEAADGCQAw5gQAAJABABDnBAAAxgkAMOgEAQC7CAAh6wRAAIgIACHsBEAAiAgAIfgEAQC7CAAh_AQBAIYIACGEBQEAhggAIYQGAQCGCAAhhQYBAIYIACGGBgEAhggAIYcGAQCHCAAhiAYBAIYIACGJBgEAhwgAIYoGAQCGCAAhzwYAAMcJzwYi0AYgAMUJACHRBiAAxQkAIQcBAACdCgAg6wQAAK0LACDsBAAArQsAIIcGAACtCwAgiQYAAK0LACDQBgAArQsAINEGAACtCwAgAwAAAJABACACAACRAQAwAwAAAQAgEgEAALUJACAIAADDCbkGIuUEAADCCQAw5gQAAJMBABDnBAAAwgkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_AQBAIYIACH_BCAAxQkAIYAFAQCGCAAhhAUBAIcIACGKBQAAxAm6BiKVBgEAhwgAIZgGAQCGCAAhtwYBAIYIACG6BkAAiAgAIQYBAACdCgAg-AQAAK0LACD_BAAArQsAIIQFAACtCwAglQYAAK0LACC6BgAArQsAIBIBAAC1CQAgCAAAwwm5BiLlBAAAwgkAMOYEAACTAQAQ5wQAAMIJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_AQBAIYIACH_BCAAxQkAIYAFAQCGCAAhhAUBAIcIACGKBQAAxAm6BiKVBgEAhwgAIZgGAQCGCAAhtwYBAIYIACG6BkAAiAgAIQMAAACTAQAgAgAAlAEAMAMAAJUBACABAAAAUgAgAwAAAFcAIAIAAFkAMAMAAFoAIAMAAABlACACAABmADADAABnACADAAAARgAgAgAARwAwAwAASAAgAwAAADEAIAIAADIAMAMAADMAIBQBAADoBwAg5QQAAL4JADDmBAAAnAEAEOcEAAC-CQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACGbBQAAvwmaBiLjBQEAhggAIZgGAQCGCAAhmwYAAMAJmwYinQYAAMEJnQYingYBAIYIACGfBgAAvAgAIKAGIADxBwAhoQZAAIgIACGiBkAAiAgAIaMGQACICAAhpAYBAIcIACEFAQAAnQoAIKEGAACtCwAgogYAAK0LACCjBgAArQsAIKQGAACtCwAgFAEAAOgHACDlBAAAvgkAMOYEAACcAQAQ5wQAAL4JADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhmwUAAL8JmgYi4wUBAIYIACGYBgEAhggAIZsGAADACZsGIp0GAADBCZ0GIp4GAQCGCAAhnwYAALwIACCgBiAA8QcAIaEGQACICAAhogZAAIgIACGjBkAAiAgAIaQGAQCHCAAhAwAAAJwBACACAACdAQAwAwAAngEAIA4BAACdCgAgEwAA7xAAIBsAAOsQACAdAAD1DwAgHgAA7BAAICEAAO0QACAiAADuEAAgJwAApg8AICgAAKwLACD4BAAArQsAIJQGAACtCwAglQYAAK0LACCWBgAArQsAIJcGAACtCwAgHwEAALUJACATAAC9CQAgGwAAuQkAIB0AAOQIACAeAAC6CQAgIQAAuwkAICIAALwJACAnAACRCAAgKAAA8wcAIOUEAAC3CQAw5gQAAEwAEOcEAAC3CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH4BAEAswkAIf8EIADxBwAhigUAALgJkAYiggYQAOMIACGLBgEAhggAIYwGAQCGCAAhjQYBAIYIACGOBgEAhggAIZAGEADjCAAhkQYQAOMIACGSBhAA4wgAIZMGEADjCAAhlAYBAIcIACGVBgEAhwgAIZYGQACICAAhlwZAAIgIACEDAAAATAAgAgAAoAEAMAMAAKEBACAKGgAAzg8AIBsAAOsQACAcAACdCgAguQUAAK0LACDRBQAArQsAINIFAACtCwAg0wUAAK0LACDUBQAArQsAINUFAACtCwAg1gUAAK0LACAXGgAAxAgAIBsAALQJACAcAAC1CQAg5QQAALEJADDmBAAAUAAQ5wQAALEJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAALIJ0QUinwUBAAAAAbkFAQCHCAAhzAUBAAAAAc0FAQCGCAAhzgUQAOMIACHPBQEAhggAIdEFAQCHCAAh0gUBAIcIACHTBQEAhwgAIdQFAQCzCQAh1QVAAIgIACHWBUAAiAgAIQMAAABQACACAACjAQAwAwAApAEAIAoBAADoBwAg5QQAALAJADDmBAAApgEAEOcEAACwCQAw6AQBALsIACHrBEAA5wcAIfgEAQC7CAAh-gUBAIYIACH7BUAA5wcAIfwFQACICAAhAgEAAJ0KACD8BQAArQsAIAoBAADoBwAg5QQAALAJADDmBAAApgEAEOcEAACwCQAw6AQBAAAAAesEQADnBwAh-AQBALsIACH6BQEAAAAB-wVAAOcHACH8BUAAiAgAIQMAAACmAQAgAgAApwEAMAMAAKgBACADAAAACwAgAgAADgAwAwAADwAgAQAAAJABACABAAAAkwEAIAEAAABXACABAAAAZQAgAQAAAEYAIAEAAAAxACABAAAAnAEAIAEAAABMACABAAAAUAAgAQAAAKYBACABAAAACwAgAQAAAAEAIAMAAACQAQAgAgAAkQEAMAMAAAEAIAMAAACQAQAgAgAAkQEAMAMAAAEAIAMAAACQAQAgAgAAkQEAMAMAAAEAIBEBAADqEAAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAfwEAQAAAAGEBQEAAAABhAYBAAAAAYUGAQAAAAGGBgEAAAABhwYBAAAAAYgGAQAAAAGJBgEAAAABigYBAAAAAc8GAAAAzwYC0AYgAAAAAdEGIAAAAAEBQgAAugEAIBDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_AQBAAAAAYQFAQAAAAGEBgEAAAABhQYBAAAAAYYGAQAAAAGHBgEAAAABiAYBAAAAAYkGAQAAAAGKBgEAAAABzwYAAADPBgLQBiAAAAAB0QYgAAAAAQFCAAC8AQAwAUIAALwBADARAQAA6RAAIOgEAQCECgAh6wRAALMLACHsBEAAswsAIfgEAQCECgAh_AQBAIQKACGEBQEAhAoAIYQGAQCECgAhhQYBAIQKACGGBgEAhAoAIYcGAQCyCgAhiAYBAIQKACGJBgEAsgoAIYoGAQCECgAhzwYAAPoOzwYi0AYgAN4LACHRBiAA3gsAIQIAAAABACBCAAC_AQAgEOgEAQCECgAh6wRAALMLACHsBEAAswsAIfgEAQCECgAh_AQBAIQKACGEBQEAhAoAIYQGAQCECgAhhQYBAIQKACGGBgEAhAoAIYcGAQCyCgAhiAYBAIQKACGJBgEAsgoAIYoGAQCECgAhzwYAAPoOzwYi0AYgAN4LACHRBiAA3gsAIQIAAACQAQAgQgAAwQEAIAIAAACQAQAgQgAAwQEAIAMAAAABACBJAAC6AQAgSgAAvwEAIAEAAAABACABAAAAkAEAIAkMAADmEAAgTwAA6BAAIFAAAOcQACDrBAAArQsAIOwEAACtCwAghwYAAK0LACCJBgAArQsAINAGAACtCwAg0QYAAK0LACAT5QQAAKwJADDmBAAAyAEAEOcEAACsCQAw6AQBAN4HACHrBEAA9gcAIewEQAD2BwAh-AQBAN4HACH8BAEA6wcAIYQFAQDrBwAhhAYBAOsHACGFBgEA6wcAIYYGAQDrBwAhhwYBAPUHACGIBgEA6wcAIYkGAQD1BwAhigYBAOsHACHPBgAArQnPBiLQBiAAtAgAIdEGIAC0CAAhAwAAAJABACACAADHAQAwTgAAyAEAIAMAAACQAQAgAgAAkQEAMAMAAAEAIBPlBAAAqQkAMOYEAADOAQAQ5wQAAKkJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIYUFAQCGCAAhigUAAKsJzQYiuQUBAIcIACHjBQEAhggAIaoGAgD9CAAhtAZAAIgIACHFBgEAhwgAIcYGAQCHCAAhxwYBAIcIACHIBgEAhwgAIcoGAACqCcoGIssGQADnBwAhzQYBAIcIACEBAAAAywEAIAEAAADLAQAgE-UEAACpCQAw5gQAAM4BABDnBAAAqQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIYUFAQCGCAAhigUAAKsJzQYiuQUBAIcIACHjBQEAhggAIaoGAgD9CAAhtAZAAIgIACHFBgEAhwgAIcYGAQCHCAAhxwYBAIcIACHIBgEAhwgAIcoGAACqCcoGIssGQADnBwAhzQYBAIcIACEHuQUAAK0LACC0BgAArQsAIMUGAACtCwAgxgYAAK0LACDHBgAArQsAIMgGAACtCwAgzQYAAK0LACADAAAAzgEAIAIAAM8BADADAADLAQAgAwAAAM4BACACAADPAQAwAwAAywEAIAMAAADOAQAgAgAAzwEAMAMAAMsBACAQ6AQBAAAAAesEQAAAAAHsBEAAAAABhQUBAAAAAYoFAAAAzQYCuQUBAAAAAeMFAQAAAAGqBgIAAAABtAZAAAAAAcUGAQAAAAHGBgEAAAABxwYBAAAAAcgGAQAAAAHKBgAAAMoGAssGQAAAAAHNBgEAAAABAUIAANMBACAQ6AQBAAAAAesEQAAAAAHsBEAAAAABhQUBAAAAAYoFAAAAzQYCuQUBAAAAAeMFAQAAAAGqBgIAAAABtAZAAAAAAcUGAQAAAAHGBgEAAAABxwYBAAAAAcgGAQAAAAHKBgAAAMoGAssGQAAAAAHNBgEAAAABAUIAANUBADABQgAA1QEAMBDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGFBQEAhAoAIYoFAADlEM0GIrkFAQCyCgAh4wUBAIQKACGqBgIAxAoAIbQGQACzCwAhxQYBALIKACHGBgEAsgoAIccGAQCyCgAhyAYBALIKACHKBgAA5BDKBiLLBkAAhQoAIc0GAQCyCgAhAgAAAMsBACBCAADYAQAgEOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIYUFAQCECgAhigUAAOUQzQYiuQUBALIKACHjBQEAhAoAIaoGAgDECgAhtAZAALMLACHFBgEAsgoAIcYGAQCyCgAhxwYBALIKACHIBgEAsgoAIcoGAADkEMoGIssGQACFCgAhzQYBALIKACECAAAAzgEAIEIAANoBACACAAAAzgEAIEIAANoBACADAAAAywEAIEkAANMBACBKAADYAQAgAQAAAMsBACABAAAAzgEAIAwMAADfEAAgTwAA4hAAIFAAAOEQACBhAADgEAAgYgAA4xAAILkFAACtCwAgtAYAAK0LACDFBgAArQsAIMYGAACtCwAgxwYAAK0LACDIBgAArQsAIM0GAACtCwAgE-UEAACiCQAw5gQAAOEBABDnBAAAogkAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIYUFAQDrBwAhigUAAKQJzQYiuQUBAPUHACHjBQEA6wcAIaoGAgCaCAAhtAZAAPYHACHFBgEA9QcAIcYGAQD1BwAhxwYBAPUHACHIBgEA9QcAIcoGAACjCcoGIssGQADfBwAhzQYBAPUHACEDAAAAzgEAIAIAAOABADBOAADhAQAgAwAAAM4BACACAADPAQAwAwAAywEAIBQOAAChCQAg5QQAAJ8JADDmBAAAJQAQ5wQAAJ8JADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfwEAQAAAAGKBQAAoAnFBiK5BQEAhwgAIeoFAQCGCAAh7QUBAAAAAfAFIADxBwAh8wUBAIcIACH0BQEAhwgAIaoGAgD9CAAhwAYBAIYIACHBBgEAhwgAIcIGAQCHCAAhwwYBAIcIACEBAAAA5AEAIAEAAADkAQAgBw4AAN4QACC5BQAArQsAIPMFAACtCwAg9AUAAK0LACDBBgAArQsAIMIGAACtCwAgwwYAAK0LACADAAAAJQAgAgAA5wEAMAMAAOQBACADAAAAJQAgAgAA5wEAMAMAAOQBACADAAAAJQAgAgAA5wEAMAMAAOQBACARDgAA3RAAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAGKBQAAAMUGArkFAQAAAAHqBQEAAAAB7QUBAAAAAfAFIAAAAAHzBQEAAAAB9AUBAAAAAaoGAgAAAAHABgEAAAABwQYBAAAAAcIGAQAAAAHDBgEAAAABAUIAAOsBACAQ6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAYoFAAAAxQYCuQUBAAAAAeoFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAcAGAQAAAAHBBgEAAAABwgYBAAAAAcMGAQAAAAEBQgAA7QEAMAFCAADtAQAwEQ4AANMQACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIYoFAADSEMUGIrkFAQCyCgAh6gUBAIQKACHtBQEAhAoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDECgAhwAYBAIQKACHBBgEAsgoAIcIGAQCyCgAhwwYBALIKACECAAAA5AEAIEIAAPABACAQ6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACGKBQAA0hDFBiK5BQEAsgoAIeoFAQCECgAh7QUBAIQKACHwBSAAogoAIfMFAQCyCgAh9AUBALIKACGqBgIAxAoAIcAGAQCECgAhwQYBALIKACHCBgEAsgoAIcMGAQCyCgAhAgAAACUAIEIAAPIBACACAAAAJQAgQgAA8gEAIAMAAADkAQAgSQAA6wEAIEoAAPABACABAAAA5AEAIAEAAAAlACALDAAAzRAAIE8AANAQACBQAADPEAAgYQAAzhAAIGIAANEQACC5BQAArQsAIPMFAACtCwAg9AUAAK0LACDBBgAArQsAIMIGAACtCwAgwwYAAK0LACAT5QQAAJsJADDmBAAA-QEAEOcEAACbCQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACGKBQAAnAnFBiK5BQEA9QcAIeoFAQDrBwAh7QUBAOsHACHwBSAA7AcAIfMFAQD1BwAh9AUBAPUHACGqBgIAmggAIcAGAQDrBwAhwQYBAPUHACHCBgEA9QcAIcMGAQD1BwAhAwAAACUAIAIAAPgBADBOAAD5AQAgAwAAACUAIAIAAOcBADADAADkAQAgCgEAAOgHACATAACaCQAg5QQAAJkJADDmBAAAAwAQ5wQAAJkJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfgEAQAAAAGTBhAA4wgAIQEAAAD8AQAgAQAAAPwBACACAQAAnQoAIBMAAMwQACADAAAAAwAgAgAA_wEAMAMAAPwBACADAAAAAwAgAgAA_wEAMAMAAPwBACADAAAAAwAgAgAA_wEAMAMAAPwBACAHAQAAyxAAIBMAAJMPACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABkwYQAAAAAQFCAACDAgAgBegEAQAAAAHrBEAAAAAB7ARAAAAAAfgEAQAAAAGTBhAAAAABAUIAAIUCADABQgAAhQIAMAcBAADKEAAgEwAAhw8AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhkwYQAOwLACECAAAA_AEAIEIAAIgCACAF6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBAIQKACGTBhAA7AsAIQIAAAADACBCAACKAgAgAgAAAAMAIEIAAIoCACADAAAA_AEAIEkAAIMCACBKAACIAgAgAQAAAPwBACABAAAAAwAgBQwAAMUQACBPAADIEAAgUAAAxxAAIGEAAMYQACBiAADJEAAgCOUEAACYCQAw5gQAAJECABDnBAAAmAkAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQDeBwAhkwYQAMYIACEDAAAAAwAgAgAAkAIAME4AAJECACADAAAAAwAgAgAA_wEAMAMAAPwBACABAAAABwAgAQAAAAcAIAMAAAAFACACAAAGADADAAAHACADAAAABQAgAgAABgAwAwAABwAgAwAAAAUAIAIAAAYAMAMAAAcAIAgEAADRDAAgEQAAkg8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAZIFAQAAAAGTBQIAAAABvwYBAAAAAQFCAACZAgAgBugEAQAAAAHrBEAAAAAB7ARAAAAAAZIFAQAAAAGTBQIAAAABvwYBAAAAAQFCAACbAgAwAUIAAJsCADAIBAAAzwwAIBEAAJAPACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGSBQEAhAoAIZMFAgDECgAhvwYBAIQKACECAAAABwAgQgAAngIAIAboBAEAhAoAIesEQACFCgAh7ARAAIUKACGSBQEAhAoAIZMFAgDECgAhvwYBAIQKACECAAAABQAgQgAAoAIAIAIAAAAFACBCAACgAgAgAwAAAAcAIEkAAJkCACBKAACeAgAgAQAAAAcAIAEAAAAFACAFDAAAwBAAIE8AAMMQACBQAADCEAAgYQAAwRAAIGIAAMQQACAJ5QQAAJcJADDmBAAApwIAEOcEAACXCQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhkgUBAN4HACGTBQIAmggAIb8GAQDeBwAhAwAAAAUAIAIAAKYCADBOAACnAgAgAwAAAAUAIAIAAAYAMAMAAAcAIAEAAAAPACABAAAADwAgAwAAAAsAIAIAAA4AMAMAAA8AIAMAAAALACACAAAOADADAAAPACADAAAACwAgAgAADgAwAwAADwAgFgUAAKINACAGAACnDQAgBwAAow0AIAoAAKQNACALAAClDQAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAAvwYCuQUBAAAAAe0FAQAAAAHwBSAAAAAB8wUBAAAAAfQFAQAAAAGqBgIAAAABuwYBAAAAAbwGAQAAAAG9BgEAAAABAUIAAK8CACAR6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAAvwYCuQUBAAAAAe0FAQAAAAHwBSAAAAAB8wUBAAAAAfQFAQAAAAGqBgIAAAABuwYBAAAAAbwGAQAAAAG9BgEAAAABAUIAALECADABQgAAsQIAMAEAAAALACAWBQAAoA0AIAYAAM8LACAHAADQCwAgCgAA0QsAIAsAANILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBALIKACGGBQEAsgoAIYoFAADNC78GIrkFAQCyCgAh7QUBALIKACHwBSAAogoAIfMFAQCyCgAh9AUBALIKACGqBgIAxQoAIbsGAQCECgAhvAYBALIKACG9BgEAsgoAIQIAAAAPACBCAAC1AgAgEegEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhuwYBAIQKACG8BgEAsgoAIb0GAQCyCgAhAgAAAAsAIEIAALcCACACAAAACwAgQgAAtwIAIAEAAAALACADAAAADwAgSQAArwIAIEoAALUCACABAAAADwAgAQAAAAsAIA4MAAC7EAAgTwAAvhAAIFAAAL0QACBhAAC8EAAgYgAAvxAAIIUFAACtCwAghgUAAK0LACC5BQAArQsAIO0FAACtCwAg8wUAAK0LACD0BQAArQsAIKoGAACtCwAgvAYAAK0LACC9BgAArQsAIBTlBAAAkwkAMOYEAAC_AgAQ5wQAAJMJADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf8EIADsBwAhhQUBAPUHACGGBQEA9QcAIYoFAACUCb8GIrkFAQD1BwAh7QUBAPUHACHwBSAA7AcAIfMFAQD1BwAh9AUBAPUHACGqBgIA-QcAIbsGAQDeBwAhvAYBAJkIACG9BgEA9QcAIQMAAAALACACAAC-AgAwTgAAvwIAIAMAAAALACACAAAOADADAAAPACABAAAAEwAgAQAAABMAIAMAAAARACACAAASADADAAATACADAAAAEQAgAgAAEgAwAwAAEwAgAwAAABEAIAIAABIAMAMAABMAIAYIAACCDAAgCQAAlw0AIOgEAQAAAAHqBAEAAAAB_wQgAAAAAboFAQAAAAEBQgAAxwIAIAToBAEAAAAB6gQBAAAAAf8EIAAAAAG6BQEAAAABAUIAAMkCADABQgAAyQIAMAYIAACADAAgCQAAlQ0AIOgEAQCECgAh6gQBAIQKACH_BCAAogoAIboFAQCECgAhAgAAABMAIEIAAMwCACAE6AQBAIQKACHqBAEAhAoAIf8EIACiCgAhugUBAIQKACECAAAAEQAgQgAAzgIAIAIAAAARACBCAADOAgAgAwAAABMAIEkAAMcCACBKAADMAgAgAQAAABMAIAEAAAARACADDAAAuBAAIE8AALoQACBQAAC5EAAgB-UEAACSCQAw5gQAANUCABDnBAAAkgkAMOgEAQDeBwAh6gQBAN4HACH_BCAA7AcAIboFAQDeBwAhAwAAABEAIAIAANQCADBOAADVAgAgAwAAABEAIAIAABIAMAMAABMAIAEAAACVAQAgAQAAAJUBACADAAAAkwEAIAIAAJQBADADAACVAQAgAwAAAJMBACACAACUAQAwAwAAlQEAIAMAAACTAQAgAgAAlAEAMAMAAJUBACAPAQAAtxAAIAgAAAC5BgLoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABhAUBAAAAAYoFAAAAugYClQYBAAAAAZgGAQAAAAG3BgEAAAABugZAAAAAAQFCAADdAgAgDggAAAC5BgLoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABhAUBAAAAAYoFAAAAugYClQYBAAAAAZgGAQAAAAG3BgEAAAABugZAAAAAAQFCAADfAgAwAUIAAN8CADABAAAAUgAgDwEAALYQACAIAADsDrkGIugEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_AQBAIQKACH_BCAA3gsAIYAFAQCECgAhhAUBALIKACGKBQAA7Q66BiKVBgEAsgoAIZgGAQCECgAhtwYBAIQKACG6BkAAswsAIQIAAACVAQAgQgAA4wIAIA4IAADsDrkGIugEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_AQBAIQKACH_BCAA3gsAIYAFAQCECgAhhAUBALIKACGKBQAA7Q66BiKVBgEAsgoAIZgGAQCECgAhtwYBAIQKACG6BkAAswsAIQIAAACTAQAgQgAA5QIAIAIAAACTAQAgQgAA5QIAIAEAAABSACADAAAAlQEAIEkAAN0CACBKAADjAgAgAQAAAJUBACABAAAAkwEAIAgMAACzEAAgTwAAtRAAIFAAALQQACD4BAAArQsAIP8EAACtCwAghAUAAK0LACCVBgAArQsAILoGAACtCwAgEQgAAIwJuQYi5QQAAIsJADDmBAAA7QIAEOcEAACLCQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh-AQBAJkIACH8BAEA6wcAIf8EIAC0CAAhgAUBAOsHACGEBQEA9QcAIYoFAACNCboGIpUGAQD1BwAhmAYBAOsHACG3BgEA6wcAIboGQAD2BwAhAwAAAJMBACACAADsAgAwTgAA7QIAIAMAAACTAQAgAgAAlAEAMAMAAJUBACAWHwAAkAgAIOUEAACHCQAw5gQAAPMCABDnBAAAhwkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH9BAEAAAAB_wQgAPEHACGKBQAAigm3BiKbBQAAiAmvBiK5BQEAhwgAIb4FEADjCAAh-wVAAIgIACGvBhAAiQkAIbAGEACJCQAhsQYCAIsIACGyBgIAiwgAIbMGAgCLCAAhtAZAAIgIACG1BiAA8QcAIQEAAADwAgAgAQAAAPACACAWHwAAkAgAIOUEAACHCQAw5gQAAPMCABDnBAAAhwkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_QQBAIYIACH_BCAA8QcAIYoFAACKCbcGIpsFAACICa8GIrkFAQCHCAAhvgUQAOMIACH7BUAAiAgAIa8GEACJCQAhsAYQAIkJACGxBgIAiwgAIbIGAgCLCAAhswYCAIsIACG0BkAAiAgAIbUGIADxBwAhCR8AAKUPACC5BQAArQsAIPsFAACtCwAgrwYAAK0LACCwBgAArQsAILEGAACtCwAgsgYAAK0LACCzBgAArQsAILQGAACtCwAgAwAAAPMCACACAAD0AgAwAwAA8AIAIAMAAADzAgAgAgAA9AIAMAMAAPACACADAAAA8wIAIAIAAPQCADADAADwAgAgEx8AALIQACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_QQBAAAAAf8EIAAAAAGKBQAAALcGApsFAAAArwYCuQUBAAAAAb4FEAAAAAH7BUAAAAABrwYQAAAAAbAGEAAAAAGxBgIAAAABsgYCAAAAAbMGAgAAAAG0BkAAAAABtQYgAAAAAQFCAAD4AgAgEugEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH9BAEAAAAB_wQgAAAAAYoFAAAAtwYCmwUAAACvBgK5BQEAAAABvgUQAAAAAfsFQAAAAAGvBhAAAAABsAYQAAAAAbEGAgAAAAGyBgIAAAABswYCAAAAAbQGQAAAAAG1BiAAAAABAUIAAPoCADABQgAA-gIAMBMfAACoEAAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH9BAEAhAoAIf8EIACiCgAhigUAAKcQtwYimwUAAKYQrwYiuQUBALIKACG-BRAA7AsAIfsFQACzCwAhrwYQANoKACGwBhAA2goAIbEGAgDFCgAhsgYCAMUKACGzBgIAxQoAIbQGQACzCwAhtQYgAKIKACECAAAA8AIAIEIAAP0CACAS6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH9BAEAhAoAIf8EIACiCgAhigUAAKcQtwYimwUAAKYQrwYiuQUBALIKACG-BRAA7AsAIfsFQACzCwAhrwYQANoKACGwBhAA2goAIbEGAgDFCgAhsgYCAMUKACGzBgIAxQoAIbQGQACzCwAhtQYgAKIKACECAAAA8wIAIEIAAP8CACACAAAA8wIAIEIAAP8CACADAAAA8AIAIEkAAPgCACBKAAD9AgAgAQAAAPACACABAAAA8wIAIA0MAAChEAAgTwAApBAAIFAAAKMQACBhAACiEAAgYgAApRAAILkFAACtCwAg-wUAAK0LACCvBgAArQsAILAGAACtCwAgsQYAAK0LACCyBgAArQsAILMGAACtCwAgtAYAAK0LACAV5QQAAIAJADDmBAAAhgMAEOcEAACACQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACH9BAEA6wcAIf8EIADsBwAhigUAAIIJtwYimwUAAIEJrwYiuQUBAPUHACG-BRAAxggAIfsFQAD2BwAhrwYQAJsIACGwBhAAmwgAIbEGAgD5BwAhsgYCAPkHACGzBgIA-QcAIbQGQAD2BwAhtQYgAOwHACEDAAAA8wIAIAIAAIUDADBOAACGAwAgAwAAAPMCACACAAD0AgAwAwAA8AIAIAEAAABaACABAAAAWgAgAwAAAFcAIAIAAFkAMAMAAFoAIAMAAABXACACAABZADADAABaACADAAAAVwAgAgAAWQAwAwAAWgAgDQEAAIoOACAaAADhDgAgIAAAiQ4AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfgEAQAAAAH_BCAAAAABnwUBAAAAAfwFQAAAAAGCBhAAAAABrAYBAAAAAa0GAQAAAAEBQgAAjgMAIAroBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAZ8FAQAAAAH8BUAAAAABggYQAAAAAawGAQAAAAGtBgEAAAABAUIAAJADADABQgAAkAMAMAEAAABSACANAQAAiA4AIBoAAN8OACAgAACHDgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIZ8FAQCECgAh_AVAAIUKACGCBhAA7AsAIawGAQCECgAhrQYBAIQKACECAAAAWgAgQgAAlAMAIAroBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhnwUBAIQKACH8BUAAhQoAIYIGEADsCwAhrAYBAIQKACGtBgEAhAoAIQIAAABXACBCAACWAwAgAgAAAFcAIEIAAJYDACABAAAAUgAgAwAAAFoAIEkAAI4DACBKAACUAwAgAQAAAFoAIAEAAABXACAGDAAAnBAAIE8AAJ8QACBQAACeEAAgYQAAnRAAIGIAAKAQACD4BAAArQsAIA3lBAAA_wgAMOYEAACeAwAQ5wQAAP8IADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH4BAEAmQgAIf8EIADsBwAhnwUBAN4HACH8BUAA3wcAIYIGEADGCAAhrAYBAN4HACGtBgEA6wcAIQMAAABXACACAACdAwAwTgAAngMAIAMAAABXACACAABZADADAABaACALCAEAhggAIeUEAAD8CAAw5gQAAKQDABDnBAAA_AgAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAhigUAAP4IrAYiqAYBAIYIACGpBgEAhggAIaoGAgD9CAAhAQAAAKEDACABAAAAoQMAIAsIAQCGCAAh5QQAAPwIADDmBAAApAMAEOcEAAD8CAAw6AQBALsIACHrBEAA5wcAIewEQADnBwAhigUAAP4IrAYiqAYBAIYIACGpBgEAhggAIaoGAgD9CAAhAAMAAACkAwAgAgAApQMAMAMAAKEDACADAAAApAMAIAIAAKUDADADAAChAwAgAwAAAKQDACACAAClAwAwAwAAoQMAIAgIAQAAAAHoBAEAAAAB6wRAAAAAAewEQAAAAAGKBQAAAKwGAqgGAQAAAAGpBgEAAAABqgYCAAAAAQFCAACpAwAgCAgBAAAAAegEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAArAYCqAYBAAAAAakGAQAAAAGqBgIAAAABAUIAAKsDADABQgAAqwMAMAgIAQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAhigUAAJsQrAYiqAYBAIQKACGpBgEAhAoAIaoGAgDECgAhAgAAAKEDACBCAACuAwAgCAgBAIQKACHoBAEAhAoAIesEQACFCgAh7ARAAIUKACGKBQAAmxCsBiKoBgEAhAoAIakGAQCECgAhqgYCAMQKACECAAAApAMAIEIAALADACACAAAApAMAIEIAALADACADAAAAoQMAIEkAAKkDACBKAACuAwAgAQAAAKEDACABAAAApAMAIAUMAACWEAAgTwAAmRAAIFAAAJgQACBhAACXEAAgYgAAmhAAIAsIAQDrBwAh5QQAAPgIADDmBAAAtwMAEOcEAAD4CAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhigUAAPkIrAYiqAYBAOsHACGpBgEA6wcAIaoGAgCaCAAhAwAAAKQDACACAAC2AwAwTgAAtwMAIAMAAACkAwAgAgAApQMAMAMAAKEDACABAAAAQwAgAQAAAEMAIAMAAABBACACAABCADADAABDACADAAAAQQAgAgAAQgAwAwAAQwAgAwAAAEEAIAIAAEIAMAMAAEMAIA4RAACkCwAgGAAA5QwAIC0AAKULACAuAACmCwAgLwAApwsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGSBQEAAAABnQUBAAAAAaUGAgAAAAGmBgIAAAABpwYCAAAAAQFCAAC_AwAgCegEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGSBQEAAAABnQUBAAAAAaUGAgAAAAGmBgIAAAABpwYCAAAAAQFCAADBAwAwAUIAAMEDADAOEQAAgAsAIBgAAOMMACAtAACBCwAgLgAAggsAIC8AAIMLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZIFAQCECgAhnQUBAIQKACGlBgIAxAoAIaYGAgDECgAhpwYCAMQKACECAAAAQwAgQgAAxAMAIAnoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZIFAQCECgAhnQUBAIQKACGlBgIAxAoAIaYGAgDECgAhpwYCAMQKACECAAAAQQAgQgAAxgMAIAIAAABBACBCAADGAwAgAwAAAEMAIEkAAL8DACBKAADEAwAgAQAAAEMAIAEAAABBACAFDAAAkRAAIE8AAJQQACBQAACTEAAgYQAAkhAAIGIAAJUQACAM5QQAAPcIADDmBAAAzQMAEOcEAAD3CAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGSBQEA3gcAIZ0FAQDeBwAhpQYCAJoIACGmBgIAmggAIacGAgCaCAAhAwAAAEEAIAIAAMwDADBOAADNAwAgAwAAAEEAIAIAAEIAMAMAAEMAIAEAAACeAQAgAQAAAJ4BACADAAAAnAEAIAIAAJ0BADADAACeAQAgAwAAAJwBACACAACdAQAwAwAAngEAIAMAAACcAQAgAgAAnQEAMAMAAJ4BACARAQAAkBAAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfgEAQAAAAGbBQAAAJoGAuMFAQAAAAGYBgEAAAABmwYAAACbBgKdBgAAAJ0GAp4GAQAAAAGfBoAAAAABoAYgAAAAAaEGQAAAAAGiBkAAAAABowZAAAAAAaQGAQAAAAEBQgAA1QMAIBDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABmwUAAACaBgLjBQEAAAABmAYBAAAAAZsGAAAAmwYCnQYAAACdBgKeBgEAAAABnwaAAAAAAaAGIAAAAAGhBkAAAAABogZAAAAAAaMGQAAAAAGkBgEAAAABAUIAANcDADABQgAA1wMAMBEBAACPEAAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBAIQKACGbBQAAsg6aBiLjBQEAhAoAIZgGAQCECgAhmwYAALMOmwYinQYAALQOnQYingYBAIQKACGfBoAAAAABoAYgAKIKACGhBkAAswsAIaIGQACzCwAhowZAALMLACGkBgEAsgoAIQIAAACeAQAgQgAA2gMAIBDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAhAoAIZsFAACyDpoGIuMFAQCECgAhmAYBAIQKACGbBgAAsw6bBiKdBgAAtA6dBiKeBgEAhAoAIZ8GgAAAAAGgBiAAogoAIaEGQACzCwAhogZAALMLACGjBkAAswsAIaQGAQCyCgAhAgAAAJwBACBCAADcAwAgAgAAAJwBACBCAADcAwAgAwAAAJ4BACBJAADVAwAgSgAA2gMAIAEAAACeAQAgAQAAAJwBACAHDAAAjBAAIE8AAI4QACBQAACNEAAgoQYAAK0LACCiBgAArQsAIKMGAACtCwAgpAYAAK0LACAT5QQAAO0IADDmBAAA4wMAEOcEAADtCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh-AQBAN4HACGbBQAA7giaBiLjBQEA6wcAIZgGAQDrBwAhmwYAAO8ImwYinQYAAPAInQYingYBAOsHACGfBgAAsAgAIKAGIADsBwAhoQZAAPYHACGiBkAA9gcAIaMGQAD2BwAhpAYBAPUHACEDAAAAnAEAIAIAAOIDADBOAADjAwAgAwAAAJwBACACAACdAQAwAwAAngEAIAEAAAChAQAgAQAAAKEBACADAAAATAAgAgAAoAEAMAMAAKEBACADAAAATAAgAgAAoAEAMAMAAKEBACADAAAATAAgAgAAoAEAMAMAAKEBACAcAQAAixAAIBMAAKUOACAbAACgDgAgHQAAow4AIB4AAKEOACAhAACiDgAgIgAApA4AICcAAKYOACAoAACnDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGKBQAAAJAGAoIGEAAAAAGLBgEAAAABjAYBAAAAAY0GAQAAAAGOBgEAAAABkAYQAAAAAZEGEAAAAAGSBhAAAAABkwYQAAAAAZQGAQAAAAGVBgEAAAABlgZAAAAAAZcGQAAAAAEBQgAA6wMAIBPoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAYoFAAAAkAYCggYQAAAAAYsGAQAAAAGMBgEAAAABjQYBAAAAAY4GAQAAAAGQBhAAAAABkQYQAAAAAZIGEAAAAAGTBhAAAAABlAYBAAAAAZUGAQAAAAGWBkAAAAABlwZAAAAAAQFCAADtAwAwAUIAAO0DADABAAAAUgAgHAEAAIoQACATAADWDQAgGwAA0Q0AIB0AANQNACAeAADSDQAgIQAA0w0AICIAANUNACAnAADXDQAgKAAA2A0AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIQIAAAChAQAgQgAA8QMAIBPoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACECAAAATAAgQgAA8wMAIAIAAABMACBCAADzAwAgAQAAAFIAIAMAAAChAQAgSQAA6wMAIEoAAPEDACABAAAAoQEAIAEAAABMACAKDAAAhRAAIE8AAIgQACBQAACHEAAgYQAAhhAAIGIAAIkQACD4BAAArQsAIJQGAACtCwAglQYAAK0LACCWBgAArQsAIJcGAACtCwAgFuUEAADpCAAw5gQAAPsDABDnBAAA6QgAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQCZCAAh_wQgAOwHACGKBQAA6giQBiKCBhAAxggAIYsGAQDrBwAhjAYBAOsHACGNBgEA6wcAIY4GAQDrBwAhkAYQAMYIACGRBhAAxggAIZIGEADGCAAhkwYQAMYIACGUBgEA9QcAIZUGAQD1BwAhlgZAAPYHACGXBkAA9gcAIQMAAABMACACAAD6AwAwTgAA-wMAIAMAAABMACACAACgAQAwAwAAoQEAIBIaAADECAAg5QQAAOgIADDmBAAAXwAQ5wQAAOgIADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGEBQEAhggAIZ8FAQAAAAGEBgEAhggAIYUGAQCGCAAhhgYBAIYIACGHBgEAhggAIYgGAQCGCAAhiQYBAIYIACGKBgEAhwgAIQEAAAD-AwAgAQAAAP4DACACGgAAzg8AIIoGAACtCwAgAwAAAF8AIAIAAIEEADADAAD-AwAgAwAAAF8AIAIAAIEEADADAAD-AwAgAwAAAF8AIAIAAIEEADADAAD-AwAgDxoAAIQQACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYQFAQAAAAGfBQEAAAABhAYBAAAAAYUGAQAAAAGGBgEAAAABhwYBAAAAAYgGAQAAAAGJBgEAAAABigYBAAAAAQFCAACFBAAgDugEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhAUBAAAAAZ8FAQAAAAGEBgEAAAABhQYBAAAAAYYGAQAAAAGHBgEAAAABiAYBAAAAAYkGAQAAAAGKBgEAAAABAUIAAIcEADABQgAAhwQAMA8aAACDEAAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYQFAQCECgAhnwUBAIQKACGEBgEAhAoAIYUGAQCECgAhhgYBAIQKACGHBgEAhAoAIYgGAQCECgAhiQYBAIQKACGKBgEAsgoAIQIAAAD-AwAgQgAAigQAIA7oBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhAUBAIQKACGfBQEAhAoAIYQGAQCECgAhhQYBAIQKACGGBgEAhAoAIYcGAQCECgAhiAYBAIQKACGJBgEAhAoAIYoGAQCyCgAhAgAAAF8AIEIAAIwEACACAAAAXwAgQgAAjAQAIAMAAAD-AwAgSQAAhQQAIEoAAIoEACABAAAA_gMAIAEAAABfACAEDAAAgBAAIE8AAIIQACBQAACBEAAgigYAAK0LACAR5QQAAOcIADDmBAAAkwQAEOcEAADnCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACH_BCAA7AcAIYQFAQDrBwAhnwUBAN4HACGEBgEA6wcAIYUGAQDrBwAhhgYBAOsHACGHBgEA6wcAIYgGAQDrBwAhiQYBAOsHACGKBgEA9QcAIQMAAABfACACAACSBAAwTgAAkwQAIAMAAABfACACAACBBAAwAwAA_gMAIAEAAABjACABAAAAYwAgAwAAAGEAIAIAAGIAMAMAAGMAIAMAAABhACACAABiADADAABjACADAAAAYQAgAgAAYgAwAwAAYwAgFBEAAPUNACAaAADCDAAgJwAAwwwAIDwBAAAAAegEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGSBQEAAAABkwUCAAAAAZ8FAQAAAAG5BQEAAAAB1wUBAAAAAf0FAQAAAAH-BQEAAAAB_wUBAAAAAYAGAQAAAAGBBhAAAAABggYQAAAAAYMGEAAAAAEBQgAAmwQAIBE8AQAAAAHoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABkgUBAAAAAZMFAgAAAAGfBQEAAAABuQUBAAAAAdcFAQAAAAH9BQEAAAAB_gUBAAAAAf8FAQAAAAGABgEAAAABgQYQAAAAAYIGEAAAAAGDBhAAAAABAUIAAJ0EADABQgAAnQQAMBQRAADzDQAgGgAAtgwAICcAALcMACA8AQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZMFAgDECgAhnwUBAIQKACG5BQEAsgoAIdcFAQCECgAh_QUBAIQKACH-BQEAhAoAIf8FAQCECgAhgAYBAIQKACGBBhAA7AsAIYIGEADsCwAhgwYQAOwLACECAAAAYwAgQgAAoAQAIBE8AQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZMFAgDECgAhnwUBAIQKACG5BQEAsgoAIdcFAQCECgAh_QUBAIQKACH-BQEAhAoAIf8FAQCECgAhgAYBAIQKACGBBhAA7AsAIYIGEADsCwAhgwYQAOwLACECAAAAYQAgQgAAogQAIAIAAABhACBCAACiBAAgAwAAAGMAIEkAAJsEACBKAACgBAAgAQAAAGMAIAEAAABhACAGDAAA-w8AIE8AAP4PACBQAAD9DwAgYQAA_A8AIGIAAP8PACC5BQAArQsAIBQ8AQDrBwAh5QQAAOYIADDmBAAAqQQAEOcEAADmCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGSBQEA3gcAIZMFAgCaCAAhnwUBAN4HACG5BQEA9QcAIdcFAQDrBwAh_QUBAOsHACH-BQEA6wcAIf8FAQDrBwAhgAYBAOsHACGBBhAAxggAIYIGEADGCAAhgwYQAMYIACEDAAAAYQAgAgAAqAQAME4AAKkEACADAAAAYQAgAgAAYgAwAwAAYwAgAQAAAKgBACABAAAAqAEAIAMAAACmAQAgAgAApwEAMAMAAKgBACADAAAApgEAIAIAAKcBADADAACoAQAgAwAAAKYBACACAACnAQAwAwAAqAEAIAcBAAD6DwAg6AQBAAAAAesEQAAAAAH4BAEAAAAB-gUBAAAAAfsFQAAAAAH8BUAAAAABAUIAALEEACAG6AQBAAAAAesEQAAAAAH4BAEAAAAB-gUBAAAAAfsFQAAAAAH8BUAAAAABAUIAALMEADABQgAAswQAMAcBAAD5DwAg6AQBAIQKACHrBEAAhQoAIfgEAQCECgAh-gUBAIQKACH7BUAAhQoAIfwFQACzCwAhAgAAAKgBACBCAAC2BAAgBugEAQCECgAh6wRAAIUKACH4BAEAhAoAIfoFAQCECgAh-wVAAIUKACH8BUAAswsAIQIAAACmAQAgQgAAuAQAIAIAAACmAQAgQgAAuAQAIAMAAACoAQAgSQAAsQQAIEoAALYEACABAAAAqAEAIAEAAACmAQAgBAwAAPYPACBPAAD4DwAgUAAA9w8AIPwFAACtCwAgCeUEAADlCAAw5gQAAL8EABDnBAAA5QgAMOgEAQDeBwAh6wRAAN8HACH4BAEA3gcAIfoFAQDrBwAh-wVAAN8HACH8BUAA9gcAIQMAAACmAQAgAgAAvgQAME4AAL8EACADAAAApgEAIAIAAKcBADADAACoAQAgDxoAAMQIACAdAADkCAAg5QQAAOAIADDmBAAATgAQ5wQAAOAIADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIYoFAADiCPkFIp8FAQAAAAG5BQEAhwgAIc4FEADjCAAhzwUBAIYIACH3BQAA4Qj3BSL5BQAAvAgAIAEAAADCBAAgAQAAAMIEACADGgAAzg8AIB0AAPUPACC5BQAArQsAIAMAAABOACACAADFBAAwAwAAwgQAIAMAAABOACACAADFBAAwAwAAwgQAIAMAAABOACACAADFBAAwAwAAwgQAIAwaAAD0DwAgHQAAng4AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAA-QUCnwUBAAAAAbkFAQAAAAHOBRAAAAABzwUBAAAAAfcFAAAA9wUC-QWAAAAAAQFCAADJBAAgCugEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAA-QUCnwUBAAAAAbkFAQAAAAHOBRAAAAABzwUBAAAAAfcFAAAA9wUC-QWAAAAAAQFCAADLBAAwAUIAAMsEADAMGgAA8w8AIB0AAJgOACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGKBQAAlw75BSKfBQEAhAoAIbkFAQCyCgAhzgUQAOwLACHPBQEAhAoAIfcFAACWDvcFIvkFgAAAAAECAAAAwgQAIEIAAM4EACAK6AQBAIQKACHrBEAAhQoAIewEQACFCgAhigUAAJcO-QUinwUBAIQKACG5BQEAsgoAIc4FEADsCwAhzwUBAIQKACH3BQAAlg73BSL5BYAAAAABAgAAAE4AIEIAANAEACACAAAATgAgQgAA0AQAIAMAAADCBAAgSQAAyQQAIEoAAM4EACABAAAAwgQAIAEAAABOACAGDAAA7g8AIE8AAPEPACBQAADwDwAgYQAA7w8AIGIAAPIPACC5BQAArQsAIA3lBAAA2QgAMOYEAADXBAAQ5wQAANkIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACGKBQAA2wj5BSKfBQEA3gcAIbkFAQD1BwAhzgUQAMYIACHPBQEA6wcAIfcFAADaCPcFIvkFAACwCAAgAwAAAE4AIAIAANYEADBOAADXBAAgAwAAAE4AIAIAAMUEADADAADCBAAgAQAAACEAIAEAAAAhACADAAAAHwAgAgAAIAAwAwAAIQAgAwAAAB8AIAIAACAAMAMAACEAIAMAAAAfACACAAAgADADAAAhACAcCwAA7Q8AIA8AAPgMACAQAAD5DAAgEQAA-gwAIBIAAPsMACAVAAD8DAAgFgAA_QwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAPAFAq8FAQAAAAG5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAEBQgAA3wQAIBXoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADwBQKvBQEAAAABuQUBAAAAAdwFEAAAAAHdBRAAAAAB7AUBAAAAAe0FAQAAAAHuBQEAAAAB8AUgAAAAAfEFIAAAAAHyBSAAAAAB8wUBAAAAAfQFAQAAAAH1BUAAAAABAUIAAOEEADABQgAA4QQAMAEAAAAJACABAAAAJQAgHAsAAOwPACAPAADvCwAgEAAA8AsAIBEAAPELACASAADyCwAgFQAA8wsAIBYAAPQLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhAgAAACEAIEIAAOYEACAV6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIewFAQCyCgAh7QUBAIQKACHuBQEAhAoAIfAFIACiCgAh8QUgAKIKACHyBSAAogoAIfMFAQCyCgAh9AUBALIKACH1BUAAswsAIQIAAAAfACBCAADoBAAgAgAAAB8AIEIAAOgEACABAAAACQAgAQAAACUAIAMAAAAhACBJAADfBAAgSgAA5gQAIAEAAAAhACABAAAAHwAgCwwAAOcPACBPAADqDwAgUAAA6Q8AIGEAAOgPACBiAADrDwAgrwUAAK0LACDdBQAArQsAIOwFAACtCwAg8wUAAK0LACD0BQAArQsAIPUFAACtCwAgGOUEAADVCAAw5gQAAPEEABDnBAAA1QgAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfwEAQDrBwAh_wQgAOwHACGFBQEA6wcAIYYFAQDrBwAhigUAANYI8AUirwUBAJkIACG5BQEA6wcAIdwFEADGCAAh3QUQAJsIACHsBQEAmQgAIe0FAQDrBwAh7gUBAOsHACHwBSAA7AcAIfEFIADsBwAh8gUgAOwHACHzBQEA9QcAIfQFAQD1BwAh9QVAAPYHACEDAAAAHwAgAgAA8AQAME4AAPEEACADAAAAHwAgAgAAIAAwAwAAIQAgAQAAACsAIAEAAAArACADAAAAKQAgAgAAKgAwAwAAKwAgAwAAACkAIAIAACoAMAMAACsAIAMAAAApACACAAAqADADAAArACAMCQAA5g8AIOgEAQAAAAHqBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABhgUBAAAAAbEFAgAAAAHoBQEAAAAB6QUBAAAAAeoFAQAAAAHrBSAAAAABAUIAAPkEACAL6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGGBQEAAAABsQUCAAAAAegFAQAAAAHpBQEAAAAB6gUBAAAAAesFIAAAAAEBQgAA-wQAMAFCAAD7BAAwDAkAAOUPACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhhgUBAIQKACGxBQIAxAoAIegFAQCECgAh6QUBALIKACHqBQEAsgoAIesFIACiCgAhAgAAACsAIEIAAP4EACAL6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYYFAQCECgAhsQUCAMQKACHoBQEAhAoAIekFAQCyCgAh6gUBALIKACHrBSAAogoAIQIAAAApACBCAACABQAgAgAAACkAIEIAAIAFACADAAAAKwAgSQAA-QQAIEoAAP4EACABAAAAKwAgAQAAACkAIAcMAADgDwAgTwAA4w8AIFAAAOIPACBhAADhDwAgYgAA5A8AIOkFAACtCwAg6gUAAK0LACAO5QQAANQIADDmBAAAhwUAEOcEAADUCAAw6AQBAN4HACHqBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIYYFAQDrBwAhsQUCAJoIACHoBQEA6wcAIekFAQD1BwAh6gUBAPUHACHrBSAA7AcAIQMAAAApACACAACGBQAwTgAAhwUAIAMAAAApACACAAAqADADAAArACABAAAAMwAgAQAAADMAIAMAAAAxACACAAAyADADAAAzACADAAAAMQAgAgAAMgAwAwAAMwAgAwAAADEAIAIAADIAMAMAADMAIA0BAACaDAAgCQAAwQ4AIOgEAQAAAAHqBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABigUAAADnBQLiBQIAAAAB4wUBAAAAAeQFAQAAAAHlBSAAAAAB5wUCAAAAAQFCAACPBQAgC-gEAQAAAAHqBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABigUAAADnBQLiBQIAAAAB4wUBAAAAAeQFAQAAAAHlBSAAAAAB5wUCAAAAAQFCAACRBQAwAUIAAJEFADANAQAAmAwAIAkAAL8OACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhigUAAJYM5wUi4gUCAMQKACHjBQEAsgoAIeQFAQCECgAh5QUgAKIKACHnBQIAxQoAIQIAAAAzACBCAACUBQAgC-gEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBAIQKACGKBQAAlgznBSLiBQIAxAoAIeMFAQCyCgAh5AUBAIQKACHlBSAAogoAIecFAgDFCgAhAgAAADEAIEIAAJYFACACAAAAMQAgQgAAlgUAIAMAAAAzACBJAACPBQAgSgAAlAUAIAEAAAAzACABAAAAMQAgBwwAANsPACBPAADeDwAgUAAA3Q8AIGEAANwPACBiAADfDwAg4wUAAK0LACDnBQAArQsAIA7lBAAA0AgAMOYEAACdBQAQ5wQAANAIADDoBAEA3gcAIeoEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQDeBwAhigUAANEI5wUi4gUCAJoIACHjBQEA9QcAIeQFAQDrBwAh5QUgAOwHACHnBQIA-QcAIQMAAAAxACACAACcBQAwTgAAnQUAIAMAAAAxACACAAAyADADAAAzACABAAAALwAgAQAAAC8AIAMAAAAtACACAAAuADADAAAvACADAAAALQAgAgAALgAwAwAALwAgAwAAAC0AIAIAAC4AMAMAAC8AIBgJAADaDwAgFwAA5wwAIDAAAOgMACAxAADpDAAgMgAA6gwAIOgEAQAAAAHqBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAOIFArAFAQAAAAHXBQEAAAAB2AUBAAAAAdkFAQAAAAHaBQEAAAAB2wUQAAAAAdwFEAAAAAHdBRAAAAAB3gUCAAAAAd8FAgAAAAHgBQIAAAABAUIAAKUFACAT6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA4gUCsAUBAAAAAdcFAQAAAAHYBQEAAAAB2QUBAAAAAdoFAQAAAAHbBRAAAAAB3AUQAAAAAd0FEAAAAAHeBQIAAAAB3wUCAAAAAeAFAgAAAAEBQgAApwUAMAFCAACnBQAwGAkAANkPACAXAACnDAAgMAAAqAwAIDEAAKkMACAyAACqDAAg6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAApQziBSKwBQEAsgoAIdcFAQCECgAh2AUBALIKACHZBQEAsgoAIdoFAQCyCgAh2wUQANoKACHcBRAA7AsAId0FEADaCgAh3gUCAMQKACHfBQIAxAoAIeAFAgDECgAhAgAAAC8AIEIAAKoFACAT6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAApQziBSKwBQEAsgoAIdcFAQCECgAh2AUBALIKACHZBQEAsgoAIdoFAQCyCgAh2wUQANoKACHcBRAA7AsAId0FEADaCgAh3gUCAMQKACHfBQIAxAoAIeAFAgDECgAhAgAAAC0AIEIAAKwFACACAAAALQAgQgAArAUAIAMAAAAvACBJAAClBQAgSgAAqgUAIAEAAAAvACABAAAALQAgCwwAANQPACBPAADXDwAgUAAA1g8AIGEAANUPACBiAADYDwAgsAUAAK0LACDYBQAArQsAINkFAACtCwAg2gUAAK0LACDbBQAArQsAIN0FAACtCwAgFuUEAADMCAAw5gQAALMFABDnBAAAzAgAMOgEAQDeBwAh6gQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGFBQEA6wcAIYYFAQDrBwAhigUAAM0I4gUisAUBAPUHACHXBQEA6wcAIdgFAQD1BwAh2QUBAPUHACHaBQEA9QcAIdsFEACbCAAh3AUQAMYIACHdBRAAmwgAId4FAgCaCAAh3wUCAJoIACHgBQIAmggAIQMAAAAtACACAACyBQAwTgAAswUAIAMAAAAtACACAAAuADADAAAvACABAAAApAEAIAEAAACkAQAgAwAAAFAAIAIAAKMBADADAACkAQAgAwAAAFAAIAIAAKMBADADAACkAQAgAwAAAFAAIAIAAKMBADADAACkAQAgFBoAAMMNACAbAADEDQAgHAAAgQ4AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAANEFAp8FAQAAAAG5BQEAAAABzAUBAAAAAc0FAQAAAAHOBRAAAAABzwUBAAAAAdEFAQAAAAHSBQEAAAAB0wUBAAAAAdQFAQAAAAHVBUAAAAAB1gVAAAAAAQFCAAC7BQAgEegEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAANEFAp8FAQAAAAG5BQEAAAABzAUBAAAAAc0FAQAAAAHOBRAAAAABzwUBAAAAAdEFAQAAAAHSBQEAAAAB0wUBAAAAAdQFAQAAAAHVBUAAAAAB1gVAAAAAAQFCAAC9BQAwAUIAAL0FADABAAAAUgAgFBoAAMANACAbAADBDQAgHAAAgA4AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAAL4N0QUinwUBAIQKACG5BQEAsgoAIcwFAQCECgAhzQUBAIQKACHOBRAA7AsAIc8FAQCECgAh0QUBALIKACHSBQEAsgoAIdMFAQCyCgAh1AUBALIKACHVBUAAswsAIdYFQACzCwAhAgAAAKQBACBCAADBBQAgEegEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAAL4N0QUinwUBAIQKACG5BQEAsgoAIcwFAQCECgAhzQUBAIQKACHOBRAA7AsAIc8FAQCECgAh0QUBALIKACHSBQEAsgoAIdMFAQCyCgAh1AUBALIKACHVBUAAswsAIdYFQACzCwAhAgAAAFAAIEIAAMMFACACAAAAUAAgQgAAwwUAIAEAAABSACADAAAApAEAIEkAALsFACBKAADBBQAgAQAAAKQBACABAAAAUAAgDAwAAM8PACBPAADSDwAgUAAA0Q8AIGEAANAPACBiAADTDwAguQUAAK0LACDRBQAArQsAINIFAACtCwAg0wUAAK0LACDUBQAArQsAINUFAACtCwAg1gUAAK0LACAU5QQAAMUIADDmBAAAywUAEOcEAADFCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGKBQAAxwjRBSKfBQEA3gcAIbkFAQD1BwAhzAUBAN4HACHNBQEA6wcAIc4FEADGCAAhzwUBAOsHACHRBQEA9QcAIdIFAQD1BwAh0wUBAPUHACHUBQEAmQgAIdUFQAD2BwAh1gVAAPYHACEDAAAAUAAgAgAAygUAME4AAMsFACADAAAAUAAgAgAAowEAMAMAAKQBACATGgAAxAgAIOUEAADCCAAw5gQAAFQAEOcEAADCCAAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYoFAADDCMcFIp8FAQAAAAHCBQEAhwgAIcMFAQCHCAAhxAUBAAAAAcUFAQAAAAHHBUAAiAgAIcgFQACICAAhyQVAAIgIACHKBQEAhwgAIcsFAQCHCAAhAQAAAM4FACABAAAAzgUAIAoaAADODwAgwgUAAK0LACDDBQAArQsAIMQFAACtCwAgxQUAAK0LACDHBQAArQsAIMgFAACtCwAgyQUAAK0LACDKBQAArQsAIMsFAACtCwAgAwAAAFQAIAIAANEFADADAADOBQAgAwAAAFQAIAIAANEFADADAADOBQAgAwAAAFQAIAIAANEFADADAADOBQAgEBoAAM0PACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAADHBQKfBQEAAAABwgUBAAAAAcMFAQAAAAHEBQEAAAABxQUBAAAAAccFQAAAAAHIBUAAAAAByQVAAAAAAcoFAQAAAAHLBQEAAAABAUIAANUFACAP6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAxwUCnwUBAAAAAcIFAQAAAAHDBQEAAAABxAUBAAAAAcUFAQAAAAHHBUAAAAAByAVAAAAAAckFQAAAAAHKBQEAAAABywUBAAAAAQFCAADXBQAwAUIAANcFADAQGgAAzA8AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAAJAOxwUinwUBAIQKACHCBQEAsgoAIcMFAQCyCgAhxAUBALIKACHFBQEAsgoAIccFQACzCwAhyAVAALMLACHJBUAAswsAIcoFAQCyCgAhywUBALIKACECAAAAzgUAIEIAANoFACAP6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAkA7HBSKfBQEAhAoAIcIFAQCyCgAhwwUBALIKACHEBQEAsgoAIcUFAQCyCgAhxwVAALMLACHIBUAAswsAIckFQACzCwAhygUBALIKACHLBQEAsgoAIQIAAABUACBCAADcBQAgAgAAAFQAIEIAANwFACADAAAAzgUAIEkAANUFACBKAADaBQAgAQAAAM4FACABAAAAVAAgDAwAAMkPACBPAADLDwAgUAAAyg8AIMIFAACtCwAgwwUAAK0LACDEBQAArQsAIMUFAACtCwAgxwUAAK0LACDIBQAArQsAIMkFAACtCwAgygUAAK0LACDLBQAArQsAIBLlBAAAvggAMOYEAADjBQAQ5wQAAL4IADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIYoFAAC_CMcFIp8FAQDeBwAhwgUBAPUHACHDBQEA9QcAIcQFAQD1BwAhxQUBAPUHACHHBUAA9gcAIcgFQAD2BwAhyQVAAPYHACHKBQEA9QcAIcsFAQD1BwAhAwAAAFQAIAIAAOIFADBOAADjBQAgAwAAAFQAIAIAANEFADADAADOBQAgDOUEAAC6CAAw5gQAAOkFABDnBAAAuggAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAhuQUBAIcIACG9BQEAhggAIb4FAAC8CAAgvwUBAIYIACHABQEAhwgAIcEFIADxBwAhAQAAAOYFACABAAAA5gUAIAzlBAAAuggAMOYEAADpBQAQ5wQAALoIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACG5BQEAhwgAIb0FAQCGCAAhvgUAALwIACC_BQEAhggAIcAFAQCHCAAhwQUgAPEHACECuQUAAK0LACDABQAArQsAIAMAAADpBQAgAgAA6gUAMAMAAOYFACADAAAA6QUAIAIAAOoFADADAADmBQAgAwAAAOkFACACAADqBQAwAwAA5gUAIAnoBAEAAAAB6wRAAAAAAewEQAAAAAG5BQEAAAABvQUBAAAAAb4FgAAAAAG_BQEAAAABwAUBAAAAAcEFIAAAAAEBQgAA7gUAIAnoBAEAAAAB6wRAAAAAAewEQAAAAAG5BQEAAAABvQUBAAAAAb4FgAAAAAG_BQEAAAABwAUBAAAAAcEFIAAAAAEBQgAA8AUAMAFCAADwBQAwCegEAQCECgAh6wRAAIUKACHsBEAAhQoAIbkFAQCyCgAhvQUBAIQKACG-BYAAAAABvwUBAIQKACHABQEAsgoAIcEFIACiCgAhAgAAAOYFACBCAADzBQAgCegEAQCECgAh6wRAAIUKACHsBEAAhQoAIbkFAQCyCgAhvQUBAIQKACG-BYAAAAABvwUBAIQKACHABQEAsgoAIcEFIACiCgAhAgAAAOkFACBCAAD1BQAgAgAAAOkFACBCAAD1BQAgAwAAAOYFACBJAADuBQAgSgAA8wUAIAEAAADmBQAgAQAAAOkFACAFDAAAxg8AIE8AAMgPACBQAADHDwAguQUAAK0LACDABQAArQsAIAzlBAAAuQgAMOYEAAD8BQAQ5wQAALkIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACG5BQEA9QcAIb0FAQDrBwAhvgUAALAIACC_BQEA6wcAIcAFAQD1BwAhwQUgAOwHACEDAAAA6QUAIAIAAPsFADBOAAD8BQAgAwAAAOkFACACAADqBQAwAwAA5gUAIAEAAAAWACABAAAAFgAgAwAAAAkAIAIAABUAMAMAABYAIAMAAAAJACACAAAVADADAAAWACADAAAACQAgAgAAFQAwAwAAFgAgDAgAAMUPACANAACLDQAgDgAAjA0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABsgUgAAAAAbkFAQAAAAG6BQEAAAABvAUAAAC8BQIBQgAAhAYAIAnoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAbIFIAAAAAG5BQEAAAABugUBAAAAAbwFAAAAvAUCAUIAAIYGADABQgAAhgYAMAEAAAALACAMCAAAxA8AIA0AAOALACAOAADhCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAA3gsAIbIFIACiCgAhuQUBALIKACG6BQEAsgoAIbwFAADdC7wFIgIAAAAWACBCAACKBgAgCegEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAN4LACGyBSAAogoAIbkFAQCyCgAhugUBALIKACG8BQAA3Qu8BSICAAAACQAgQgAAjAYAIAIAAAAJACBCAACMBgAgAQAAAAsAIAMAAAAWACBJAACEBgAgSgAAigYAIAEAAAAWACABAAAACQAgBgwAAMEPACBPAADDDwAgUAAAwg8AIP8EAACtCwAguQUAAK0LACC6BQAArQsAIAzlBAAAsggAMOYEAACUBgAQ5wQAALIIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf8EIAC0CAAhsgUgAOwHACG5BQEA9QcAIboFAQCZCAAhvAUAALMIvAUiAwAAAAkAIAIAAJMGADBOAACUBgAgAwAAAAkAIAIAABUAMAMAABYAIAEAAAAdACABAAAAHQAgAwAAABsAIAIAABwAMAMAAB0AIAMAAAAbACACAAAcADADAAAdACADAAAAGwAgAgAAHAAwAwAAHQAgBwsAAMAPACANgAAAAAHoBAEAAAABrwUBAAAAAbAFAQAAAAGxBQIAAAABsgUgAAAAAQFCAACcBgAgBg2AAAAAAegEAQAAAAGvBQEAAAABsAUBAAAAAbEFAgAAAAGyBSAAAAABAUIAAJ4GADABQgAAngYAMAcLAAC_DwAgDYAAAAAB6AQBAIQKACGvBQEAhAoAIbAFAQCECgAhsQUCAMQKACGyBSAAogoAIQIAAAAdACBCAAChBgAgBg2AAAAAAegEAQCECgAhrwUBAIQKACGwBQEAhAoAIbEFAgDECgAhsgUgAKIKACECAAAAGwAgQgAAowYAIAIAAAAbACBCAACjBgAgAwAAAB0AIEkAAJwGACBKAAChBgAgAQAAAB0AIAEAAAAbACAFDAAAug8AIE8AAL0PACBQAAC8DwAgYQAAuw8AIGIAAL4PACAJDQAAsAgAIOUEAACvCAAw5gQAAKoGABDnBAAArwgAMOgEAQDeBwAhrwUBAN4HACGwBQEA6wcAIbEFAgCaCAAhsgUgAOwHACEDAAAAGwAgAgAAqQYAME4AAKoGACADAAAAGwAgAgAAHAAwAwAAHQAgAQAAAGcAIAEAAABnACADAAAAZQAgAgAAZgAwAwAAZwAgAwAAAGUAIAIAAGYAMAMAAGcAIAMAAABlACACAABmADADAABnACAZGgAAzQoAICMAAMwKACAkAADOCgAgJQAAzwoAICYAAKILACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABjwUBAAAAAZAFAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAEBQgAAsgYAIBToBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABjwUBAAAAAZAFAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAEBQgAAtAYAMAFCAAC0BgAwAQAAAEwAIAEAAABhACABAAAAUgAgAQAAAEYAIBkaAADICgAgIwAAxwoAICQAAMkKACAlAADKCgAgJgAAoAsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhjwUBALIKACGQBQEAhAoAIZMFAgDECgAhmwUAAMMKqQUinwUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGmBQEAsgoAIacFAQCyCgAhqQUCAMQKACGqBQIAxAoAIasFAgDFCgAhrAUCAMUKACGtBQEAsgoAIa4FAQCyCgAhAgAAAGcAIEIAALsGACAU6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGPBQEAsgoAIZAFAQCECgAhkwUCAMQKACGbBQAAwwqpBSKfBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaYFAQCyCgAhpwUBALIKACGpBQIAxAoAIaoFAgDECgAhqwUCAMUKACGsBQIAxQoAIa0FAQCyCgAhrgUBALIKACECAAAAZQAgQgAAvQYAIAIAAABlACBCAAC9BgAgAQAAAEwAIAEAAABhACABAAAAUgAgAQAAAEYAIAMAAABnACBJAACyBgAgSgAAuwYAIAEAAABnACABAAAAZQAgEAwAALUPACBPAAC4DwAgUAAAtw8AIGEAALYPACBiAAC5DwAgjwUAAK0LACCfBQAArQsAIKIFAACtCwAgowUAAK0LACCkBQAArQsAIKYFAACtCwAgpwUAAK0LACCrBQAArQsAIKwFAACtCwAgrQUAAK0LACCuBQAArQsAIBflBAAAqwgAMOYEAADIBgAQ5wQAAKsIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIY8FAQCZCAAhkAUBAN4HACGTBQIAmggAIZsFAACsCKkFIp8FAQCZCAAhogUBAPUHACGjBQEA9QcAIaQFAQD1BwAhpgUBAJkIACGnBQEAmQgAIakFAgCaCAAhqgUCAJoIACGrBQIA-QcAIawFAgD5BwAhrQUBAPUHACGuBQEA9QcAIQMAAABlACACAADHBgAwTgAAyAYAIAMAAABlACACAABmADADAABnACABAAAASAAgAQAAAEgAIAMAAABGACACAABHADADAABIACADAAAARgAgAgAARwAwAwAASAAgAwAAAEYAIAIAAEcAMAMAAEgAIBUFAADnCgAgEwAA6AoAIBgAAOUKACAZAAD0CgAgGgAA5goAICoAAOkKACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAACdBQKbBQAAAJsFAp0FAQAAAAGeBQEAAAABnwUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpQUBAAAAAQFCAADQBgAgD-gEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ4FAQAAAAGfBQEAAAABoAUBAAAAAaEFAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGlBQEAAAABAUIAANIGADABQgAA0gYAMAEAAABKACABAAAATAAgAQAAAFIAIBUFAAC2CgAgEwAAtwoAIBgAALQKACAZAADyCgAgGgAAtQoAICoAALgKACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACxCp0FIpsFAACwCpsFIp0FAQCECgAhngUBALIKACGfBQEAsgoAIaAFAQCyCgAhoQUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGlBQEAsgoAIQIAAABIACBCAADYBgAgD-gEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAALEKnQUimwUAALAKmwUinQUBAIQKACGeBQEAsgoAIZ8FAQCyCgAhoAUBALIKACGhBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaUFAQCyCgAhAgAAAEYAIEIAANoGACACAAAARgAgQgAA2gYAIAEAAABKACABAAAATAAgAQAAAFIAIAMAAABIACBJAADQBgAgSgAA2AYAIAEAAABIACABAAAARgAgCwwAALIPACBPAAC0DwAgUAAAsw8AIJ4FAACtCwAgnwUAAK0LACCgBQAArQsAIKEFAACtCwAgogUAAK0LACCjBQAArQsAIKQFAACtCwAgpQUAAK0LACAS5QQAAKQIADDmBAAA5AYAEOcEAACkCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGKBQAApgidBSKbBQAApQibBSKdBQEA3gcAIZ4FAQCZCAAhnwUBAJkIACGgBQEA9QcAIaEFAQD1BwAhogUBAPUHACGjBQEA9QcAIaQFAQD1BwAhpQUBAJkIACEDAAAARgAgAgAA4wYAME4AAOQGACADAAAARgAgAgAARwAwAwAASAAgAQAAAHYAIAEAAAB2ACADAAAAdAAgAgAAdQAwAwAAdgAgAwAAAHQAIAIAAHUAMAMAAHYAIAMAAAB0ACACAAB1ADADAAB2ACAQEQAA4woAICMAAOEKACAmAACOCwAgKQAA4goAIOgEAQAAAAHrBEAAAAABjwUBAAAAAZAFAQAAAAGRBQEAAAABkgUBAAAAAZMFAgAAAAGUBRAAAAABlgUAAACWBQOXBQIAAAABmAUCAAAAAZkFAgAAAAEBQgAA7AYAIAzoBAEAAAAB6wRAAAAAAY8FAQAAAAGQBQEAAAABkQUBAAAAAZIFAQAAAAGTBQIAAAABlAUQAAAAAZYFAAAAlgUDlwUCAAAAAZgFAgAAAAGZBQIAAAABAUIAAO4GADABQgAA7gYAMAEAAABBACAQEQAA3woAICMAAN0KACAmAACMCwAgKQAA3goAIOgEAQCECgAh6wRAAIUKACGPBQEAhAoAIZAFAQCECgAhkQUBALIKACGSBQEAhAoAIZMFAgDECgAhlAUQANoKACGWBQAA2wqWBSOXBQIAxQoAIZgFAgDFCgAhmQUCAMUKACECAAAAdgAgQgAA8gYAIAzoBAEAhAoAIesEQACFCgAhjwUBAIQKACGQBQEAhAoAIZEFAQCyCgAhkgUBAIQKACGTBQIAxAoAIZQFEADaCgAhlgUAANsKlgUjlwUCAMUKACGYBQIAxQoAIZkFAgDFCgAhAgAAAHQAIEIAAPQGACACAAAAdAAgQgAA9AYAIAEAAABBACADAAAAdgAgSQAA7AYAIEoAAPIGACABAAAAdgAgAQAAAHQAIAsMAACtDwAgTwAAsA8AIFAAAK8PACBhAACuDwAgYgAAsQ8AIJEFAACtCwAglAUAAK0LACCWBQAArQsAIJcFAACtCwAgmAUAAK0LACCZBQAArQsAIA_lBAAAmAgAMOYEAAD8BgAQ5wQAAJgIADDoBAEA3gcAIesEQADfBwAhjwUBAN4HACGQBQEA3gcAIZEFAQCZCAAhkgUBAN4HACGTBQIAmggAIZQFEACbCAAhlgUAAJwIlgUjlwUCAPkHACGYBQIA-QcAIZkFAgD5BwAhAwAAAHQAIAIAAPsGADBOAAD8BgAgAwAAAHQAIAIAAHUAMAMAAHYAICIhAACQCAAgJwAAkQgAICgAAPMHACAzAACMCAAgNAAAjQgAIDUAAI4IACA2AACPCAAgNwAAkggAIDgAAJMIACA5AACUCAAgOgAAlQgAIDsAAJYIACA8AACXCAAg5QQAAIUIADDmBAAAUgAQ5wQAAIUIADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGABQEAAAABgQUBAIcIACGCBQEAAAABgwVAAIgIACGEBQEAAAABhQUBAIcIACGGBQEAhwgAIYgFAACJCIgFIooFAACKCIoFIosFQACICAAhjAVAAIgIACGNBUAAiAgAIY4FAgCLCAAhAQAAAP8GACABAAAA_wYAIBchAAClDwAgJwAApg8AICgAAKwLACAzAAChDwAgNAAAog8AIDUAAKMPACA2AACkDwAgNwAApw8AIDgAAKgPACA5AACpDwAgOgAAqg8AIDsAAKsPACA8AACsDwAggQUAAK0LACCCBQAArQsAIIMFAACtCwAghAUAAK0LACCFBQAArQsAIIYFAACtCwAgiwUAAK0LACCMBQAArQsAII0FAACtCwAgjgUAAK0LACADAAAAUgAgAgAAggcAMAMAAP8GACADAAAAUgAgAgAAggcAMAMAAP8GACADAAAAUgAgAgAAggcAMAMAAP8GACAfIQAAmA8AICcAAJkPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAUIAAIYHACAS6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABgQUBAAAAAYIFAQAAAAGDBUAAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABiAUAAACIBQKKBQAAAIoFAosFQAAAAAGMBUAAAAABjQVAAAAAAY4FAgAAAAEBQgAAiAcAMAFCAACIBwAwHyEAALoLACAnAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIQIAAAD_BgAgQgAAiwcAIBLoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIQIAAABSACBCAACNBwAgAgAAAFIAIEIAAI0HACADAAAA_wYAIEkAAIYHACBKAACLBwAgAQAAAP8GACABAAAAUgAgDwwAAK4LACBPAACxCwAgUAAAsAsAIGEAAK8LACBiAACyCwAggQUAAK0LACCCBQAArQsAIIMFAACtCwAghAUAAK0LACCFBQAArQsAIIYFAACtCwAgiwUAAK0LACCMBQAArQsAII0FAACtCwAgjgUAAK0LACAV5QQAAPQHADDmBAAAlAcAEOcEAAD0BwAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACH_BCAA7AcAIYAFAQDrBwAhgQUBAPUHACGCBQEA9QcAIYMFQAD2BwAhhAUBAPUHACGFBQEA9QcAIYYFAQD1BwAhiAUAAPcHiAUiigUAAPgHigUiiwVAAPYHACGMBUAA9gcAIY0FQAD2BwAhjgUCAPkHACEDAAAAUgAgAgAAkwcAME4AAJQHACADAAAAUgAgAgAAggcAMAMAAP8GACANFwAA8gcAICsAAPMHACAsAADzBwAg5QQAAPAHADDmBAAASgAQ5wQAAPAHADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfwEAQAAAAH9BAEAAAAB_gQgAPEHACH_BCAA8QcAIQEAAACXBwAgAQAAAJcHACADFwAAqwsAICsAAKwLACAsAACsCwAgAwAAAEoAIAIAAJoHADADAACXBwAgAwAAAEoAIAIAAJoHADADAACXBwAgAwAAAEoAIAIAAJoHADADAACXBwAgChcAAKgLACArAACpCwAgLAAAqgsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH9BAEAAAAB_gQgAAAAAf8EIAAAAAEBQgAAngcAIAfoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_QQBAAAAAf4EIAAAAAH_BCAAAAABAUIAAKAHADABQgAAoAcAMAoXAACjCgAgKwAApAoAICwAAKUKACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_gQgAKIKACH_BCAAogoAIQIAAACXBwAgQgAAowcAIAfoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_gQgAKIKACH_BCAAogoAIQIAAABKACBCAAClBwAgAgAAAEoAIEIAAKUHACADAAAAlwcAIEkAAJ4HACBKAACjBwAgAQAAAJcHACABAAAASgAgAwwAAJ8KACBPAAChCgAgUAAAoAoAIArlBAAA6gcAMOYEAACsBwAQ5wQAAOoHADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf0EAQDrBwAh_gQgAOwHACH_BCAA7AcAIQMAAABKACACAACrBwAwTgAArAcAIAMAAABKACACAACaBwAwAwAAlwcAIAkBAADoBwAgEwAA6QcAIOUEAADmBwAw5gQAAI4BABDnBAAA5gcAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh-AQBAAAAAQEAAACvBwAgAQAAAK8HACACAQAAnQoAIBMAAJ4KACADAAAAjgEAIAIAALIHADADAACvBwAgAwAAAI4BACACAACyBwAwAwAArwcAIAMAAACOAQAgAgAAsgcAMAMAAK8HACAGAQAAmwoAIBMAAJwKACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABAUIAALYHACAE6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAQFCAAC4BwAwAUIAALgHADAGAQAAjQoAIBMAAI4KACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAhAoAIQIAAACvBwAgQgAAuwcAIAToBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAhAoAIQIAAACOAQAgQgAAvQcAIAIAAACOAQAgQgAAvQcAIAMAAACvBwAgSQAAtgcAIEoAALsHACABAAAArwcAIAEAAACOAQAgAwwAAIoKACBPAACMCgAgUAAAiwoAIAflBAAA5QcAMOYEAADEBwAQ5wQAAOUHADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH4BAEA3gcAIQMAAACOAQAgAgAAwwcAME4AAMQHACADAAAAjgEAIAIAALIHADADAACvBwAgAQAAADcAIAEAAAA3ACADAAAANQAgAgAANgAwAwAANwAgAwAAADUAIAIAADYAMAMAADcAIAMAAAA1ACACAAA2ADADAAA3ACAHCQAAiQoAIBQAAIgKACDoBAEAAAAB6QQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAQFCAADMBwAgBegEAQAAAAHpBAEAAAAB6gQBAAAAAesEQAAAAAHsBEAAAAABAUIAAM4HADABQgAAzgcAMAcJAACHCgAgFAAAhgoAIOgEAQCECgAh6QQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACECAAAANwAgQgAA0QcAIAXoBAEAhAoAIekEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAhAgAAADUAIEIAANMHACACAAAANQAgQgAA0wcAIAMAAAA3ACBJAADMBwAgSgAA0QcAIAEAAAA3ACABAAAANQAgAwwAAIEKACBPAACDCgAgUAAAggoAIAjlBAAA3QcAMOYEAADaBwAQ5wQAAN0HADDoBAEA3gcAIekEAQDeBwAh6gQBAN4HACHrBEAA3wcAIewEQADfBwAhAwAAADUAIAIAANkHADBOAADaBwAgAwAAADUAIAIAADYAMAMAADcAIAjlBAAA3QcAMOYEAADaBwAQ5wQAAN0HADDoBAEA3gcAIekEAQDeBwAh6gQBAN4HACHrBEAA3wcAIewEQADfBwAhCwwAAOEHACBPAADkBwAgUAAA5AcAIO0EAQAAAAHuBAEAAAAE7wQBAAAABPAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEA4wcAIQsMAADhBwAgTwAA4gcAIFAAAOIHACDtBEAAAAAB7gRAAAAABO8EQAAAAATwBEAAAAAB8QRAAAAAAfIEQAAAAAHzBEAAAAAB9ARAAOAHACELDAAA4QcAIE8AAOIHACBQAADiBwAg7QRAAAAAAe4EQAAAAATvBEAAAAAE8ARAAAAAAfEEQAAAAAHyBEAAAAAB8wRAAAAAAfQEQADgBwAhCO0EAgAAAAHuBAIAAAAE7wQCAAAABPAEAgAAAAHxBAIAAAAB8gQCAAAAAfMEAgAAAAH0BAIA4QcAIQjtBEAAAAAB7gRAAAAABO8EQAAAAATwBEAAAAAB8QRAAAAAAfIEQAAAAAHzBEAAAAAB9ARAAOIHACELDAAA4QcAIE8AAOQHACBQAADkBwAg7QQBAAAAAe4EAQAAAATvBAEAAAAE8AQBAAAAAfEEAQAAAAHyBAEAAAAB8wQBAAAAAfQEAQDjBwAhC-0EAQAAAAHuBAEAAAAE7wQBAAAABPAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEA5AcAIfUEAQAAAAH2BAEAAAAB9wQBAAAAAQflBAAA5QcAMOYEAADEBwAQ5wQAAOUHADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH4BAEA3gcAIQkBAADoBwAgEwAA6QcAIOUEAADmBwAw5gQAAI4BABDnBAAA5gcAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhCO0EQAAAAAHuBEAAAAAE7wRAAAAABPAEQAAAAAHxBEAAAAAB8gRAAAAAAfMEQAAAAAH0BEAA4gcAISQhAACQCAAgJwAAkQgAICgAAPMHACAzAACMCAAgNAAAjQgAIDUAAI4IACA2AACPCAAgNwAAkggAIDgAAJMIACA5AACUCAAgOgAAlQgAIDsAAJYIACA8AACXCAAg5QQAAIUIADDmBAAAUgAQ5wQAAIUIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhgAUBAIYIACGBBQEAhwgAIYIFAQCHCAAhgwVAAIgIACGEBQEAhwgAIYUFAQCHCAAhhgUBAIcIACGIBQAAiQiIBSKKBQAAigiKBSKLBUAAiAgAIYwFQACICAAhjQVAAIgIACGOBQIAiwgAIdoGAABSACDbBgAAUgAgA_kEAAA1ACD6BAAANQAg-wQAADUAIArlBAAA6gcAMOYEAACsBwAQ5wQAAOoHADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf0EAQDrBwAh_gQgAOwHACH_BCAA7AcAIQ4MAADhBwAgTwAA5AcAIFAAAOQHACDtBAEAAAAB7gQBAAAABO8EAQAAAATwBAEAAAAB8QQBAAAAAfIEAQAAAAHzBAEAAAAB9AQBAO8HACH1BAEAAAAB9gQBAAAAAfcEAQAAAAEFDAAA4QcAIE8AAO4HACBQAADuBwAg7QQgAAAAAfQEIADtBwAhBQwAAOEHACBPAADuBwAgUAAA7gcAIO0EIAAAAAH0BCAA7QcAIQLtBCAAAAAB9AQgAO4HACEODAAA4QcAIE8AAOQHACBQAADkBwAg7QQBAAAAAe4EAQAAAATvBAEAAAAE8AQBAAAAAfEEAQAAAAHyBAEAAAAB8wQBAAAAAfQEAQDvBwAh9QQBAAAAAfYEAQAAAAH3BAEAAAABDRcAAPIHACArAADzBwAgLAAA8wcAIOUEAADwBwAw5gQAAEoAEOcEAADwBwAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH9BAEAhggAIf4EIADxBwAh_wQgAPEHACEC7QQgAAAAAfQEIADuBwAhA_kEAABBACD6BAAAQQAg-wQAAEEAIAP5BAAARgAg-gQAAEYAIPsEAABGACAV5QQAAPQHADDmBAAAlAcAEOcEAAD0BwAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACH_BCAA7AcAIYAFAQDrBwAhgQUBAPUHACGCBQEA9QcAIYMFQAD2BwAhhAUBAPUHACGFBQEA9QcAIYYFAQD1BwAhiAUAAPcHiAUiigUAAPgHigUiiwVAAPYHACGMBUAA9gcAIY0FQAD2BwAhjgUCAPkHACEODAAA-wcAIE8AAIQIACBQAACECAAg7QQBAAAAAe4EAQAAAAXvBAEAAAAF8AQBAAAAAfEEAQAAAAHyBAEAAAAB8wQBAAAAAfQEAQCDCAAh9QQBAAAAAfYEAQAAAAH3BAEAAAABCwwAAPsHACBPAACCCAAgUAAAgggAIO0EQAAAAAHuBEAAAAAF7wRAAAAABfAEQAAAAAHxBEAAAAAB8gRAAAAAAfMEQAAAAAH0BEAAgQgAIQcMAADhBwAgTwAAgAgAIFAAAIAIACDtBAAAAIgFAu4EAAAAiAUI7wQAAACIBQj0BAAA_weIBSIHDAAA4QcAIE8AAP4HACBQAAD-BwAg7QQAAACKBQLuBAAAAIoFCO8EAAAAigUI9AQAAP0HigUiDQwAAPsHACBPAAD7BwAgUAAA-wcAIGEAAPwHACBiAAD7BwAg7QQCAAAAAe4EAgAAAAXvBAIAAAAF8AQCAAAAAfEEAgAAAAHyBAIAAAAB8wQCAAAAAfQEAgD6BwAhDQwAAPsHACBPAAD7BwAgUAAA-wcAIGEAAPwHACBiAAD7BwAg7QQCAAAAAe4EAgAAAAXvBAIAAAAF8AQCAAAAAfEEAgAAAAHyBAIAAAAB8wQCAAAAAfQEAgD6BwAhCO0EAgAAAAHuBAIAAAAF7wQCAAAABfAEAgAAAAHxBAIAAAAB8gQCAAAAAfMEAgAAAAH0BAIA-wcAIQjtBAgAAAAB7gQIAAAABe8ECAAAAAXwBAgAAAAB8QQIAAAAAfIECAAAAAHzBAgAAAAB9AQIAPwHACEHDAAA4QcAIE8AAP4HACBQAAD-BwAg7QQAAACKBQLuBAAAAIoFCO8EAAAAigUI9AQAAP0HigUiBO0EAAAAigUC7gQAAACKBQjvBAAAAIoFCPQEAAD-B4oFIgcMAADhBwAgTwAAgAgAIFAAAIAIACDtBAAAAIgFAu4EAAAAiAUI7wQAAACIBQj0BAAA_weIBSIE7QQAAACIBQLuBAAAAIgFCO8EAAAAiAUI9AQAAIAIiAUiCwwAAPsHACBPAACCCAAgUAAAgggAIO0EQAAAAAHuBEAAAAAF7wRAAAAABfAEQAAAAAHxBEAAAAAB8gRAAAAAAfMEQAAAAAH0BEAAgQgAIQjtBEAAAAAB7gRAAAAABe8EQAAAAAXwBEAAAAAB8QRAAAAAAfIEQAAAAAHzBEAAAAAB9ARAAIIIACEODAAA-wcAIE8AAIQIACBQAACECAAg7QQBAAAAAe4EAQAAAAXvBAEAAAAF8AQBAAAAAfEEAQAAAAHyBAEAAAAB8wQBAAAAAfQEAQCDCAAh9QQBAAAAAfYEAQAAAAH3BAEAAAABC-0EAQAAAAHuBAEAAAAF7wQBAAAABfAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEAhAgAIfUEAQAAAAH2BAEAAAAB9wQBAAAAASIhAACQCAAgJwAAkQgAICgAAPMHACAzAACMCAAgNAAAjQgAIDUAAI4IACA2AACPCAAgNwAAkggAIDgAAJMIACA5AACUCAAgOgAAlQgAIDsAAJYIACA8AACXCAAg5QQAAIUIADDmBAAAUgAQ5wQAAIUIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhgAUBAIYIACGBBQEAhwgAIYIFAQCHCAAhgwVAAIgIACGEBQEAhwgAIYUFAQCHCAAhhgUBAIcIACGIBQAAiQiIBSKKBQAAigiKBSKLBUAAiAgAIYwFQACICAAhjQVAAIgIACGOBQIAiwgAIQvtBAEAAAAB7gQBAAAABO8EAQAAAATwBAEAAAAB8QQBAAAAAfIEAQAAAAHzBAEAAAAB9AQBAOQHACH1BAEAAAAB9gQBAAAAAfcEAQAAAAEL7QQBAAAAAe4EAQAAAAXvBAEAAAAF8AQBAAAAAfEEAQAAAAHyBAEAAAAB8wQBAAAAAfQEAQCECAAh9QQBAAAAAfYEAQAAAAH3BAEAAAABCO0EQAAAAAHuBEAAAAAF7wRAAAAABfAEQAAAAAHxBEAAAAAB8gRAAAAAAfMEQAAAAAH0BEAAgggAIQTtBAAAAIgFAu4EAAAAiAUI7wQAAACIBQj0BAAAgAiIBSIE7QQAAACKBQLuBAAAAIoFCO8EAAAAigUI9AQAAP4HigUiCO0EAgAAAAHuBAIAAAAF7wQCAAAABfAEAgAAAAHxBAIAAAAB8gQCAAAAAfMEAgAAAAH0BAIA-wcAIQwBAADoBwAgEwAAmgkAIOUEAACZCQAw5gQAAAMAEOcEAACZCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACGTBhAA4wgAIdoGAAADACDbBgAAAwAgCwEAAOgHACATAADpBwAg5QQAAOYHADDmBAAAjgEAEOcEAADmBwAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACHaBgAAjgEAINsGAACOAQAgA_kEAACQAQAg-gQAAJABACD7BAAAkAEAIAP5BAAAkwEAIPoEAACTAQAg-wQAAJMBACAD-QQAAFcAIPoEAABXACD7BAAAVwAgA_kEAABlACD6BAAAZQAg-wQAAGUAIAP5BAAAMQAg-gQAADEAIPsEAAAxACAD-QQAAJwBACD6BAAAnAEAIPsEAACcAQAgA_kEAABMACD6BAAATAAg-wQAAEwAIAP5BAAAUAAg-gQAAFAAIPsEAABQACAD-QQAAKYBACD6BAAApgEAIPsEAACmAQAgA_kEAAALACD6BAAACwAg-wQAAAsAIA_lBAAAmAgAMOYEAAD8BgAQ5wQAAJgIADDoBAEA3gcAIesEQADfBwAhjwUBAN4HACGQBQEA3gcAIZEFAQCZCAAhkgUBAN4HACGTBQIAmggAIZQFEACbCAAhlgUAAJwIlgUjlwUCAPkHACGYBQIA-QcAIZkFAgD5BwAhCwwAAPsHACBPAACECAAgUAAAhAgAIO0EAQAAAAHuBAEAAAAF7wQBAAAABfAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEAowgAIQ0MAADhBwAgTwAA4QcAIFAAAOEHACBhAACiCAAgYgAA4QcAIO0EAgAAAAHuBAIAAAAE7wQCAAAABPAEAgAAAAHxBAIAAAAB8gQCAAAAAfMEAgAAAAH0BAIAoQgAIQ0MAAD7BwAgTwAAoAgAIFAAAKAIACBhAACgCAAgYgAAoAgAIO0EEAAAAAHuBBAAAAAF7wQQAAAABfAEEAAAAAHxBBAAAAAB8gQQAAAAAfMEEAAAAAH0BBAAnwgAIQcMAAD7BwAgTwAAnggAIFAAAJ4IACDtBAAAAJYFA-4EAAAAlgUJ7wQAAACWBQn0BAAAnQiWBSMHDAAA-wcAIE8AAJ4IACBQAACeCAAg7QQAAACWBQPuBAAAAJYFCe8EAAAAlgUJ9AQAAJ0IlgUjBO0EAAAAlgUD7gQAAACWBQnvBAAAAJYFCfQEAACeCJYFIw0MAAD7BwAgTwAAoAgAIFAAAKAIACBhAACgCAAgYgAAoAgAIO0EEAAAAAHuBBAAAAAF7wQQAAAABfAEEAAAAAHxBBAAAAAB8gQQAAAAAfMEEAAAAAH0BBAAnwgAIQjtBBAAAAAB7gQQAAAABe8EEAAAAAXwBBAAAAAB8QQQAAAAAfIEEAAAAAHzBBAAAAAB9AQQAKAIACENDAAA4QcAIE8AAOEHACBQAADhBwAgYQAAoggAIGIAAOEHACDtBAIAAAAB7gQCAAAABO8EAgAAAATwBAIAAAAB8QQCAAAAAfIEAgAAAAHzBAIAAAAB9AQCAKEIACEI7QQIAAAAAe4ECAAAAATvBAgAAAAE8AQIAAAAAfEECAAAAAHyBAgAAAAB8wQIAAAAAfQECACiCAAhCwwAAPsHACBPAACECAAgUAAAhAgAIO0EAQAAAAHuBAEAAAAF7wQBAAAABfAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEAowgAIRLlBAAApAgAMOYEAADkBgAQ5wQAAKQIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIYoFAACmCJ0FIpsFAAClCJsFIp0FAQDeBwAhngUBAJkIACGfBQEAmQgAIaAFAQD1BwAhoQUBAPUHACGiBQEA9QcAIaMFAQD1BwAhpAUBAPUHACGlBQEAmQgAIQcMAADhBwAgTwAAqggAIFAAAKoIACDtBAAAAJsFAu4EAAAAmwUI7wQAAACbBQj0BAAAqQibBSIHDAAA4QcAIE8AAKgIACBQAACoCAAg7QQAAACdBQLuBAAAAJ0FCO8EAAAAnQUI9AQAAKcInQUiBwwAAOEHACBPAACoCAAgUAAAqAgAIO0EAAAAnQUC7gQAAACdBQjvBAAAAJ0FCPQEAACnCJ0FIgTtBAAAAJ0FAu4EAAAAnQUI7wQAAACdBQj0BAAAqAidBSIHDAAA4QcAIE8AAKoIACBQAACqCAAg7QQAAACbBQLuBAAAAJsFCO8EAAAAmwUI9AQAAKkImwUiBO0EAAAAmwUC7gQAAACbBQjvBAAAAJsFCPQEAACqCJsFIhflBAAAqwgAMOYEAADIBgAQ5wQAAKsIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIY8FAQCZCAAhkAUBAN4HACGTBQIAmggAIZsFAACsCKkFIp8FAQCZCAAhogUBAPUHACGjBQEA9QcAIaQFAQD1BwAhpgUBAJkIACGnBQEAmQgAIakFAgCaCAAhqgUCAJoIACGrBQIA-QcAIawFAgD5BwAhrQUBAPUHACGuBQEA9QcAIQcMAADhBwAgTwAArggAIFAAAK4IACDtBAAAAKkFAu4EAAAAqQUI7wQAAACpBQj0BAAArQipBSIHDAAA4QcAIE8AAK4IACBQAACuCAAg7QQAAACpBQLuBAAAAKkFCO8EAAAAqQUI9AQAAK0IqQUiBO0EAAAAqQUC7gQAAACpBQjvBAAAAKkFCPQEAACuCKkFIgkNAACwCAAg5QQAAK8IADDmBAAAqgYAEOcEAACvCAAw6AQBAN4HACGvBQEA3gcAIbAFAQDrBwAhsQUCAJoIACGyBSAA7AcAIQ8MAADhBwAgTwAAsQgAIFAAALEIACDtBIAAAAAB8ASAAAAAAfEEgAAAAAHyBIAAAAAB8wSAAAAAAfQEgAAAAAGzBQEAAAABtAUBAAAAAbUFAQAAAAG2BYAAAAABtwWAAAAAAbgFgAAAAAEM7QSAAAAAAfAEgAAAAAHxBIAAAAAB8gSAAAAAAfMEgAAAAAH0BIAAAAABswUBAAAAAbQFAQAAAAG1BQEAAAABtgWAAAAAAbcFgAAAAAG4BYAAAAABDOUEAACyCAAw5gQAAJQGABDnBAAAsggAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfwEAQDrBwAh_wQgALQIACGyBSAA7AcAIbkFAQD1BwAhugUBAJkIACG8BQAAswi8BSIHDAAA4QcAIE8AALgIACBQAAC4CAAg7QQAAAC8BQLuBAAAALwFCO8EAAAAvAUI9AQAALcIvAUiBQwAAPsHACBPAAC2CAAgUAAAtggAIO0EIAAAAAH0BCAAtQgAIQUMAAD7BwAgTwAAtggAIFAAALYIACDtBCAAAAAB9AQgALUIACEC7QQgAAAAAfQEIAC2CAAhBwwAAOEHACBPAAC4CAAgUAAAuAgAIO0EAAAAvAUC7gQAAAC8BQjvBAAAALwFCPQEAAC3CLwFIgTtBAAAALwFAu4EAAAAvAUI7wQAAAC8BQj0BAAAuAi8BSIM5QQAALkIADDmBAAA_AUAEOcEAAC5CAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhuQUBAPUHACG9BQEA6wcAIb4FAACwCAAgvwUBAOsHACHABQEA9QcAIcEFIADsBwAhDOUEAAC6CAAw5gQAAOkFABDnBAAAuggAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIbkFAQCHCAAhvQUBAIYIACG-BQAAvAgAIL8FAQCGCAAhwAUBAIcIACHBBSAA8QcAIQjtBAEAAAAB7gQBAAAABO8EAQAAAATwBAEAAAAB8QQBAAAAAfIEAQAAAAHzBAEAAAAB9AQBAL0IACEM7QSAAAAAAfAEgAAAAAHxBIAAAAAB8gSAAAAAAfMEgAAAAAH0BIAAAAABswUBAAAAAbQFAQAAAAG1BQEAAAABtgWAAAAAAbcFgAAAAAG4BYAAAAABCO0EAQAAAAHuBAEAAAAE7wQBAAAABPAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEAvQgAIRLlBAAAvggAMOYEAADjBQAQ5wQAAL4IADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIYoFAAC_CMcFIp8FAQDeBwAhwgUBAPUHACHDBQEA9QcAIcQFAQD1BwAhxQUBAPUHACHHBUAA9gcAIcgFQAD2BwAhyQVAAPYHACHKBQEA9QcAIcsFAQD1BwAhBwwAAOEHACBPAADBCAAgUAAAwQgAIO0EAAAAxwUC7gQAAADHBQjvBAAAAMcFCPQEAADACMcFIgcMAADhBwAgTwAAwQgAIFAAAMEIACDtBAAAAMcFAu4EAAAAxwUI7wQAAADHBQj0BAAAwAjHBSIE7QQAAADHBQLuBAAAAMcFCO8EAAAAxwUI9AQAAMEIxwUiExoAAMQIACDlBAAAwggAMOYEAABUABDnBAAAwggAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAAMMIxwUinwUBALsIACHCBQEAhwgAIcMFAQCHCAAhxAUBAIcIACHFBQEAhwgAIccFQACICAAhyAVAAIgIACHJBUAAiAgAIcoFAQCHCAAhywUBAIcIACEE7QQAAADHBQLuBAAAAMcFCO8EAAAAxwUI9AQAAMEIxwUiIQEAALUJACATAAC9CQAgGwAAuQkAIB0AAOQIACAeAAC6CQAgIQAAuwkAICIAALwJACAnAACRCAAgKAAA8wcAIOUEAAC3CQAw5gQAAEwAEOcEAAC3CQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH_BCAA8QcAIYoFAAC4CZAGIoIGEADjCAAhiwYBAIYIACGMBgEAhggAIY0GAQCGCAAhjgYBAIYIACGQBhAA4wgAIZEGEADjCAAhkgYQAOMIACGTBhAA4wgAIZQGAQCHCAAhlQYBAIcIACGWBkAAiAgAIZcGQACICAAh2gYAAEwAINsGAABMACAU5QQAAMUIADDmBAAAywUAEOcEAADFCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGKBQAAxwjRBSKfBQEA3gcAIbkFAQD1BwAhzAUBAN4HACHNBQEA6wcAIc4FEADGCAAhzwUBAOsHACHRBQEA9QcAIdIFAQD1BwAh0wUBAPUHACHUBQEAmQgAIdUFQAD2BwAh1gVAAPYHACENDAAA4QcAIE8AAMsIACBQAADLCAAgYQAAywgAIGIAAMsIACDtBBAAAAAB7gQQAAAABO8EEAAAAATwBBAAAAAB8QQQAAAAAfIEEAAAAAHzBBAAAAAB9AQQAMoIACEHDAAA4QcAIE8AAMkIACBQAADJCAAg7QQAAADRBQLuBAAAANEFCO8EAAAA0QUI9AQAAMgI0QUiBwwAAOEHACBPAADJCAAgUAAAyQgAIO0EAAAA0QUC7gQAAADRBQjvBAAAANEFCPQEAADICNEFIgTtBAAAANEFAu4EAAAA0QUI7wQAAADRBQj0BAAAyQjRBSINDAAA4QcAIE8AAMsIACBQAADLCAAgYQAAywgAIGIAAMsIACDtBBAAAAAB7gQQAAAABO8EEAAAAATwBBAAAAAB8QQQAAAAAfIEEAAAAAHzBBAAAAAB9AQQAMoIACEI7QQQAAAAAe4EEAAAAATvBBAAAAAE8AQQAAAAAfEEEAAAAAHyBBAAAAAB8wQQAAAAAfQEEADLCAAhFuUEAADMCAAw5gQAALMFABDnBAAAzAgAMOgEAQDeBwAh6gQBAN4HACHrBEAA3wcAIewEQADfBwAh_wQgAOwHACGFBQEA6wcAIYYFAQDrBwAhigUAAM0I4gUisAUBAPUHACHXBQEA6wcAIdgFAQD1BwAh2QUBAPUHACHaBQEA9QcAIdsFEACbCAAh3AUQAMYIACHdBRAAmwgAId4FAgCaCAAh3wUCAJoIACHgBQIAmggAIQcMAADhBwAgTwAAzwgAIFAAAM8IACDtBAAAAOIFAu4EAAAA4gUI7wQAAADiBQj0BAAAzgjiBSIHDAAA4QcAIE8AAM8IACBQAADPCAAg7QQAAADiBQLuBAAAAOIFCO8EAAAA4gUI9AQAAM4I4gUiBO0EAAAA4gUC7gQAAADiBQjvBAAAAOIFCPQEAADPCOIFIg7lBAAA0AgAMOYEAACdBQAQ5wQAANAIADDoBAEA3gcAIeoEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQDeBwAhigUAANEI5wUi4gUCAJoIACHjBQEA9QcAIeQFAQDrBwAh5QUgAOwHACHnBQIA-QcAIQcMAADhBwAgTwAA0wgAIFAAANMIACDtBAAAAOcFAu4EAAAA5wUI7wQAAADnBQj0BAAA0gjnBSIHDAAA4QcAIE8AANMIACBQAADTCAAg7QQAAADnBQLuBAAAAOcFCO8EAAAA5wUI9AQAANII5wUiBO0EAAAA5wUC7gQAAADnBQjvBAAAAOcFCPQEAADTCOcFIg7lBAAA1AgAMOYEAACHBQAQ5wQAANQIADDoBAEA3gcAIeoEAQDeBwAh6wRAAN8HACHsBEAA3wcAIf8EIADsBwAhhgUBAOsHACGxBQIAmggAIegFAQDrBwAh6QUBAPUHACHqBQEA9QcAIesFIADsBwAhGOUEAADVCAAw5gQAAPEEABDnBAAA1QgAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfwEAQDrBwAh_wQgAOwHACGFBQEA6wcAIYYFAQDrBwAhigUAANYI8AUirwUBAJkIACG5BQEA6wcAIdwFEADGCAAh3QUQAJsIACHsBQEAmQgAIe0FAQDrBwAh7gUBAOsHACHwBSAA7AcAIfEFIADsBwAh8gUgAOwHACHzBQEA9QcAIfQFAQD1BwAh9QVAAPYHACEHDAAA4QcAIE8AANgIACBQAADYCAAg7QQAAADwBQLuBAAAAPAFCO8EAAAA8AUI9AQAANcI8AUiBwwAAOEHACBPAADYCAAgUAAA2AgAIO0EAAAA8AUC7gQAAADwBQjvBAAAAPAFCPQEAADXCPAFIgTtBAAAAPAFAu4EAAAA8AUI7wQAAADwBQj0BAAA2AjwBSIN5QQAANkIADDmBAAA1wQAEOcEAADZCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhigUAANsI-QUinwUBAN4HACG5BQEA9QcAIc4FEADGCAAhzwUBAOsHACH3BQAA2gj3BSL5BQAAsAgAIAcMAADhBwAgTwAA3wgAIFAAAN8IACDtBAAAAPcFAu4EAAAA9wUI7wQAAAD3BQj0BAAA3gj3BSIHDAAA4QcAIE8AAN0IACBQAADdCAAg7QQAAAD5BQLuBAAAAPkFCO8EAAAA-QUI9AQAANwI-QUiBwwAAOEHACBPAADdCAAgUAAA3QgAIO0EAAAA-QUC7gQAAAD5BQjvBAAAAPkFCPQEAADcCPkFIgTtBAAAAPkFAu4EAAAA-QUI7wQAAAD5BQj0BAAA3Qj5BSIHDAAA4QcAIE8AAN8IACBQAADfCAAg7QQAAAD3BQLuBAAAAPcFCO8EAAAA9wUI9AQAAN4I9wUiBO0EAAAA9wUC7gQAAAD3BQjvBAAAAPcFCPQEAADfCPcFIg8aAADECAAgHQAA5AgAIOUEAADgCAAw5gQAAE4AEOcEAADgCAAw6AQBALsIACHrBEAA5wcAIewEQADnBwAhigUAAOII-QUinwUBALsIACG5BQEAhwgAIc4FEADjCAAhzwUBAIYIACH3BQAA4Qj3BSL5BQAAvAgAIATtBAAAAPcFAu4EAAAA9wUI7wQAAAD3BQj0BAAA3wj3BSIE7QQAAAD5BQLuBAAAAPkFCO8EAAAA-QUI9AQAAN0I-QUiCO0EEAAAAAHuBBAAAAAE7wQQAAAABPAEEAAAAAHxBBAAAAAB8gQQAAAAAfMEEAAAAAH0BBAAywgAIRkaAADECAAgGwAAtAkAIBwAALUJACDlBAAAsQkAMOYEAABQABDnBAAAsQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAALIJ0QUinwUBALsIACG5BQEAhwgAIcwFAQC7CAAhzQUBAIYIACHOBRAA4wgAIc8FAQCGCAAh0QUBAIcIACHSBQEAhwgAIdMFAQCHCAAh1AUBALMJACHVBUAAiAgAIdYFQACICAAh2gYAAFAAINsGAABQACAJ5QQAAOUIADDmBAAAvwQAEOcEAADlCAAw6AQBAN4HACHrBEAA3wcAIfgEAQDeBwAh-gUBAOsHACH7BUAA3wcAIfwFQAD2BwAhFDwBAOsHACHlBAAA5ggAMOYEAACpBAAQ5wQAAOYIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH_BCAA7AcAIZIFAQDeBwAhkwUCAJoIACGfBQEA3gcAIbkFAQD1BwAh1wUBAOsHACH9BQEA6wcAIf4FAQDrBwAh_wUBAOsHACGABgEA6wcAIYEGEADGCAAhggYQAMYIACGDBhAAxggAIRHlBAAA5wgAMOYEAACTBAAQ5wQAAOcIADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf8EIADsBwAhhAUBAOsHACGfBQEA3gcAIYQGAQDrBwAhhQYBAOsHACGGBgEA6wcAIYcGAQDrBwAhiAYBAOsHACGJBgEA6wcAIYoGAQD1BwAhEhoAAMQIACDlBAAA6AgAMOYEAABfABDnBAAA6AgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGEBQEAhggAIZ8FAQC7CAAhhAYBAIYIACGFBgEAhggAIYYGAQCGCAAhhwYBAIYIACGIBgEAhggAIYkGAQCGCAAhigYBAIcIACEW5QQAAOkIADDmBAAA-wMAEOcEAADpCAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh-AQBAJkIACH_BCAA7AcAIYoFAADqCJAGIoIGEADGCAAhiwYBAOsHACGMBgEA6wcAIY0GAQDrBwAhjgYBAOsHACGQBhAAxggAIZEGEADGCAAhkgYQAMYIACGTBhAAxggAIZQGAQD1BwAhlQYBAPUHACGWBkAA9gcAIZcGQAD2BwAhBwwAAOEHACBPAADsCAAgUAAA7AgAIO0EAAAAkAYC7gQAAACQBgjvBAAAAJAGCPQEAADrCJAGIgcMAADhBwAgTwAA7AgAIFAAAOwIACDtBAAAAJAGAu4EAAAAkAYI7wQAAACQBgj0BAAA6wiQBiIE7QQAAACQBgLuBAAAAJAGCO8EAAAAkAYI9AQAAOwIkAYiE-UEAADtCAAw5gQAAOMDABDnBAAA7QgAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQDeBwAhmwUAAO4ImgYi4wUBAOsHACGYBgEA6wcAIZsGAADvCJsGIp0GAADwCJ0GIp4GAQDrBwAhnwYAALAIACCgBiAA7AcAIaEGQAD2BwAhogZAAPYHACGjBkAA9gcAIaQGAQD1BwAhBwwAAOEHACBPAAD2CAAgUAAA9ggAIO0EAAAAmgYC7gQAAACaBgjvBAAAAJoGCPQEAAD1CJoGIgcMAADhBwAgTwAA9AgAIFAAAPQIACDtBAAAAJsGAu4EAAAAmwYI7wQAAACbBgj0BAAA8wibBiIHDAAA4QcAIE8AAPIIACBQAADyCAAg7QQAAACdBgLuBAAAAJ0GCO8EAAAAnQYI9AQAAPEInQYiBwwAAOEHACBPAADyCAAgUAAA8ggAIO0EAAAAnQYC7gQAAACdBgjvBAAAAJ0GCPQEAADxCJ0GIgTtBAAAAJ0GAu4EAAAAnQYI7wQAAACdBgj0BAAA8gidBiIHDAAA4QcAIE8AAPQIACBQAAD0CAAg7QQAAACbBgLuBAAAAJsGCO8EAAAAmwYI9AQAAPMImwYiBO0EAAAAmwYC7gQAAACbBgjvBAAAAJsGCPQEAAD0CJsGIgcMAADhBwAgTwAA9ggAIFAAAPYIACDtBAAAAJoGAu4EAAAAmgYI7wQAAACaBgj0BAAA9QiaBiIE7QQAAACaBgLuBAAAAJoGCO8EAAAAmgYI9AQAAPYImgYiDOUEAAD3CAAw5gQAAM0DABDnBAAA9wgAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIf8EIADsBwAhkgUBAN4HACGdBQEA3gcAIaUGAgCaCAAhpgYCAJoIACGnBgIAmggAIQsIAQDrBwAh5QQAAPgIADDmBAAAtwMAEOcEAAD4CAAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhigUAAPkIrAYiqAYBAOsHACGpBgEA6wcAIaoGAgCaCAAhBwwAAOEHACBPAAD7CAAgUAAA-wgAIO0EAAAArAYC7gQAAACsBgjvBAAAAKwGCPQEAAD6CKwGIgcMAADhBwAgTwAA-wgAIFAAAPsIACDtBAAAAKwGAu4EAAAArAYI7wQAAACsBgj0BAAA-gisBiIE7QQAAACsBgLuBAAAAKwGCO8EAAAArAYI9AQAAPsIrAYiCwgBAIYIACHlBAAA_AgAMOYEAACkAwAQ5wQAAPwIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACGKBQAA_gisBiKoBgEAhggAIakGAQCGCAAhqgYCAP0IACEI7QQCAAAAAe4EAgAAAATvBAIAAAAE8AQCAAAAAfEEAgAAAAHyBAIAAAAB8wQCAAAAAfQEAgDhBwAhBO0EAAAArAYC7gQAAACsBgjvBAAAAKwGCPQEAAD7CKwGIg3lBAAA_wgAMOYEAACeAwAQ5wQAAP8IADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH4BAEAmQgAIf8EIADsBwAhnwUBAN4HACH8BUAA3wcAIYIGEADGCAAhrAYBAN4HACGtBgEA6wcAIRXlBAAAgAkAMOYEAACGAwAQ5wQAAIAJADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH8BAEA6wcAIf0EAQDrBwAh_wQgAOwHACGKBQAAggm3BiKbBQAAgQmvBiK5BQEA9QcAIb4FEADGCAAh-wVAAPYHACGvBhAAmwgAIbAGEACbCAAhsQYCAPkHACGyBgIA-QcAIbMGAgD5BwAhtAZAAPYHACG1BiAA7AcAIQcMAADhBwAgTwAAhgkAIFAAAIYJACDtBAAAAK8GAu4EAAAArwYI7wQAAACvBgj0BAAAhQmvBiIHDAAA4QcAIE8AAIQJACBQAACECQAg7QQAAAC3BgLuBAAAALcGCO8EAAAAtwYI9AQAAIMJtwYiBwwAAOEHACBPAACECQAgUAAAhAkAIO0EAAAAtwYC7gQAAAC3BgjvBAAAALcGCPQEAACDCbcGIgTtBAAAALcGAu4EAAAAtwYI7wQAAAC3Bgj0BAAAhAm3BiIHDAAA4QcAIE8AAIYJACBQAACGCQAg7QQAAACvBgLuBAAAAK8GCO8EAAAArwYI9AQAAIUJrwYiBO0EAAAArwYC7gQAAACvBgjvBAAAAK8GCPQEAACGCa8GIhYfAACQCAAg5QQAAIcJADDmBAAA8wIAEOcEAACHCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH9BAEAhggAIf8EIADxBwAhigUAAIoJtwYimwUAAIgJrwYiuQUBAIcIACG-BRAA4wgAIfsFQACICAAhrwYQAIkJACGwBhAAiQkAIbEGAgCLCAAhsgYCAIsIACGzBgIAiwgAIbQGQACICAAhtQYgAPEHACEE7QQAAACvBgLuBAAAAK8GCO8EAAAArwYI9AQAAIYJrwYiCO0EEAAAAAHuBBAAAAAF7wQQAAAABfAEEAAAAAHxBBAAAAAB8gQQAAAAAfMEEAAAAAH0BBAAoAgAIQTtBAAAALcGAu4EAAAAtwYI7wQAAAC3Bgj0BAAAhAm3BiIRCAAAjAm5BiLlBAAAiwkAMOYEAADtAgAQ5wQAAIsJADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACH4BAEAmQgAIfwEAQDrBwAh_wQgALQIACGABQEA6wcAIYQFAQD1BwAhigUAAI0JugYilQYBAPUHACGYBgEA6wcAIbcGAQDrBwAhugZAAPYHACEHDAAA4QcAIE8AAJEJACBQAACRCQAg7QQAAAC5BgLuBAAAALkGCO8EAAAAuQYI9AQAAJAJuQYiBwwAAOEHACBPAACPCQAgUAAAjwkAIO0EAAAAugYC7gQAAAC6BgjvBAAAALoGCPQEAACOCboGIgcMAADhBwAgTwAAjwkAIFAAAI8JACDtBAAAALoGAu4EAAAAugYI7wQAAAC6Bgj0BAAAjgm6BiIE7QQAAAC6BgLuBAAAALoGCO8EAAAAugYI9AQAAI8JugYiBwwAAOEHACBPAACRCQAgUAAAkQkAIO0EAAAAuQYC7gQAAAC5BgjvBAAAALkGCPQEAACQCbkGIgTtBAAAALkGAu4EAAAAuQYI7wQAAAC5Bgj0BAAAkQm5BiIH5QQAAJIJADDmBAAA1QIAEOcEAACSCQAw6AQBAN4HACHqBAEA3gcAIf8EIADsBwAhugUBAN4HACEU5QQAAJMJADDmBAAAvwIAEOcEAACTCQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAh_AQBAOsHACH_BCAA7AcAIYUFAQD1BwAhhgUBAPUHACGKBQAAlAm_BiK5BQEA9QcAIe0FAQD1BwAh8AUgAOwHACHzBQEA9QcAIfQFAQD1BwAhqgYCAPkHACG7BgEA3gcAIbwGAQCZCAAhvQYBAPUHACEHDAAA4QcAIE8AAJYJACBQAACWCQAg7QQAAAC_BgLuBAAAAL8GCO8EAAAAvwYI9AQAAJUJvwYiBwwAAOEHACBPAACWCQAgUAAAlgkAIO0EAAAAvwYC7gQAAAC_BgjvBAAAAL8GCPQEAACVCb8GIgTtBAAAAL8GAu4EAAAAvwYI7wQAAAC_Bgj0BAAAlgm_BiIJ5QQAAJcJADDmBAAApwIAEOcEAACXCQAw6AQBAN4HACHrBEAA3wcAIewEQADfBwAhkgUBAN4HACGTBQIAmggAIb8GAQDeBwAhCOUEAACYCQAw5gQAAJECABDnBAAAmAkAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfgEAQDeBwAhkwYQAMYIACEKAQAA6AcAIBMAAJoJACDlBAAAmQkAMOYEAAADABDnBAAAmQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhkwYQAOMIACED-QQAAAUAIPoEAAAFACD7BAAABQAgE-UEAACbCQAw5gQAAPkBABDnBAAAmwkAMOgEAQDeBwAh6wRAAN8HACHsBEAA3wcAIfwEAQDrBwAhigUAAJwJxQYiuQUBAPUHACHqBQEA6wcAIe0FAQDrBwAh8AUgAOwHACHzBQEA9QcAIfQFAQD1BwAhqgYCAJoIACHABgEA6wcAIcEGAQD1BwAhwgYBAPUHACHDBgEA9QcAIQcMAADhBwAgTwAAngkAIFAAAJ4JACDtBAAAAMUGAu4EAAAAxQYI7wQAAADFBgj0BAAAnQnFBiIHDAAA4QcAIE8AAJ4JACBQAACeCQAg7QQAAADFBgLuBAAAAMUGCO8EAAAAxQYI9AQAAJ0JxQYiBO0EAAAAxQYC7gQAAADFBgjvBAAAAMUGCPQEAACeCcUGIhQOAAChCQAg5QQAAJ8JADDmBAAAJQAQ5wQAAJ8JADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIYoFAACgCcUGIrkFAQCHCAAh6gUBAIYIACHtBQEAhggAIfAFIADxBwAh8wUBAIcIACH0BQEAhwgAIaoGAgD9CAAhwAYBAIYIACHBBgEAhwgAIcIGAQCHCAAhwwYBAIcIACEE7QQAAADFBgLuBAAAAMUGCO8EAAAAxQYI9AQAAJ4JxQYiA_kEAAAfACD6BAAAHwAg-wQAAB8AIBPlBAAAogkAMOYEAADhAQAQ5wQAAKIJADDoBAEA3gcAIesEQADfBwAh7ARAAN8HACGFBQEA6wcAIYoFAACkCc0GIrkFAQD1BwAh4wUBAOsHACGqBgIAmggAIbQGQAD2BwAhxQYBAPUHACHGBgEA9QcAIccGAQD1BwAhyAYBAPUHACHKBgAAownKBiLLBkAA3wcAIc0GAQD1BwAhBwwAAOEHACBPAACoCQAgUAAAqAkAIO0EAAAAygYC7gQAAADKBgjvBAAAAMoGCPQEAACnCcoGIgcMAADhBwAgTwAApgkAIFAAAKYJACDtBAAAAM0GAu4EAAAAzQYI7wQAAADNBgj0BAAApQnNBiIHDAAA4QcAIE8AAKYJACBQAACmCQAg7QQAAADNBgLuBAAAAM0GCO8EAAAAzQYI9AQAAKUJzQYiBO0EAAAAzQYC7gQAAADNBgjvBAAAAM0GCPQEAACmCc0GIgcMAADhBwAgTwAAqAkAIFAAAKgJACDtBAAAAMoGAu4EAAAAygYI7wQAAADKBgj0BAAApwnKBiIE7QQAAADKBgLuBAAAAMoGCO8EAAAAygYI9AQAAKgJygYiE-UEAACpCQAw5gQAAM4BABDnBAAAqQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIYUFAQCGCAAhigUAAKsJzQYiuQUBAIcIACHjBQEAhggAIaoGAgD9CAAhtAZAAIgIACHFBgEAhwgAIcYGAQCHCAAhxwYBAIcIACHIBgEAhwgAIcoGAACqCcoGIssGQADnBwAhzQYBAIcIACEE7QQAAADKBgLuBAAAAMoGCO8EAAAAygYI9AQAAKgJygYiBO0EAAAAzQYC7gQAAADNBgjvBAAAAM0GCPQEAACmCc0GIhPlBAAArAkAMOYEAADIAQAQ5wQAAKwJADDoBAEA3gcAIesEQAD2BwAh7ARAAPYHACH4BAEA3gcAIfwEAQDrBwAhhAUBAOsHACGEBgEA6wcAIYUGAQDrBwAhhgYBAOsHACGHBgEA9QcAIYgGAQDrBwAhiQYBAPUHACGKBgEA6wcAIc8GAACtCc8GItAGIAC0CAAh0QYgALQIACEHDAAA4QcAIE8AAK8JACBQAACvCQAg7QQAAADPBgLuBAAAAM8GCO8EAAAAzwYI9AQAAK4JzwYiBwwAAOEHACBPAACvCQAgUAAArwkAIO0EAAAAzwYC7gQAAADPBgjvBAAAAM8GCPQEAACuCc8GIgTtBAAAAM8GAu4EAAAAzwYI7wQAAADPBgj0BAAArwnPBiIKAQAA6AcAIOUEAACwCQAw5gQAAKYBABDnBAAAsAkAMOgEAQC7CAAh6wRAAOcHACH4BAEAuwgAIfoFAQCGCAAh-wVAAOcHACH8BUAAiAgAIRcaAADECAAgGwAAtAkAIBwAALUJACDlBAAAsQkAMOYEAABQABDnBAAAsQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAALIJ0QUinwUBALsIACG5BQEAhwgAIcwFAQC7CAAhzQUBAIYIACHOBRAA4wgAIc8FAQCGCAAh0QUBAIcIACHSBQEAhwgAIdMFAQCHCAAh1AUBALMJACHVBUAAiAgAIdYFQACICAAhBO0EAAAA0QUC7gQAAADRBQjvBAAAANEFCPQEAADJCNEFIgjtBAEAAAAB7gQBAAAABe8EAQAAAAXwBAEAAAAB8QQBAAAAAfIEAQAAAAHzBAEAAAAB9AQBALYJACERGgAAxAgAIB0AAOQIACDlBAAA4AgAMOYEAABOABDnBAAA4AgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIYoFAADiCPkFIp8FAQC7CAAhuQUBAIcIACHOBRAA4wgAIc8FAQCGCAAh9wUAAOEI9wUi-QUAALwIACDaBgAATgAg2wYAAE4AICQhAACQCAAgJwAAkQgAICgAAPMHACAzAACMCAAgNAAAjQgAIDUAAI4IACA2AACPCAAgNwAAkggAIDgAAJMIACA5AACUCAAgOgAAlQgAIDsAAJYIACA8AACXCAAg5QQAAIUIADDmBAAAUgAQ5wQAAIUIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhgAUBAIYIACGBBQEAhwgAIYIFAQCHCAAhgwVAAIgIACGEBQEAhwgAIYUFAQCHCAAhhgUBAIcIACGIBQAAiQiIBSKKBQAAigiKBSKLBUAAiAgAIYwFQACICAAhjQVAAIgIACGOBQIAiwgAIdoGAABSACDbBgAAUgAgCO0EAQAAAAHuBAEAAAAF7wQBAAAABfAEAQAAAAHxBAEAAAAB8gQBAAAAAfMEAQAAAAH0BAEAtgkAIR8BAAC1CQAgEwAAvQkAIBsAALkJACAdAADkCAAgHgAAugkAICEAALsJACAiAAC8CQAgJwAAkQgAICgAAPMHACDlBAAAtwkAMOYEAABMABDnBAAAtwkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGKBQAAuAmQBiKCBhAA4wgAIYsGAQCGCAAhjAYBAIYIACGNBgEAhggAIY4GAQCGCAAhkAYQAOMIACGRBhAA4wgAIZIGEADjCAAhkwYQAOMIACGUBgEAhwgAIZUGAQCHCAAhlgZAAIgIACGXBkAAiAgAIQTtBAAAAJAGAu4EAAAAkAYI7wQAAACQBgj0BAAA7AiQBiIRGgAAxAgAIB0AAOQIACDlBAAA4AgAMOYEAABOABDnBAAA4AgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIYoFAADiCPkFIp8FAQC7CAAhuQUBAIcIACHOBRAA4wgAIc8FAQCGCAAh9wUAAOEI9wUi-QUAALwIACDaBgAATgAg2wYAAE4AIBUaAADECAAg5QQAAMIIADDmBAAAVAAQ5wQAAMIIADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYoFAADDCMcFIp8FAQC7CAAhwgUBAIcIACHDBQEAhwgAIcQFAQCHCAAhxQUBAIcIACHHBUAAiAgAIcgFQACICAAhyQVAAIgIACHKBQEAhwgAIcsFAQCHCAAh2gYAAFQAINsGAABUACASAQAAtQkAIBoAAMQIACAgAADWCQAg5QQAANUJADDmBAAAVwAQ5wQAANUJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH4BAEAswkAIf8EIADxBwAhnwUBALsIACH8BUAA5wcAIYIGEADjCAAhrAYBALsIACGtBgEAhggAIdoGAABXACDbBgAAVwAgFBoAAMQIACDlBAAA6AgAMOYEAABfABDnBAAA6AgAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGEBQEAhggAIZ8FAQC7CAAhhAYBAIYIACGFBgEAhggAIYYGAQCGCAAhhwYBAIYIACGIBgEAhggAIYkGAQCGCAAhigYBAIcIACHaBgAAXwAg2wYAAF8AIAP5BAAAYQAg-gQAAGEAIPsEAABhACAUAQAA6AcAIOUEAAC-CQAw5gQAAJwBABDnBAAAvgkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhmwUAAL8JmgYi4wUBAIYIACGYBgEAhggAIZsGAADACZsGIp0GAADBCZ0GIp4GAQCGCAAhnwYAALwIACCgBiAA8QcAIaEGQACICAAhogZAAIgIACGjBkAAiAgAIaQGAQCHCAAhBO0EAAAAmgYC7gQAAACaBgjvBAAAAJoGCPQEAAD2CJoGIgTtBAAAAJsGAu4EAAAAmwYI7wQAAACbBgj0BAAA9AibBiIE7QQAAACdBgLuBAAAAJ0GCO8EAAAAnQYI9AQAAPIInQYiEgEAALUJACAIAADDCbkGIuUEAADCCQAw5gQAAJMBABDnBAAAwgkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_AQBAIYIACH_BCAAxQkAIYAFAQCGCAAhhAUBAIcIACGKBQAAxAm6BiKVBgEAhwgAIZgGAQCGCAAhtwYBAIYIACG6BkAAiAgAIQTtBAAAALkGAu4EAAAAuQYI7wQAAAC5Bgj0BAAAkQm5BiIE7QQAAAC6BgLuBAAAALoGCO8EAAAAugYI9AQAAI8JugYiAu0EIAAAAAH0BCAAtggAIRQBAADoBwAg5QQAAMYJADDmBAAAkAEAEOcEAADGCQAw6AQBALsIACHrBEAAiAgAIewEQACICAAh-AQBALsIACH8BAEAhggAIYQFAQCGCAAhhAYBAIYIACGFBgEAhggAIYYGAQCGCAAhhwYBAIcIACGIBgEAhggAIYkGAQCHCAAhigYBAIYIACHPBgAAxwnPBiLQBiAAxQkAIdEGIADFCQAhBO0EAAAAzwYC7gQAAADPBgjvBAAAAM8GCPQEAACvCc8GIhMRAADNCQAgIwAAywkAICYAAMoJACApAADMCQAg5QQAAMgJADDmBAAAdAAQ5wQAAMgJADDoBAEAuwgAIesEQADnBwAhjwUBALsIACGQBQEAuwgAIZEFAQCzCQAhkgUBALsIACGTBQIA_QgAIZQFEACJCQAhlgUAAMkJlgUjlwUCAIsIACGYBQIAiwgAIZkFAgCLCAAhBO0EAAAAlgUD7gQAAACWBQnvBAAAAJYFCfQEAACeCJYFIxoFAAC1CQAgEwAA3QkAIBgAANsJACAZAADcCQAgGgAA0AkAICoAAJEIACDlBAAA2AkAMOYEAABGABDnBAAA2AkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAANoJnQUimwUAANkJmwUinQUBALsIACGeBQEAswkAIZ8FAQCzCQAhoAUBAIcIACGhBQEAhwgAIaIFAQCHCAAhowUBAIcIACGkBQEAhwgAIaUFAQCzCQAh2gYAAEYAINsGAABGACATEQAAzQkAIBgAANsJACAtAACRCAAgLgAA3QkAIC8AAN0JACDlBAAA3wkAMOYEAABBABDnBAAA3wkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGdBQEAuwgAIaUGAgD9CAAhpgYCAP0IACGnBgIA_QgAIdoGAABBACDbBgAAQQAgExEAAM0JACAYAADbCQAgLQAAkQgAIC4AAN0JACAvAADdCQAg5QQAAN8JADDmBAAAQQAQ5wQAAN8JADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhnQUBALsIACGlBgIA_QgAIaYGAgD9CAAhpwYCAP0IACHaBgAAQQAg2wYAAEEAIB0JAADjCQAgFwAA8gcAIDAAAN0JACAxAACaCQAgMgAAvQkAIOUEAADnCQAw5gQAAC0AEOcEAADnCQAw6AQBALsIACHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYUFAQCGCAAhhgUBAIYIACGKBQAA6AniBSKwBQEAhwgAIdcFAQCGCAAh2AUBAIcIACHZBQEAhwgAIdoFAQCHCAAh2wUQAIkJACHcBRAA4wgAId0FEACJCQAh3gUCAP0IACHfBQIA_QgAIeAFAgD9CAAh2gYAAC0AINsGAAAtACAcGgAA0AkAICMAAMsJACAkAADRCQAgJQAAtQkAICYAANIJACDlBAAAzgkAMOYEAABlABDnBAAAzgkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhjwUBALMJACGQBQEAuwgAIZMFAgD9CAAhmwUAAM8JqQUinwUBALMJACGiBQEAhwgAIaMFAQCHCAAhpAUBAIcIACGmBQEAswkAIacFAQCzCQAhqQUCAP0IACGqBQIA_QgAIasFAgCLCAAhrAUCAIsIACGtBQEAhwgAIa4FAQCHCAAhBO0EAAAAqQUC7gQAAACpBQjvBAAAAKkFCPQEAACuCKkFIiEBAAC1CQAgEwAAvQkAIBsAALkJACAdAADkCAAgHgAAugkAICEAALsJACAiAAC8CQAgJwAAkQgAICgAAPMHACDlBAAAtwkAMOYEAABMABDnBAAAtwkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGKBQAAuAmQBiKCBhAA4wgAIYsGAQCGCAAhjAYBAIYIACGNBgEAhggAIY4GAQCGCAAhkAYQAOMIACGRBhAA4wgAIZIGEADjCAAhkwYQAOMIACGUBgEAhwgAIZUGAQCHCAAhlgZAAIgIACGXBkAAiAgAIdoGAABMACDbBgAATAAgGREAAM0JACAaAADECAAgJwAAkQgAIDwBAIYIACHlBAAA0wkAMOYEAABhABDnBAAA0wkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGTBQIA_QgAIZ8FAQC7CAAhuQUBAIcIACHXBQEAhggAIf0FAQCGCAAh_gUBAIYIACH_BQEAhggAIYAGAQCGCAAhgQYQAOMIACGCBhAA4wgAIYMGEADjCAAh2gYAAGEAINsGAABhACAaBQAAtQkAIBMAAN0JACAYAADbCQAgGQAA3AkAIBoAANAJACAqAACRCAAg5QQAANgJADDmBAAARgAQ5wQAANgJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYoFAADaCZ0FIpsFAADZCZsFIp0FAQC7CAAhngUBALMJACGfBQEAswkAIaAFAQCHCAAhoQUBAIcIACGiBQEAhwgAIaMFAQCHCAAhpAUBAIcIACGlBQEAswkAIdoGAABGACDbBgAARgAgFxEAAM0JACAaAADECAAgJwAAkQgAIDwBAIYIACHlBAAA0wkAMOYEAABhABDnBAAA0wkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGTBQIA_QgAIZ8FAQC7CAAhuQUBAIcIACHXBQEAhggAIf0FAQCGCAAh_gUBAIYIACH_BQEAhggAIYAGAQCGCAAhgQYQAOMIACGCBhAA4wgAIYMGEADjCAAhA_gEAQAAAAGfBQEAAAABrAYBAAAAARABAAC1CQAgGgAAxAgAICAAANYJACDlBAAA1QkAMOYEAABXABDnBAAA1QkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGfBQEAuwgAIfwFQADnBwAhggYQAOMIACGsBgEAuwgAIa0GAQCGCAAhGB8AAJAIACDlBAAAhwkAMOYEAADzAgAQ5wQAAIcJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf0EAQCGCAAh_wQgAPEHACGKBQAAigm3BiKbBQAAiAmvBiK5BQEAhwgAIb4FEADjCAAh-wVAAIgIACGvBhAAiQkAIbAGEACJCQAhsQYCAIsIACGyBgIAiwgAIbMGAgCLCAAhtAZAAIgIACG1BiAA8QcAIdoGAADzAgAg2wYAAPMCACACmwUAAACbBQKfBQEAAAABGAUAALUJACATAADdCQAgGAAA2wkAIBkAANwJACAaAADQCQAgKgAAkQgAIOUEAADYCQAw5gQAAEYAEOcEAADYCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAA2gmdBSKbBQAA2QmbBSKdBQEAuwgAIZ4FAQCzCQAhnwUBALMJACGgBQEAhwgAIaEFAQCHCAAhogUBAIcIACGjBQEAhwgAIaQFAQCHCAAhpQUBALMJACEE7QQAAACbBQLuBAAAAJsFCO8EAAAAmwUI9AQAAKoImwUiBO0EAAAAnQUC7gQAAACdBQjvBAAAAJ0FCPQEAACoCJ0FIg8XAADyBwAgKwAA8wcAICwAAPMHACDlBAAA8AcAMOYEAABKABDnBAAA8AcAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_QQBAIYIACH-BCAA8QcAIf8EIADxBwAh2gYAAEoAINsGAABKACAPFwAA8gcAICsAAPMHACAsAADzBwAg5QQAAPAHADDmBAAASgAQ5wQAAPAHADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf0EAQCGCAAh_gQgAPEHACH_BCAA8QcAIdoGAABKACDbBgAASgAgA_kEAAB0ACD6BAAAdAAg-wQAAHQAIAKSBQEAAAABnQUBAAAAARERAADNCQAgGAAA2wkAIC0AAJEIACAuAADdCQAgLwAA3QkAIOUEAADfCQAw5gQAAEEAEOcEAADfCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGSBQEAuwgAIZ0FAQC7CAAhpQYCAP0IACGmBgIA_QgAIacGAgD9CAAhAukEAQAAAAHqBAEAAAABCgkAAOMJACAUAADiCQAg5QQAAOEJADDmBAAANQAQ5wQAAOEJADDoBAEAuwgAIekEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAhCwEAAOgHACATAADpBwAg5QQAAOYHADDmBAAAjgEAEOcEAADmBwAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACHaBgAAjgEAINsGAACOAQAgIQsAAOwJACAPAADtCQAgEAAA7gkAIBEAAO8JACASAACSCAAgFQAA6QcAIBYAAPAJACDlBAAA6gkAMOYEAAAfABDnBAAA6gkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGFBQEAhggAIYYFAQCGCAAhigUAAOsJ8AUirwUBALMJACG5BQEAhggAIdwFEADjCAAh3QUQAIkJACHsBQEAswkAIe0FAQCGCAAh7gUBAIYIACHwBSAA8QcAIfEFIADxBwAh8gUgAPEHACHzBQEAhwgAIfQFAQCHCAAh9QVAAIgIACHaBgAAHwAg2wYAAB8AIALqBAEAAAAB-AQBAAAAARABAADoBwAgCQAA4wkAIOUEAADlCQAw5gQAADEAEOcEAADlCQAw6AQBALsIACHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH4BAEAuwgAIYoFAADmCecFIuIFAgD9CAAh4wUBAIcIACHkBQEAhggAIeUFIADxBwAh5wUCAIsIACEE7QQAAADnBQLuBAAAAOcFCO8EAAAA5wUI9AQAANMI5wUiGwkAAOMJACAXAADyBwAgMAAA3QkAIDEAAJoJACAyAAC9CQAg5QQAAOcJADDmBAAALQAQ5wQAAOcJADDoBAEAuwgAIeoEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhhQUBAIYIACGGBQEAhggAIYoFAADoCeIFIrAFAQCHCAAh1wUBAIYIACHYBQEAhwgAIdkFAQCHCAAh2gUBAIcIACHbBRAAiQkAIdwFEADjCAAh3QUQAIkJACHeBQIA_QgAId8FAgD9CAAh4AUCAP0IACEE7QQAAADiBQLuBAAAAOIFCO8EAAAA4gUI9AQAAM8I4gUiDwkAAOMJACDlBAAA6QkAMOYEAAApABDnBAAA6QkAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGGBQEAhggAIbEFAgD9CAAh6AUBAIYIACHpBQEAhwgAIeoFAQCHCAAh6wUgAPEHACEfCwAA7AkAIA8AAO0JACAQAADuCQAgEQAA7wkAIBIAAJIIACAVAADpBwAgFgAA8AkAIOUEAADqCQAw5gQAAB8AEOcEAADqCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH_BCAA8QcAIYUFAQCGCAAhhgUBAIYIACGKBQAA6wnwBSKvBQEAswkAIbkFAQCGCAAh3AUQAOMIACHdBRAAiQkAIewFAQCzCQAh7QUBAIYIACHuBQEAhggAIfAFIADxBwAh8QUgAPEHACHyBSAA8QcAIfMFAQCHCAAh9AUBAIcIACH1BUAAiAgAIQTtBAAAAPAFAu4EAAAA8AUI7wQAAADwBQj0BAAA2AjwBSIRCAAA9gkAIA0AAPcJACAOAAChCQAg5QQAAPQJADDmBAAACQAQ5wQAAPQJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADFCQAhsgUgAPEHACG5BQEAhwgAIboFAQCzCQAhvAUAAPUJvAUi2gYAAAkAINsGAAAJACAWDgAAoQkAIOUEAACfCQAw5gQAACUAEOcEAACfCQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACGKBQAAoAnFBiK5BQEAhwgAIeoFAQCGCAAh7QUBAIYIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIA_QgAIcAGAQCGCAAhwQYBAIcIACHCBgEAhwgAIcMGAQCHCAAh2gYAACUAINsGAAAlACAD-QQAACkAIPoEAAApACD7BAAAKQAgA_kEAAAtACD6BAAALQAg-wQAAC0AIAP5BAAAEQAg-gQAABEAIPsEAAARACACrwUBAAAAAbAFAQAAAAEKCwAA8wkAIA0AALwIACDlBAAA8gkAMOYEAAAbABDnBAAA8gkAMOgEAQC7CAAhrwUBALsIACGwBQEAhggAIbEFAgD9CAAhsgUgAPEHACERCAAA9gkAIA0AAPcJACAOAAChCQAg5QQAAPQJADDmBAAACQAQ5wQAAPQJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADFCQAhsgUgAPEHACG5BQEAhwgAIboFAQCzCQAhvAUAAPUJvAUi2gYAAAkAINsGAAAJACAPCAAA9gkAIA0AAPcJACAOAAChCQAg5QQAAPQJADDmBAAACQAQ5wQAAPQJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADFCQAhsgUgAPEHACG5BQEAhwgAIboFAQCzCQAhvAUAAPUJvAUiBO0EAAAAvAUC7gQAAAC8BQjvBAAAALwFCPQEAAC4CLwFIhsFAADoBwAgBgAA9gkAIAcAAJcIACAKAADwCQAgCwAA_QkAIOUEAAD7CQAw5gQAAAsAEOcEAAD7CQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_AQBAIYIACH_BCAA8QcAIYUFAQCHCAAhhgUBAIcIACGKBQAA_Am_BiK5BQEAhwgAIe0FAQCHCAAh8AUgAPEHACHzBQEAhwgAIfQFAQCHCAAhqgYCAIsIACG7BgEAuwgAIbwGAQCzCQAhvQYBAIcIACHaBgAACwAg2wYAAAsAIAP5BAAAGwAg-gQAABsAIPsEAAAbACAC6gQBAAAAAboFAQAAAAEJCAAA-gkAIAkAAOMJACDlBAAA-QkAMOYEAAARABDnBAAA-QkAMOgEAQC7CAAh6gQBALsIACH_BCAA8QcAIboFAQC7CAAhGwUAAOgHACAGAAD2CQAgBwAAlwgAIAoAAPAJACALAAD9CQAg5QQAAPsJADDmBAAACwAQ5wQAAPsJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIcIACGGBQEAhwgAIYoFAAD8Cb8GIrkFAQCHCAAh7QUBAIcIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIAiwgAIbsGAQC7CAAhvAYBALMJACG9BgEAhwgAIdoGAAALACDbBgAACwAgGQUAAOgHACAGAAD2CQAgBwAAlwgAIAoAAPAJACALAAD9CQAg5QQAAPsJADDmBAAACwAQ5wQAAPsJADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIcIACGGBQEAhwgAIYoFAAD8Cb8GIrkFAQCHCAAh7QUBAIcIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIAiwgAIbsGAQC7CAAhvAYBALMJACG9BgEAhwgAIQTtBAAAAL8GAu4EAAAAvwYI7wQAAAC_Bgj0BAAAlgm_BiID-QQAAAkAIPoEAAAJACD7BAAACQAgApIFAQAAAAG_BgEAAAABCwQAAIAKACARAADNCQAg5QQAAP8JADDmBAAABQAQ5wQAAP8JADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACGSBQEAuwgAIZMFAgD9CAAhvwYBALsIACEMAQAA6AcAIBMAAJoJACDlBAAAmQkAMOYEAAADABDnBAAAmQkAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhkwYQAOMIACHaBgAAAwAg2wYAAAMAIAAAAAHfBgEAAAABAd8GQAAAAAEFSQAAlhMAIEoAAJwTACDcBgAAlxMAIN0GAACbEwAg4gYAAK8HACAFSQAAlBMAIEoAAJkTACDcBgAAlRMAIN0GAACYEwAg4gYAACEAIANJAACWEwAg3AYAAJcTACDiBgAArwcAIANJAACUEwAg3AYAAJUTACDiBgAAIQAgAAAABUkAAI4TACBKAACSEwAg3AYAAI8TACDdBgAAkRMAIOIGAAD_BgAgC0kAAI8KADBKAACUCgAw3AYAAJAKADDdBgAAkQoAMN4GAACSCgAg3wYAAJMKADDgBgAAkwoAMOEGAACTCgAw4gYAAJMKADDjBgAAlQoAMOQGAACWCgAwBQkAAIkKACDoBAEAAAAB6gQBAAAAAesEQAAAAAHsBEAAAAABAgAAADcAIEkAAJoKACADAAAANwAgSQAAmgoAIEoAAJkKACABQgAAkBMAMAsJAADjCQAgFAAA4gkAIOUEAADhCQAw5gQAADUAEOcEAADhCQAw6AQBAAAAAekEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh1QYAAOAJACACAAAANwAgQgAAmQoAIAIAAACXCgAgQgAAmAoAIAjlBAAAlgoAMOYEAACXCgAQ5wQAAJYKADDoBAEAuwgAIekEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAhCOUEAACWCgAw5gQAAJcKABDnBAAAlgoAMOgEAQC7CAAh6QQBALsIACHqBAEAuwgAIesEQADnBwAh7ARAAOcHACEE6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACEFCQAAhwoAIOgEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAhBQkAAIkKACDoBAEAAAAB6gQBAAAAAesEQAAAAAHsBEAAAAABA0kAAI4TACDcBgAAjxMAIOIGAAD_BgAgBEkAAI8KADDcBgAAkAoAMN4GAACSCgAg4gYAAJMKADAXIQAApQ8AICcAAKYPACAoAACsCwAgMwAAoQ8AIDQAAKIPACA1AACjDwAgNgAApA8AIDcAAKcPACA4AACoDwAgOQAAqQ8AIDoAAKoPACA7AACrDwAgPAAArA8AIIEFAACtCwAgggUAAK0LACCDBQAArQsAIIQFAACtCwAghQUAAK0LACCGBQAArQsAIIsFAACtCwAgjAUAAK0LACCNBQAArQsAII4FAACtCwAgAAAAAAHfBiAAAAABC0kAAPUKADBKAAD6CgAw3AYAAPYKADDdBgAA9woAMN4GAAD4CgAg3wYAAPkKADDgBgAA-QoAMOEGAAD5CgAw4gYAAPkKADDjBgAA-woAMOQGAAD8CgAwC0kAAOoKADBKAADuCgAw3AYAAOsKADDdBgAA7AoAMN4GAADtCgAg3wYAAKoKADDgBgAAqgoAMOEGAACqCgAw4gYAAKoKADDjBgAA7woAMOQGAACtCgAwC0kAAKYKADBKAACrCgAw3AYAAKcKADDdBgAAqAoAMN4GAACpCgAg3wYAAKoKADDgBgAAqgoAMOEGAACqCgAw4gYAAKoKADDjBgAArAoAMOQGAACtCgAwEwUAAOcKACATAADoCgAgGAAA5QoAIBoAAOYKACAqAADpCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKdBQEAAAABnwUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpQUBAAAAAQIAAABIACBJAADkCgAgAwAAAEgAIEkAAOQKACBKAACzCgAgAUIAAI0TADAZBQAAtQkAIBMAAN0JACAYAADbCQAgGQAA3AkAIBoAANAJACAqAACRCAAg5QQAANgJADDmBAAARgAQ5wQAANgJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAANoJnQUimwUAANkJmwUinQUBALsIACGeBQEAswkAIZ8FAQCzCQAhoAUBAIcIACGhBQEAhwgAIaIFAQCHCAAhowUBAIcIACGkBQEAAAABpQUBALMJACHTBgAA1wkAIAIAAABIACBCAACzCgAgAgAAAK4KACBCAACvCgAgEuUEAACtCgAw5gQAAK4KABDnBAAArQoAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAANoJnQUimwUAANkJmwUinQUBALsIACGeBQEAswkAIZ8FAQCzCQAhoAUBAIcIACGhBQEAhwgAIaIFAQCHCAAhowUBAIcIACGkBQEAhwgAIaUFAQCzCQAhEuUEAACtCgAw5gQAAK4KABDnBAAArQoAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhigUAANoJnQUimwUAANkJmwUinQUBALsIACGeBQEAswkAIZ8FAQCzCQAhoAUBAIcIACGhBQEAhwgAIaIFAQCHCAAhowUBAIcIACGkBQEAhwgAIaUFAQCzCQAhDugEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAALEKnQUimwUAALAKmwUinQUBAIQKACGfBQEAsgoAIaAFAQCyCgAhoQUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGlBQEAsgoAIQHfBgAAAJsFAgHfBgAAAJ0FAgHfBgEAAAABEwUAALYKACATAAC3CgAgGAAAtAoAIBoAALUKACAqAAC4CgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ8FAQCyCgAhoAUBALIKACGhBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaUFAQCyCgAhBUkAAN0SACBKAACLEwAg3AYAAN4SACDdBgAAihMAIOIGAACXBwAgB0kAANsSACBKAACIEwAg3AYAANwSACDdBgAAhxMAIOAGAABMACDhBgAATAAg4gYAAKEBACAHSQAA2RIAIEoAAIUTACDcBgAA2hIAIN0GAACEEwAg4AYAAFIAIOEGAABSACDiBgAA_wYAIAtJAADQCgAwSgAA1QoAMNwGAADRCgAw3QYAANIKADDeBgAA0woAIN8GAADUCgAw4AYAANQKADDhBgAA1AoAMOIGAADUCgAw4wYAANYKADDkBgAA1woAMAtJAAC5CgAwSgAAvgoAMNwGAAC6CgAw3QYAALsKADDeBgAAvAoAIN8GAAC9CgAw4AYAAL0KADDhBgAAvQoAMOIGAAC9CgAw4wYAAL8KADDkBgAAwAoAMBcaAADNCgAgIwAAzAoAICQAAM4KACAlAADPCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZAFAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAECAAAAZwAgSQAAywoAIAMAAABnACBJAADLCgAgSgAAxgoAIAFCAACDEwAwHBoAANAJACAjAADLCQAgJAAA0QkAICUAALUJACAmAADSCQAg5QQAAM4JADDmBAAAZQAQ5wQAAM4JADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhjwUBALMJACGQBQEAuwgAIZMFAgD9CAAhmwUAAM8JqQUinwUBALMJACGiBQEAhwgAIaMFAQCHCAAhpAUBAAAAAaYFAQCzCQAhpwUBALMJACGpBQIA_QgAIaoFAgD9CAAhqwUCAIsIACGsBQIAiwgAIa0FAQCHCAAhrgUBAIcIACECAAAAZwAgQgAAxgoAIAIAAADBCgAgQgAAwgoAIBflBAAAwAoAMOYEAADBCgAQ5wQAAMAKADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIY8FAQCzCQAhkAUBALsIACGTBQIA_QgAIZsFAADPCakFIp8FAQCzCQAhogUBAIcIACGjBQEAhwgAIaQFAQCHCAAhpgUBALMJACGnBQEAswkAIakFAgD9CAAhqgUCAP0IACGrBQIAiwgAIawFAgCLCAAhrQUBAIcIACGuBQEAhwgAIRflBAAAwAoAMOYEAADBCgAQ5wQAAMAKADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIY8FAQCzCQAhkAUBALsIACGTBQIA_QgAIZsFAADPCakFIp8FAQCzCQAhogUBAIcIACGjBQEAhwgAIaQFAQCHCAAhpgUBALMJACGnBQEAswkAIakFAgD9CAAhqgUCAP0IACGrBQIAiwgAIawFAgCLCAAhrQUBAIcIACGuBQEAhwgAIRPoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZAFAQCECgAhkwUCAMQKACGbBQAAwwqpBSKfBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaYFAQCyCgAhpwUBALIKACGpBQIAxAoAIaoFAgDECgAhqwUCAMUKACGsBQIAxQoAIa0FAQCyCgAhrgUBALIKACEB3wYAAACpBQIF3wYCAAAAAeUGAgAAAAHmBgIAAAAB5wYCAAAAAegGAgAAAAEF3wYCAAAAAeUGAgAAAAHmBgIAAAAB5wYCAAAAAegGAgAAAAEXGgAAyAoAICMAAMcKACAkAADJCgAgJQAAygoAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhkAUBAIQKACGTBQIAxAoAIZsFAADDCqkFIp8FAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpgUBALIKACGnBQEAsgoAIakFAgDECgAhqgUCAMQKACGrBQIAxQoAIawFAgDFCgAhrQUBALIKACGuBQEAsgoAIQVJAAD1EgAgSgAAgRMAINwGAAD2EgAg3QYAAIATACDiBgAAQwAgB0kAAPMSACBKAAD-EgAg3AYAAPQSACDdBgAA_RIAIOAGAABMACDhBgAATAAg4gYAAKEBACAHSQAA8RIAIEoAAPsSACDcBgAA8hIAIN0GAAD6EgAg4AYAAGEAIOEGAABhACDiBgAAYwAgB0kAAO8SACBKAAD4EgAg3AYAAPASACDdBgAA9xIAIOAGAABSACDhBgAAUgAg4gYAAP8GACAXGgAAzQoAICMAAMwKACAkAADOCgAgJQAAzwoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGQBQEAAAABkwUCAAAAAZsFAAAAqQUCnwUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaYFAQAAAAGnBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABA0kAAPUSACDcBgAA9hIAIOIGAABDACADSQAA8xIAINwGAAD0EgAg4gYAAKEBACADSQAA8RIAINwGAADyEgAg4gYAAGMAIANJAADvEgAg3AYAAPASACDiBgAA_wYAIA4RAADjCgAgIwAA4QoAICkAAOIKACDoBAEAAAAB6wRAAAAAAZAFAQAAAAGRBQEAAAABkgUBAAAAAZMFAgAAAAGUBRAAAAABlgUAAACWBQOXBQIAAAABmAUCAAAAAZkFAgAAAAECAAAAdgAgSQAA4AoAIAMAAAB2ACBJAADgCgAgSgAA3AoAIAFCAADuEgAwExEAAM0JACAjAADLCQAgJgAAygkAICkAAMwJACDlBAAAyAkAMOYEAAB0ABDnBAAAyAkAMOgEAQAAAAHrBEAA5wcAIY8FAQC7CAAhkAUBALsIACGRBQEAswkAIZIFAQC7CAAhkwUCAP0IACGUBRAAiQkAIZYFAADJCZYFI5cFAgCLCAAhmAUCAIsIACGZBQIAiwgAIQIAAAB2ACBCAADcCgAgAgAAANgKACBCAADZCgAgD-UEAADXCgAw5gQAANgKABDnBAAA1woAMOgEAQC7CAAh6wRAAOcHACGPBQEAuwgAIZAFAQC7CAAhkQUBALMJACGSBQEAuwgAIZMFAgD9CAAhlAUQAIkJACGWBQAAyQmWBSOXBQIAiwgAIZgFAgCLCAAhmQUCAIsIACEP5QQAANcKADDmBAAA2AoAEOcEAADXCgAw6AQBALsIACHrBEAA5wcAIY8FAQC7CAAhkAUBALsIACGRBQEAswkAIZIFAQC7CAAhkwUCAP0IACGUBRAAiQkAIZYFAADJCZYFI5cFAgCLCAAhmAUCAIsIACGZBQIAiwgAIQvoBAEAhAoAIesEQACFCgAhkAUBAIQKACGRBQEAsgoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQXfBhAAAAAB5QYQAAAAAeYGEAAAAAHnBhAAAAAB6AYQAAAAAQHfBgAAAJYFAw4RAADfCgAgIwAA3QoAICkAAN4KACDoBAEAhAoAIesEQACFCgAhkAUBAIQKACGRBQEAsgoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQVJAADjEgAgSgAA7BIAINwGAADkEgAg3QYAAOsSACDiBgAAQwAgB0kAAOESACBKAADpEgAg3AYAAOISACDdBgAA6BIAIOAGAABBACDhBgAAQQAg4gYAAEMAIAVJAADfEgAgSgAA5hIAINwGAADgEgAg3QYAAOUSACDiBgAALwAgDhEAAOMKACAjAADhCgAgKQAA4goAIOgEAQAAAAHrBEAAAAABkAUBAAAAAZEFAQAAAAGSBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAAQNJAADjEgAg3AYAAOQSACDiBgAAQwAgA0kAAOESACDcBgAA4hIAIOIGAABDACADSQAA3xIAINwGAADgEgAg4gYAAC8AIBMFAADnCgAgEwAA6AoAIBgAAOUKACAaAADmCgAgKgAA6QoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaUFAQAAAAEDSQAA3RIAINwGAADeEgAg4gYAAJcHACADSQAA2xIAINwGAADcEgAg4gYAAKEBACADSQAA2RIAINwGAADaEgAg4gYAAP8GACAESQAA0AoAMNwGAADRCgAw3gYAANMKACDiBgAA1AoAMARJAAC5CgAw3AYAALoKADDeBgAAvAoAIOIGAAC9CgAwEwUAAOcKACATAADoCgAgGQAA9AoAIBoAAOYKACAqAADpCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKeBQEAAAABnwUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpQUBAAAAAQIAAABIACBJAADzCgAgAwAAAEgAIEkAAPMKACBKAADxCgAgAUIAANgSADACAAAASAAgQgAA8QoAIAIAAACuCgAgQgAA8AoAIA7oBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACxCp0FIpsFAACwCpsFIp4FAQCyCgAhnwUBALIKACGgBQEAsgoAIaEFAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpQUBALIKACETBQAAtgoAIBMAALcKACAZAADyCgAgGgAAtQoAICoAALgKACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACxCp0FIpsFAACwCpsFIp4FAQCyCgAhnwUBALIKACGgBQEAsgoAIaEFAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpQUBALIKACEHSQAA0xIAIEoAANYSACDcBgAA1BIAIN0GAADVEgAg4AYAAEoAIOEGAABKACDiBgAAlwcAIBMFAADnCgAgEwAA6AoAIBkAAPQKACAaAADmCgAgKgAA6QoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaUFAQAAAAEDSQAA0xIAINwGAADUEgAg4gYAAJcHACAMEQAApAsAIC0AAKULACAuAACmCwAgLwAApwsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGSBQEAAAABpQYCAAAAAaYGAgAAAAGnBgIAAAABAgAAAEMAIEkAAKMLACADAAAAQwAgSQAAowsAIEoAAP8KACABQgAA0hIAMBIRAADNCQAgGAAA2wkAIC0AAJEIACAuAADdCQAgLwAA3QkAIOUEAADfCQAw5gQAAEEAEOcEAADfCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhnQUBALsIACGlBgIA_QgAIaYGAgD9CAAhpwYCAP0IACHUBgAA3gkAIAIAAABDACBCAAD_CgAgAgAAAP0KACBCAAD-CgAgDOUEAAD8CgAw5gQAAP0KABDnBAAA_AoAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGdBQEAuwgAIaUGAgD9CAAhpgYCAP0IACGnBgIA_QgAIQzlBAAA_AoAMOYEAAD9CgAQ5wQAAPwKADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhnQUBALsIACGlBgIA_QgAIaYGAgD9CAAhpwYCAP0IACEI6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIaUGAgDECgAhpgYCAMQKACGnBgIAxAoAIQwRAACACwAgLQAAgQsAIC4AAIILACAvAACDCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIaUGAgDECgAhpgYCAMQKACGnBgIAxAoAIQVJAADAEgAgSgAA0BIAINwGAADBEgAg3QYAAM8SACDiBgAALwAgC0kAAJgLADBKAACcCwAw3AYAAJkLADDdBgAAmgsAMN4GAACbCwAg3wYAAL0KADDgBgAAvQoAMOEGAAC9CgAw4gYAAL0KADDjBgAAnQsAMOQGAADACgAwC0kAAI8LADBKAACTCwAw3AYAAJALADDdBgAAkQsAMN4GAACSCwAg3wYAANQKADDgBgAA1AoAMOEGAADUCgAw4gYAANQKADDjBgAAlAsAMOQGAADXCgAwC0kAAIQLADBKAACICwAw3AYAAIULADDdBgAAhgsAMN4GAACHCwAg3wYAANQKADDgBgAA1AoAMOEGAADUCgAw4gYAANQKADDjBgAAiQsAMOQGAADXCgAwDhEAAOMKACAjAADhCgAgJgAAjgsAIOgEAQAAAAHrBEAAAAABjwUBAAAAAZAFAQAAAAGSBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAAQIAAAB2ACBJAACNCwAgAwAAAHYAIEkAAI0LACBKAACLCwAgAUIAAM4SADACAAAAdgAgQgAAiwsAIAIAAADYCgAgQgAAigsAIAvoBAEAhAoAIesEQACFCgAhjwUBAIQKACGQBQEAhAoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQ4RAADfCgAgIwAA3QoAICYAAIwLACDoBAEAhAoAIesEQACFCgAhjwUBAIQKACGQBQEAhAoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQVJAADJEgAgSgAAzBIAINwGAADKEgAg3QYAAMsSACDiBgAASAAgDhEAAOMKACAjAADhCgAgJgAAjgsAIOgEAQAAAAHrBEAAAAABjwUBAAAAAZAFAQAAAAGSBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAAQNJAADJEgAg3AYAAMoSACDiBgAASAAgDhEAAOMKACAmAACOCwAgKQAA4goAIOgEAQAAAAHrBEAAAAABjwUBAAAAAZEFAQAAAAGSBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAAQIAAAB2ACBJAACXCwAgAwAAAHYAIEkAAJcLACBKAACWCwAgAUIAAMgSADACAAAAdgAgQgAAlgsAIAIAAADYCgAgQgAAlQsAIAvoBAEAhAoAIesEQACFCgAhjwUBAIQKACGRBQEAsgoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQ4RAADfCgAgJgAAjAsAICkAAN4KACDoBAEAhAoAIesEQACFCgAhjwUBAIQKACGRBQEAsgoAIZIFAQCECgAhkwUCAMQKACGUBRAA2goAIZYFAADbCpYFI5cFAgDFCgAhmAUCAMUKACGZBQIAxQoAIQ4RAADjCgAgJgAAjgsAICkAAOIKACDoBAEAAAAB6wRAAAAAAY8FAQAAAAGRBQEAAAABkgUBAAAAAZMFAgAAAAGUBRAAAAABlgUAAACWBQOXBQIAAAABmAUCAAAAAZkFAgAAAAEXGgAAzQoAICQAAM4KACAlAADPCgAgJgAAogsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkwUCAAAAAZsFAAAAqQUCnwUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaYFAQAAAAGnBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABAgAAAGcAIEkAAKELACADAAAAZwAgSQAAoQsAIEoAAJ8LACABQgAAxxIAMAIAAABnACBCAACfCwAgAgAAAMEKACBCAACeCwAgE-gEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhjwUBALIKACGTBQIAxAoAIZsFAADDCqkFIp8FAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpgUBALIKACGnBQEAsgoAIakFAgDECgAhqgUCAMQKACGrBQIAxQoAIawFAgDFCgAhrQUBALIKACGuBQEAsgoAIRcaAADICgAgJAAAyQoAICUAAMoKACAmAACgCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGPBQEAsgoAIZMFAgDECgAhmwUAAMMKqQUinwUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGmBQEAsgoAIacFAQCyCgAhqQUCAMQKACGqBQIAxAoAIasFAgDFCgAhrAUCAMUKACGtBQEAsgoAIa4FAQCyCgAhB0kAAMISACBKAADFEgAg3AYAAMMSACDdBgAAxBIAIOAGAABGACDhBgAARgAg4gYAAEgAIBcaAADNCgAgJAAAzgoAICUAAM8KACAmAACiCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAY8FAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAEDSQAAwhIAINwGAADDEgAg4gYAAEgAIAwRAACkCwAgLQAApQsAIC4AAKYLACAvAACnCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZIFAQAAAAGlBgIAAAABpgYCAAAAAacGAgAAAAEDSQAAwBIAINwGAADBEgAg4gYAAC8AIARJAACYCwAw3AYAAJkLADDeBgAAmwsAIOIGAAC9CgAwBEkAAI8LADDcBgAAkAsAMN4GAACSCwAg4gYAANQKADAESQAAhAsAMNwGAACFCwAw3gYAAIcLACDiBgAA1AoAMARJAAD1CgAw3AYAAPYKADDeBgAA-AoAIOIGAAD5CgAwBEkAAOoKADDcBgAA6woAMN4GAADtCgAg4gYAAKoKADAESQAApgoAMNwGAACnCgAw3gYAAKkKACDiBgAAqgoAMAAAAAAAAAAAAd8GQAAAAAEB3wYAAACIBQIB3wYAAACKBQIHSQAAgg8AIEoAAIUPACDcBgAAgw8AIN0GAACEDwAg4AYAAAMAIOEGAAADACDiBgAA_AEAIAdJAAD9DgAgSgAAgA8AINwGAAD-DgAg3QYAAP8OACDgBgAAjgEAIOEGAACOAQAg4gYAAK8HACALSQAA8A4AMEoAAPUOADDcBgAA8Q4AMN0GAADyDgAw3gYAAPMOACDfBgAA9A4AMOAGAAD0DgAw4QYAAPQOADDiBgAA9A4AMOMGAAD2DgAw5AYAAPcOADALSQAA4g4AMEoAAOcOADDcBgAA4w4AMN0GAADkDgAw3gYAAOUOACDfBgAA5g4AMOAGAADmDgAw4QYAAOYOADDiBgAA5g4AMOMGAADoDgAw5AYAAOkOADALSQAA1A4AMEoAANkOADDcBgAA1Q4AMN0GAADWDgAw3gYAANcOACDfBgAA2A4AMOAGAADYDgAw4QYAANgOADDiBgAA2A4AMOMGAADaDgAw5AYAANsOADALSQAAyw4AMEoAAM8OADDcBgAAzA4AMN0GAADNDgAw3gYAAM4OACDfBgAAvQoAMOAGAAC9CgAw4QYAAL0KADDiBgAAvQoAMOMGAADQDgAw5AYAAMAKADALSQAAwg4AMEoAAMYOADDcBgAAww4AMN0GAADEDgAw3gYAAMUOACDfBgAAqgoAMOAGAACqCgAw4QYAAKoKADDiBgAAqgoAMOMGAADHDgAw5AYAAK0KADALSQAAtw4AMEoAALsOADDcBgAAuA4AMN0GAAC5DgAw3gYAALoOACDfBgAAkAwAMOAGAACQDAAw4QYAAJAMADDiBgAAkAwAMOMGAAC8DgAw5AYAAJMMADALSQAAqA4AMEoAAK0OADDcBgAAqQ4AMN0GAACqDgAw3gYAAKsOACDfBgAArA4AMOAGAACsDgAw4QYAAKwOADDiBgAArA4AMOMGAACuDgAw5AYAAK8OADALSQAAxQ0AMEoAAMoNADDcBgAAxg0AMN0GAADHDQAw3gYAAMgNACDfBgAAyQ0AMOAGAADJDQAw4QYAAMkNADDiBgAAyQ0AMOMGAADLDQAw5AYAAMwNADALSQAAtA0AMEoAALkNADDcBgAAtQ0AMN0GAAC2DQAw3gYAALcNACDfBgAAuA0AMOAGAAC4DQAw4QYAALgNADDiBgAAuA0AMOMGAAC6DQAw5AYAALsNADALSQAAqA0AMEoAAK0NADDcBgAAqQ0AMN0GAACqDQAw3gYAAKsNACDfBgAArA0AMOAGAACsDQAw4QYAAKwNADDiBgAArA0AMOMGAACuDQAw5AYAAK8NADALSQAAwwsAMEoAAMgLADDcBgAAxAsAMN0GAADFCwAw3gYAAMYLACDfBgAAxwsAMOAGAADHCwAw4QYAAMcLADDiBgAAxwsAMOMGAADJCwAw5AYAAMoLADAUBgAApw0AIAcAAKMNACAKAACkDQAgCwAApQ0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAL8GArkFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAbwGAQAAAAG9BgEAAAABAgAAAA8AIEkAAKYNACADAAAADwAgSQAApg0AIEoAAM4LACABQgAAvxIAMBkFAADoBwAgBgAA9gkAIAcAAJcIACAKAADwCQAgCwAA_QkAIOUEAAD7CQAw5gQAAAsAEOcEAAD7CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH8BAEAAAAB_wQgAPEHACGFBQEAhwgAIYYFAQCHCAAhigUAAPwJvwYiuQUBAIcIACHtBQEAAAAB8AUgAPEHACHzBQEAhwgAIfQFAQCHCAAhqgYCAIsIACG7BgEAuwgAIbwGAQCzCQAhvQYBAIcIACECAAAADwAgQgAAzgsAIAIAAADLCwAgQgAAzAsAIBTlBAAAygsAMOYEAADLCwAQ5wQAAMoLADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIcIACGGBQEAhwgAIYoFAAD8Cb8GIrkFAQCHCAAh7QUBAIcIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIAiwgAIbsGAQC7CAAhvAYBALMJACG9BgEAhwgAIRTlBAAAygsAMOYEAADLCwAQ5wQAAMoLADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIcIACGGBQEAhwgAIYoFAAD8Cb8GIrkFAQCHCAAh7QUBAIcIACHwBSAA8QcAIfMFAQCHCAAh9AUBAIcIACGqBgIAiwgAIbsGAQC7CAAhvAYBALMJACG9BgEAhwgAIRDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBALIKACGGBQEAsgoAIYoFAADNC78GIrkFAQCyCgAh7QUBALIKACHwBSAAogoAIfMFAQCyCgAh9AUBALIKACGqBgIAxQoAIbwGAQCyCgAhvQYBALIKACEB3wYAAAC_BgIUBgAAzwsAIAcAANALACAKAADRCwAgCwAA0gsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhvAYBALIKACG9BgEAsgoAIQdJAACDEgAgSgAAvRIAINwGAACEEgAg3QYAALwSACDgBgAACwAg4QYAAAsAIOIGAAAPACALSQAAmA0AMEoAAJwNADDcBgAAmQ0AMN0GAACaDQAw3gYAAJsNACDfBgAAxwsAMOAGAADHCwAw4QYAAMcLADDiBgAAxwsAMOMGAACdDQAw5AYAAMoLADALSQAAjQ0AMEoAAJENADDcBgAAjg0AMN0GAACPDQAw3gYAAJANACDfBgAA-QsAMOAGAAD5CwAw4QYAAPkLADDiBgAA-QsAMOMGAACSDQAw5AYAAPwLADALSQAA0wsAMEoAANgLADDcBgAA1AsAMN0GAADVCwAw3gYAANYLACDfBgAA1wsAMOAGAADXCwAw4QYAANcLADDiBgAA1wsAMOMGAADZCwAw5AYAANoLADAKDQAAiw0AIA4AAIwNACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAbIFIAAAAAG5BQEAAAABvAUAAAC8BQICAAAAFgAgSQAAig0AIAMAAAAWACBJAACKDQAgSgAA3wsAIAFCAAC7EgAwDwgAAPYJACANAAD3CQAgDgAAoQkAIOUEAAD0CQAw5gQAAAkAEOcEAAD0CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH8BAEAAAAB_wQgAMUJACGyBSAA8QcAIbkFAQCHCAAhugUBALMJACG8BQAA9Qm8BSICAAAAFgAgQgAA3wsAIAIAAADbCwAgQgAA3AsAIAzlBAAA2gsAMOYEAADbCwAQ5wQAANoLADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADFCQAhsgUgAPEHACG5BQEAhwgAIboFAQCzCQAhvAUAAPUJvAUiDOUEAADaCwAw5gQAANsLABDnBAAA2gsAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAMUJACGyBSAA8QcAIbkFAQCHCAAhugUBALMJACG8BQAA9Qm8BSII6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAA3gsAIbIFIACiCgAhuQUBALIKACG8BQAA3Qu8BSIB3wYAAAC8BQIB3wYgAAAAAQoNAADgCwAgDgAA4QsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAN4LACGyBSAAogoAIbkFAQCyCgAhvAUAAN0LvAUiC0kAAP4MADBKAACDDQAw3AYAAP8MADDdBgAAgA0AMN4GAACBDQAg3wYAAIINADDgBgAAgg0AMOEGAACCDQAw4gYAAIINADDjBgAAhA0AMOQGAACFDQAwC0kAAOILADBKAADnCwAw3AYAAOMLADDdBgAA5AsAMN4GAADlCwAg3wYAAOYLADDgBgAA5gsAMOEGAADmCwAw4gYAAOYLADDjBgAA6AsAMOQGAADpCwAwGg8AAPgMACAQAAD5DAAgEQAA-gwAIBIAAPsMACAVAAD8DAAgFgAA_QwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAPAFArkFAQAAAAHcBRAAAAAB3QUQAAAAAewFAQAAAAHtBQEAAAAB7gUBAAAAAfAFIAAAAAHxBSAAAAAB8gUgAAAAAfMFAQAAAAH0BQEAAAAB9QVAAAAAAQIAAAAhACBJAAD3DAAgAwAAACEAIEkAAPcMACBKAADuCwAgAUIAALoSADAfCwAA7AkAIA8AAO0JACAQAADuCQAgEQAA7wkAIBIAAJIIACAVAADpBwAgFgAA8AkAIOUEAADqCQAw5gQAAB8AEOcEAADqCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIYIACGGBQEAhggAIYoFAADrCfAFIq8FAQCzCQAhuQUBAIYIACHcBRAA4wgAId0FEACJCQAh7AUBALMJACHtBQEAAAAB7gUBAIYIACHwBSAA8QcAIfEFIADxBwAh8gUgAPEHACHzBQEAhwgAIfQFAQCHCAAh9QVAAIgIACECAAAAIQAgQgAA7gsAIAIAAADqCwAgQgAA6wsAIBjlBAAA6QsAMOYEAADqCwAQ5wQAAOkLADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH8BAEAhggAIf8EIADxBwAhhQUBAIYIACGGBQEAhggAIYoFAADrCfAFIq8FAQCzCQAhuQUBAIYIACHcBRAA4wgAId0FEACJCQAh7AUBALMJACHtBQEAhggAIe4FAQCGCAAh8AUgAPEHACHxBSAA8QcAIfIFIADxBwAh8wUBAIcIACH0BQEAhwgAIfUFQACICAAhGOUEAADpCwAw5gQAAOoLABDnBAAA6QsAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfwEAQCGCAAh_wQgAPEHACGFBQEAhggAIYYFAQCGCAAhigUAAOsJ8AUirwUBALMJACG5BQEAhggAIdwFEADjCAAh3QUQAIkJACHsBQEAswkAIe0FAQCGCAAh7gUBAIYIACHwBSAA8QcAIfEFIADxBwAh8gUgAPEHACHzBQEAhwgAIfQFAQCHCAAh9QVAAIgIACEU6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSK5BQEAhAoAIdwFEADsCwAh3QUQANoKACHsBQEAsgoAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEF3wYQAAAAAeUGEAAAAAHmBhAAAAAB5wYQAAAAAegGEAAAAAEB3wYAAADwBQIaDwAA7wsAIBAAAPALACARAADxCwAgEgAA8gsAIBUAAPMLACAWAAD0CwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSK5BQEAhAoAIdwFEADsCwAh3QUQANoKACHsBQEAsgoAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEHSQAAkhIAIEoAALgSACDcBgAAkxIAIN0GAAC3EgAg4AYAACUAIOEGAAAlACDiBgAA5AEAIAtJAADrDAAwSgAA8AwAMNwGAADsDAAw3QYAAO0MADDeBgAA7gwAIN8GAADvDAAw4AYAAO8MADDhBgAA7wwAMOIGAADvDAAw4wYAAPEMADDkBgAA8gwAMAtJAACbDAAwSgAAoAwAMNwGAACcDAAw3QYAAJ0MADDeBgAAngwAIN8GAACfDAAw4AYAAJ8MADDhBgAAnwwAMOIGAACfDAAw4wYAAKEMADDkBgAAogwAMAtJAACMDAAwSgAAkQwAMNwGAACNDAAw3QYAAI4MADDeBgAAjwwAIN8GAACQDAAw4AYAAJAMADDhBgAAkAwAMOIGAACQDAAw4wYAAJIMADDkBgAAkwwAMAtJAACDDAAwSgAAhwwAMNwGAACEDAAw3QYAAIUMADDeBgAAhgwAIN8GAACTCgAw4AYAAJMKADDhBgAAkwoAMOIGAACTCgAw4wYAAIgMADDkBgAAlgoAMAtJAAD1CwAwSgAA-gsAMNwGAAD2CwAw3QYAAPcLADDeBgAA-AsAIN8GAAD5CwAw4AYAAPkLADDhBgAA-QsAMOIGAAD5CwAw4wYAAPsLADDkBgAA_AsAMAQIAACCDAAg6AQBAAAAAf8EIAAAAAG6BQEAAAABAgAAABMAIEkAAIEMACADAAAAEwAgSQAAgQwAIEoAAP8LACABQgAAthIAMAoIAAD6CQAgCQAA4wkAIOUEAAD5CQAw5gQAABEAEOcEAAD5CQAw6AQBAAAAAeoEAQC7CAAh_wQgAPEHACG6BQEAuwgAIdgGAAD4CQAgAgAAABMAIEIAAP8LACACAAAA_QsAIEIAAP4LACAH5QQAAPwLADDmBAAA_QsAEOcEAAD8CwAw6AQBALsIACHqBAEAuwgAIf8EIADxBwAhugUBALsIACEH5QQAAPwLADDmBAAA_QsAEOcEAAD8CwAw6AQBALsIACHqBAEAuwgAIf8EIADxBwAhugUBALsIACED6AQBAIQKACH_BCAAogoAIboFAQCECgAhBAgAAIAMACDoBAEAhAoAIf8EIACiCgAhugUBAIQKACEFSQAAsRIAIEoAALQSACDcBgAAshIAIN0GAACzEgAg4gYAAA8AIAQIAACCDAAg6AQBAAAAAf8EIAAAAAG6BQEAAAABA0kAALESACDcBgAAshIAIOIGAAAPACAFFAAAiAoAIOgEAQAAAAHpBAEAAAAB6wRAAAAAAewEQAAAAAECAAAANwAgSQAAiwwAIAMAAAA3ACBJAACLDAAgSgAAigwAIAFCAACwEgAwAgAAADcAIEIAAIoMACACAAAAlwoAIEIAAIkMACAE6AQBAIQKACHpBAEAhAoAIesEQACFCgAh7ARAAIUKACEFFAAAhgoAIOgEAQCECgAh6QQBAIQKACHrBEAAhQoAIewEQACFCgAhBRQAAIgKACDoBAEAAAAB6QQBAAAAAesEQAAAAAHsBEAAAAABCwEAAJoMACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABigUAAADnBQLiBQIAAAAB4wUBAAAAAeQFAQAAAAHlBSAAAAAB5wUCAAAAAQIAAAAzACBJAACZDAAgAwAAADMAIEkAAJkMACBKAACXDAAgAUIAAK8SADARAQAA6AcAIAkAAOMJACDlBAAA5QkAMOYEAAAxABDnBAAA5QkAMOgEAQAAAAHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH4BAEAuwgAIYoFAADmCecFIuIFAgD9CAAh4wUBAIcIACHkBQEAhggAIeUFIADxBwAh5wUCAIsIACHWBgAA5AkAIAIAAAAzACBCAACXDAAgAgAAAJQMACBCAACVDAAgDuUEAACTDAAw5gQAAJQMABDnBAAAkwwAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACGKBQAA5gnnBSLiBQIA_QgAIeMFAQCHCAAh5AUBAIYIACHlBSAA8QcAIecFAgCLCAAhDuUEAACTDAAw5gQAAJQMABDnBAAAkwwAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALsIACGKBQAA5gnnBSLiBQIA_QgAIeMFAQCHCAAh5AUBAIYIACHlBSAA8QcAIecFAgCLCAAhCugEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhigUAAJYM5wUi4gUCAMQKACHjBQEAsgoAIeQFAQCECgAh5QUgAKIKACHnBQIAxQoAIQHfBgAAAOcFAgsBAACYDAAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBAIQKACGKBQAAlgznBSLiBQIAxAoAIeMFAQCyCgAh5AUBAIQKACHlBSAAogoAIecFAgDFCgAhBUkAAKoSACBKAACtEgAg3AYAAKsSACDdBgAArBIAIOIGAAD_BgAgCwEAAJoMACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABigUAAADnBQLiBQIAAAAB4wUBAAAAAeQFAQAAAAHlBSAAAAAB5wUCAAAAAQNJAACqEgAg3AYAAKsSACDiBgAA_wYAIBYXAADnDAAgMAAA6AwAIDEAAOkMACAyAADqDAAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADiBQKwBQEAAAAB1wUBAAAAAdgFAQAAAAHZBQEAAAAB2gUBAAAAAdsFEAAAAAHcBRAAAAAB3QUQAAAAAd4FAgAAAAHfBQIAAAAB4AUCAAAAAQIAAAAvACBJAADmDAAgAwAAAC8AIEkAAOYMACBKAACmDAAgAUIAAKkSADAbCQAA4wkAIBcAAPIHACAwAADdCQAgMQAAmgkAIDIAAL0JACDlBAAA5wkAMOYEAAAtABDnBAAA5wkAMOgEAQAAAAHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYUFAQCGCAAhhgUBAIYIACGKBQAA6AniBSKwBQEAhwgAIdcFAQCGCAAh2AUBAIcIACHZBQEAhwgAIdoFAQCHCAAh2wUQAIkJACHcBRAA4wgAId0FEACJCQAh3gUCAP0IACHfBQIA_QgAIeAFAgD9CAAhAgAAAC8AIEIAAKYMACACAAAAowwAIEIAAKQMACAW5QQAAKIMADDmBAAAowwAEOcEAACiDAAw6AQBALsIACHqBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYUFAQCGCAAhhgUBAIYIACGKBQAA6AniBSKwBQEAhwgAIdcFAQCGCAAh2AUBAIcIACHZBQEAhwgAIdoFAQCHCAAh2wUQAIkJACHcBRAA4wgAId0FEACJCQAh3gUCAP0IACHfBQIA_QgAIeAFAgD9CAAhFuUEAACiDAAw5gQAAKMMABDnBAAAogwAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGFBQEAhggAIYYFAQCGCAAhigUAAOgJ4gUisAUBAIcIACHXBQEAhggAIdgFAQCHCAAh2QUBAIcIACHaBQEAhwgAIdsFEACJCQAh3AUQAOMIACHdBRAAiQkAId4FAgD9CAAh3wUCAP0IACHgBQIA_QgAIRLoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAApQziBSKwBQEAsgoAIdcFAQCECgAh2AUBALIKACHZBQEAsgoAIdoFAQCyCgAh2wUQANoKACHcBRAA7AsAId0FEADaCgAh3gUCAMQKACHfBQIAxAoAIeAFAgDECgAhAd8GAAAA4gUCFhcAAKcMACAwAACoDAAgMQAAqQwAIDIAAKoMACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAApQziBSKwBQEAsgoAIdcFAQCECgAh2AUBALIKACHZBQEAsgoAIdoFAQCyCgAh2wUQANoKACHcBRAA7AsAId0FEADaCgAh3gUCAMQKACHfBQIAxAoAIeAFAgDECgAhC0kAANsMADBKAADfDAAw3AYAANwMADDdBgAA3QwAMN4GAADeDAAg3wYAAPkKADDgBgAA-QoAMOEGAAD5CgAw4gYAAPkKADDjBgAA4AwAMOQGAAD8CgAwC0kAANIMADBKAADWDAAw3AYAANMMADDdBgAA1AwAMN4GAADVDAAg3wYAANQKADDgBgAA1AoAMOEGAADUCgAw4gYAANQKADDjBgAA1wwAMOQGAADXCgAwC0kAAMQMADBKAADJDAAw3AYAAMUMADDdBgAAxgwAMN4GAADHDAAg3wYAAMgMADDgBgAAyAwAMOEGAADIDAAw4gYAAMgMADDjBgAAygwAMOQGAADLDAAwC0kAAKsMADBKAACwDAAw3AYAAKwMADDdBgAArQwAMN4GAACuDAAg3wYAAK8MADDgBgAArwwAMOEGAACvDAAw4gYAAK8MADDjBgAAsQwAMOQGAACyDAAwEhoAAMIMACAnAADDDAAgPAEAAAAB6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZMFAgAAAAGfBQEAAAABuQUBAAAAAdcFAQAAAAH9BQEAAAAB_gUBAAAAAf8FAQAAAAGABgEAAAABgQYQAAAAAYIGEAAAAAGDBhAAAAABAgAAAGMAIEkAAMEMACADAAAAYwAgSQAAwQwAIEoAALUMACABQgAAqBIAMBcRAADNCQAgGgAAxAgAICcAAJEIACA8AQCGCAAh5QQAANMJADDmBAAAYQAQ5wQAANMJADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGTBQIA_QgAIZ8FAQC7CAAhuQUBAIcIACHXBQEAhggAIf0FAQCGCAAh_gUBAIYIACH_BQEAhggAIYAGAQCGCAAhgQYQAOMIACGCBhAA4wgAIYMGEADjCAAhAgAAAGMAIEIAALUMACACAAAAswwAIEIAALQMACAUPAEAhggAIeUEAACyDAAw5gQAALMMABDnBAAAsgwAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhkgUBALsIACGTBQIA_QgAIZ8FAQC7CAAhuQUBAIcIACHXBQEAhggAIf0FAQCGCAAh_gUBAIYIACH_BQEAhggAIYAGAQCGCAAhgQYQAOMIACGCBhAA4wgAIYMGEADjCAAhFDwBAIYIACHlBAAAsgwAMOYEAACzDAAQ5wQAALIMADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACH_BCAA8QcAIZIFAQC7CAAhkwUCAP0IACGfBQEAuwgAIbkFAQCHCAAh1wUBAIYIACH9BQEAhggAIf4FAQCGCAAh_wUBAIYIACGABgEAhggAIYEGEADjCAAhggYQAOMIACGDBhAA4wgAIRA8AQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGTBQIAxAoAIZ8FAQCECgAhuQUBALIKACHXBQEAhAoAIf0FAQCECgAh_gUBAIQKACH_BQEAhAoAIYAGAQCECgAhgQYQAOwLACGCBhAA7AsAIYMGEADsCwAhEhoAALYMACAnAAC3DAAgPAEAhAoAIegEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhkwUCAMQKACGfBQEAhAoAIbkFAQCyCgAh1wUBAIQKACH9BQEAhAoAIf4FAQCECgAh_wUBAIQKACGABgEAhAoAIYEGEADsCwAhggYQAOwLACGDBhAA7AsAIQVJAACiEgAgSgAAphIAINwGAACjEgAg3QYAAKUSACDiBgAAoQEAIAtJAAC4DAAwSgAAvAwAMNwGAAC5DAAw3QYAALoMADDeBgAAuwwAIN8GAAC9CgAw4AYAAL0KADDhBgAAvQoAMOIGAAC9CgAw4wYAAL0MADDkBgAAwAoAMBcaAADNCgAgIwAAzAoAICUAAM8KACAmAACiCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAY8FAQAAAAGQBQEAAAABkwUCAAAAAZsFAAAAqQUCnwUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAECAAAAZwAgSQAAwAwAIAMAAABnACBJAADADAAgSgAAvwwAIAFCAACkEgAwAgAAAGcAIEIAAL8MACACAAAAwQoAIEIAAL4MACAT6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGPBQEAsgoAIZAFAQCECgAhkwUCAMQKACGbBQAAwwqpBSKfBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIacFAQCyCgAhqQUCAMQKACGqBQIAxAoAIasFAgDFCgAhrAUCAMUKACGtBQEAsgoAIa4FAQCyCgAhFxoAAMgKACAjAADHCgAgJQAAygoAICYAAKALACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIY8FAQCyCgAhkAUBAIQKACGTBQIAxAoAIZsFAADDCqkFIp8FAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpwUBALIKACGpBQIAxAoAIaoFAgDECgAhqwUCAMUKACGsBQIAxQoAIa0FAQCyCgAhrgUBALIKACEXGgAAzQoAICMAAMwKACAlAADPCgAgJgAAogsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkAUBAAAAAZMFAgAAAAGbBQAAAKkFAp8FAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGnBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABEhoAAMIMACAnAADDDAAgPAEAAAAB6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZMFAgAAAAGfBQEAAAABuQUBAAAAAdcFAQAAAAH9BQEAAAAB_gUBAAAAAf8FAQAAAAGABgEAAAABgQYQAAAAAYIGEAAAAAGDBhAAAAABA0kAAKISACDcBgAAoxIAIOIGAAChAQAgBEkAALgMADDcBgAAuQwAMN4GAAC7DAAg4gYAAL0KADAGBAAA0QwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAZMFAgAAAAG_BgEAAAABAgAAAAcAIEkAANAMACADAAAABwAgSQAA0AwAIEoAAM4MACABQgAAoRIAMAwEAACACgAgEQAAzQkAIOUEAAD_CQAw5gQAAAUAEOcEAAD_CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACGSBQEAuwgAIZMFAgD9CAAhvwYBALsIACHZBgAA_gkAIAIAAAAHACBCAADODAAgAgAAAMwMACBCAADNDAAgCeUEAADLDAAw5gQAAMwMABDnBAAAywwAMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIZIFAQC7CAAhkwUCAP0IACG_BgEAuwgAIQnlBAAAywwAMOYEAADMDAAQ5wQAAMsMADDoBAEAuwgAIesEQADnBwAh7ARAAOcHACGSBQEAuwgAIZMFAgD9CAAhvwYBALsIACEF6AQBAIQKACHrBEAAhQoAIewEQACFCgAhkwUCAMQKACG_BgEAhAoAIQYEAADPDAAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAhkwUCAMQKACG_BgEAhAoAIQVJAACcEgAgSgAAnxIAINwGAACdEgAg3QYAAJ4SACDiBgAA_AEAIAYEAADRDAAg6AQBAAAAAesEQAAAAAHsBEAAAAABkwUCAAAAAb8GAQAAAAEDSQAAnBIAINwGAACdEgAg4gYAAPwBACAOIwAA4QoAICYAAI4LACApAADiCgAg6AQBAAAAAesEQAAAAAGPBQEAAAABkAUBAAAAAZEFAQAAAAGTBQIAAAABlAUQAAAAAZYFAAAAlgUDlwUCAAAAAZgFAgAAAAGZBQIAAAABAgAAAHYAIEkAANoMACADAAAAdgAgSQAA2gwAIEoAANkMACABQgAAmxIAMAIAAAB2ACBCAADZDAAgAgAAANgKACBCAADYDAAgC-gEAQCECgAh6wRAAIUKACGPBQEAhAoAIZAFAQCECgAhkQUBALIKACGTBQIAxAoAIZQFEADaCgAhlgUAANsKlgUjlwUCAMUKACGYBQIAxQoAIZkFAgDFCgAhDiMAAN0KACAmAACMCwAgKQAA3goAIOgEAQCECgAh6wRAAIUKACGPBQEAhAoAIZAFAQCECgAhkQUBALIKACGTBQIAxAoAIZQFEADaCgAhlgUAANsKlgUjlwUCAMUKACGYBQIAxQoAIZkFAgDFCgAhDiMAAOEKACAmAACOCwAgKQAA4goAIOgEAQAAAAHrBEAAAAABjwUBAAAAAZAFAQAAAAGRBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAAQwYAADlDAAgLQAApQsAIC4AAKYLACAvAACnCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ0FAQAAAAGlBgIAAAABpgYCAAAAAacGAgAAAAECAAAAQwAgSQAA5AwAIAMAAABDACBJAADkDAAgSgAA4gwAIAFCAACaEgAwAgAAAEMAIEIAAOIMACACAAAA_QoAIEIAAOEMACAI6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGdBQEAhAoAIaUGAgDECgAhpgYCAMQKACGnBgIAxAoAIQwYAADjDAAgLQAAgQsAIC4AAIILACAvAACDCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGdBQEAhAoAIaUGAgDECgAhpgYCAMQKACGnBgIAxAoAIQVJAACVEgAgSgAAmBIAINwGAACWEgAg3QYAAJcSACDiBgAAlwcAIAwYAADlDAAgLQAApQsAIC4AAKYLACAvAACnCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ0FAQAAAAGlBgIAAAABpgYCAAAAAacGAgAAAAEDSQAAlRIAINwGAACWEgAg4gYAAJcHACAWFwAA5wwAIDAAAOgMACAxAADpDAAgMgAA6gwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA4gUCsAUBAAAAAdcFAQAAAAHYBQEAAAAB2QUBAAAAAdoFAQAAAAHbBRAAAAAB3AUQAAAAAd0FEAAAAAHeBQIAAAAB3wUCAAAAAeAFAgAAAAEESQAA2wwAMNwGAADcDAAw3gYAAN4MACDiBgAA-QoAMARJAADSDAAw3AYAANMMADDeBgAA1QwAIOIGAADUCgAwBEkAAMQMADDcBgAAxQwAMN4GAADHDAAg4gYAAMgMADAESQAAqwwAMNwGAACsDAAw3gYAAK4MACDiBgAArwwAMAroBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABhgUBAAAAAbEFAgAAAAHoBQEAAAAB6QUBAAAAAeoFAQAAAAHrBSAAAAABAgAAACsAIEkAAPYMACADAAAAKwAgSQAA9gwAIEoAAPUMACABQgAAlBIAMA8JAADjCQAg5QQAAOkJADDmBAAAKQAQ5wQAAOkJADDoBAEAAAAB6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGGBQEAhggAIbEFAgD9CAAh6AUBAIYIACHpBQEAhwgAIeoFAQCHCAAh6wUgAPEHACECAAAAKwAgQgAA9QwAIAIAAADzDAAgQgAA9AwAIA7lBAAA8gwAMOYEAADzDAAQ5wQAAPIMADDoBAEAuwgAIeoEAQC7CAAh6wRAAOcHACHsBEAA5wcAIf8EIADxBwAhhgUBAIYIACGxBQIA_QgAIegFAQCGCAAh6QUBAIcIACHqBQEAhwgAIesFIADxBwAhDuUEAADyDAAw5gQAAPMMABDnBAAA8gwAMOgEAQC7CAAh6gQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGGBQEAhggAIbEFAgD9CAAh6AUBAIYIACHpBQEAhwgAIeoFAQCHCAAh6wUgAPEHACEK6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGGBQEAhAoAIbEFAgDECgAh6AUBAIQKACHpBQEAsgoAIeoFAQCyCgAh6wUgAKIKACEK6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGGBQEAhAoAIbEFAgDECgAh6AUBAIQKACHpBQEAsgoAIeoFAQCyCgAh6wUgAKIKACEK6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYYFAQAAAAGxBQIAAAAB6AUBAAAAAekFAQAAAAHqBQEAAAAB6wUgAAAAARoPAAD4DAAgEAAA-QwAIBEAAPoMACASAAD7DAAgFQAA_AwAIBYAAP0MACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADwBQK5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAEDSQAAkhIAINwGAACTEgAg4gYAAOQBACAESQAA6wwAMNwGAADsDAAw3gYAAO4MACDiBgAA7wwAMARJAACbDAAw3AYAAJwMADDeBgAAngwAIOIGAACfDAAwBEkAAIwMADDcBgAAjQwAMN4GAACPDAAg4gYAAJAMADAESQAAgwwAMNwGAACEDAAw3gYAAIYMACDiBgAAkwoAMARJAAD1CwAw3AYAAPYLADDeBgAA-AsAIOIGAAD5CwAwBQ2AAAAAAegEAQAAAAGwBQEAAAABsQUCAAAAAbIFIAAAAAECAAAAHQAgSQAAiQ0AIAMAAAAdACBJAACJDQAgSgAAiA0AIAFCAACREgAwCwsAAPMJACANAAC8CAAg5QQAAPIJADDmBAAAGwAQ5wQAAPIJADDoBAEAAAABrwUBALsIACGwBQEAhggAIbEFAgD9CAAhsgUgAPEHACHXBgAA8QkAIAIAAAAdACBCAACIDQAgAgAAAIYNACBCAACHDQAgCQ0AALwIACDlBAAAhQ0AMOYEAACGDQAQ5wQAAIUNADDoBAEAuwgAIa8FAQC7CAAhsAUBAIYIACGxBQIA_QgAIbIFIADxBwAhCQ0AALwIACDlBAAAhQ0AMOYEAACGDQAQ5wQAAIUNADDoBAEAuwgAIa8FAQC7CAAhsAUBAIYIACGxBQIA_QgAIbIFIADxBwAhBQ2AAAAAAegEAQCECgAhsAUBAIQKACGxBQIAxAoAIbIFIACiCgAhBQ2AAAAAAegEAQCECgAhsAUBAIQKACGxBQIAxAoAIbIFIACiCgAhBQ2AAAAAAegEAQAAAAGwBQEAAAABsQUCAAAAAbIFIAAAAAEKDQAAiw0AIA4AAIwNACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAbIFIAAAAAG5BQEAAAABvAUAAAC8BQIESQAA_gwAMNwGAAD_DAAw3gYAAIENACDiBgAAgg0AMARJAADiCwAw3AYAAOMLADDeBgAA5QsAIOIGAADmCwAwBAkAAJcNACDoBAEAAAAB6gQBAAAAAf8EIAAAAAECAAAAEwAgSQAAlg0AIAMAAAATACBJAACWDQAgSgAAlA0AIAFCAACQEgAwAgAAABMAIEIAAJQNACACAAAA_QsAIEIAAJMNACAD6AQBAIQKACHqBAEAhAoAIf8EIACiCgAhBAkAAJUNACDoBAEAhAoAIeoEAQCECgAh_wQgAKIKACEFSQAAixIAIEoAAI4SACDcBgAAjBIAIN0GAACNEgAg4gYAACEAIAQJAACXDQAg6AQBAAAAAeoEAQAAAAH_BCAAAAABA0kAAIsSACDcBgAAjBIAIOIGAAAhACAUBQAAog0AIAcAAKMNACAKAACkDQAgCwAApQ0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAL8GArkFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAbsGAQAAAAG9BgEAAAABAgAAAA8AIEkAAKENACADAAAADwAgSQAAoQ0AIEoAAJ8NACABQgAAihIAMAIAAAAPACBCAACfDQAgAgAAAMsLACBCAACeDQAgEOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhuwYBAIQKACG9BgEAsgoAIRQFAACgDQAgBwAA0AsAIAoAANELACALAADSCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCyCgAhhgUBALIKACGKBQAAzQu_BiK5BQEAsgoAIe0FAQCyCgAh8AUgAKIKACHzBQEAsgoAIfQFAQCyCgAhqgYCAMUKACG7BgEAhAoAIb0GAQCyCgAhBUkAAIUSACBKAACIEgAg3AYAAIYSACDdBgAAhxIAIOIGAAD_BgAgFAUAAKINACAHAACjDQAgCgAApA0AIAsAAKUNACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAAC_BgK5BQEAAAAB7QUBAAAAAfAFIAAAAAHzBQEAAAAB9AUBAAAAAaoGAgAAAAG7BgEAAAABvQYBAAAAAQNJAACFEgAg3AYAAIYSACDiBgAA_wYAIARJAACYDQAw3AYAAJkNADDeBgAAmw0AIOIGAADHCwAwBEkAAI0NADDcBgAAjg0AMN4GAACQDQAg4gYAAPkLADAESQAA0wsAMNwGAADUCwAw3gYAANYLACDiBgAA1wsAMBQGAACnDQAgBwAAow0AIAoAAKQNACALAAClDQAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAAvwYCuQUBAAAAAe0FAQAAAAHwBSAAAAAB8wUBAAAAAfQFAQAAAAGqBgIAAAABvAYBAAAAAb0GAQAAAAEDSQAAgxIAINwGAACEEgAg4gYAAA8AIAXoBAEAAAAB6wRAAAAAAfoFAQAAAAH7BUAAAAAB_AVAAAAAAQIAAACoAQAgSQAAsw0AIAMAAACoAQAgSQAAsw0AIEoAALINACABQgAAghIAMAoBAADoBwAg5QQAALAJADDmBAAApgEAEOcEAACwCQAw6AQBAAAAAesEQADnBwAh-AQBALsIACH6BQEAAAAB-wVAAOcHACH8BUAAiAgAIQIAAACoAQAgQgAAsg0AIAIAAACwDQAgQgAAsQ0AIAnlBAAArw0AMOYEAACwDQAQ5wQAAK8NADDoBAEAuwgAIesEQADnBwAh-AQBALsIACH6BQEAhggAIfsFQADnBwAh_AVAAIgIACEJ5QQAAK8NADDmBAAAsA0AEOcEAACvDQAw6AQBALsIACHrBEAA5wcAIfgEAQC7CAAh-gUBAIYIACH7BUAA5wcAIfwFQACICAAhBegEAQCECgAh6wRAAIUKACH6BQEAhAoAIfsFQACFCgAh_AVAALMLACEF6AQBAIQKACHrBEAAhQoAIfoFAQCECgAh-wVAAIUKACH8BUAAswsAIQXoBAEAAAAB6wRAAAAAAfoFAQAAAAH7BUAAAAAB_AVAAAAAARIaAADDDQAgGwAAxA0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAANEFAp8FAQAAAAG5BQEAAAABzAUBAAAAAc0FAQAAAAHOBRAAAAABzwUBAAAAAdEFAQAAAAHSBQEAAAAB0wUBAAAAAdUFQAAAAAHWBUAAAAABAgAAAKQBACBJAADCDQAgAwAAAKQBACBJAADCDQAgSgAAvw0AIAFCAACBEgAwFxoAAMQIACAbAAC0CQAgHAAAtQkAIOUEAACxCQAw5gQAAFAAEOcEAACxCQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH_BCAA8QcAIYoFAACyCdEFIp8FAQAAAAG5BQEAhwgAIcwFAQAAAAHNBQEAhggAIc4FEADjCAAhzwUBAIYIACHRBQEAhwgAIdIFAQCHCAAh0wUBAIcIACHUBQEAswkAIdUFQACICAAh1gVAAIgIACECAAAApAEAIEIAAL8NACACAAAAvA0AIEIAAL0NACAU5QQAALsNADDmBAAAvA0AEOcEAAC7DQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAAsgnRBSKfBQEAuwgAIbkFAQCHCAAhzAUBALsIACHNBQEAhggAIc4FEADjCAAhzwUBAIYIACHRBQEAhwgAIdIFAQCHCAAh0wUBAIcIACHUBQEAswkAIdUFQACICAAh1gVAAIgIACEU5QQAALsNADDmBAAAvA0AEOcEAAC7DQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh_wQgAPEHACGKBQAAsgnRBSKfBQEAuwgAIbkFAQCHCAAhzAUBALsIACHNBQEAhggAIc4FEADjCAAhzwUBAIYIACHRBQEAhwgAIdIFAQCHCAAh0wUBAIcIACHUBQEAswkAIdUFQACICAAh1gVAAIgIACEQ6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAvg3RBSKfBQEAhAoAIbkFAQCyCgAhzAUBAIQKACHNBQEAhAoAIc4FEADsCwAhzwUBAIQKACHRBQEAsgoAIdIFAQCyCgAh0wUBALIKACHVBUAAswsAIdYFQACzCwAhAd8GAAAA0QUCEhoAAMANACAbAADBDQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAvg3RBSKfBQEAhAoAIbkFAQCyCgAhzAUBAIQKACHNBQEAhAoAIc4FEADsCwAhzwUBAIQKACHRBQEAsgoAIdIFAQCyCgAh0wUBALIKACHVBUAAswsAIdYFQACzCwAhBUkAAPkRACBKAAD_EQAg3AYAAPoRACDdBgAA_hEAIOIGAAChAQAgBUkAAPcRACBKAAD8EQAg3AYAAPgRACDdBgAA-xEAIOIGAADCBAAgEhoAAMMNACAbAADEDQAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAA0QUCnwUBAAAAAbkFAQAAAAHMBQEAAAABzQUBAAAAAc4FEAAAAAHPBQEAAAAB0QUBAAAAAdIFAQAAAAHTBQEAAAAB1QVAAAAAAdYFQAAAAAEDSQAA-REAINwGAAD6EQAg4gYAAKEBACADSQAA9xEAINwGAAD4EQAg4gYAAMIEACAaEwAApQ4AIBsAAKAOACAdAACjDgAgHgAAoQ4AICEAAKIOACAiAACkDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAACQBgKCBhAAAAABiwYBAAAAAYwGAQAAAAGNBgEAAAABjgYBAAAAAZAGEAAAAAGRBhAAAAABkgYQAAAAAZMGEAAAAAGUBgEAAAABlQYBAAAAAZYGQAAAAAGXBkAAAAABAgAAAKEBACBJAACfDgAgAwAAAKEBACBJAACfDgAgSgAA0A0AIAFCAAD2EQAwHwEAALUJACATAAC9CQAgGwAAuQkAIB0AAOQIACAeAAC6CQAgIQAAuwkAICIAALwJACAnAACRCAAgKAAA8wcAIOUEAAC3CQAw5gQAAEwAEOcEAAC3CQAw6AQBAAAAAesEQADnBwAh7ARAAOcHACH4BAEAswkAIf8EIADxBwAhigUAALgJkAYiggYQAOMIACGLBgEAhggAIYwGAQCGCAAhjQYBAIYIACGOBgEAhggAIZAGEADjCAAhkQYQAOMIACGSBhAA4wgAIZMGEADjCAAhlAYBAIcIACGVBgEAhwgAIZYGQACICAAhlwZAAIgIACECAAAAoQEAIEIAANANACACAAAAzQ0AIEIAAM4NACAW5QQAAMwNADDmBAAAzQ0AEOcEAADMDQAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH_BCAA8QcAIYoFAAC4CZAGIoIGEADjCAAhiwYBAIYIACGMBgEAhggAIY0GAQCGCAAhjgYBAIYIACGQBhAA4wgAIZEGEADjCAAhkgYQAOMIACGTBhAA4wgAIZQGAQCHCAAhlQYBAIcIACGWBkAAiAgAIZcGQACICAAhFuUEAADMDQAw5gQAAM0NABDnBAAAzA0AMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQCzCQAh_wQgAPEHACGKBQAAuAmQBiKCBhAA4wgAIYsGAQCGCAAhjAYBAIYIACGNBgEAhggAIY4GAQCGCAAhkAYQAOMIACGRBhAA4wgAIZIGEADjCAAhkwYQAOMIACGUBgEAhwgAIZUGAQCHCAAhlgZAAIgIACGXBkAAiAgAIRLoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhAd8GAAAAkAYCGhMAANYNACAbAADRDQAgHQAA1A0AIB4AANINACAhAADTDQAgIgAA1Q0AICcAANcNACAoAADYDQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIQdJAACRDgAgSgAAlA4AINwGAACSDgAg3QYAAJMOACDgBgAATgAg4QYAAE4AIOIGAADCBAAgB0kAAIsOACBKAACODgAg3AYAAIwOACDdBgAAjQ4AIOAGAABUACDhBgAAVAAg4gYAAM4FACAHSQAAgg4AIEoAAIUOACDcBgAAgw4AIN0GAACEDgAg4AYAAFcAIOEGAABXACDiBgAAWgAgB0kAAPsNACBKAAD-DQAg3AYAAPwNACDdBgAA_Q0AIOAGAABQACDhBgAAUAAg4gYAAKQBACAHSQAA9g0AIEoAAPkNACDcBgAA9w0AIN0GAAD4DQAg4AYAAF8AIOEGAABfACDiBgAA_gMAIAtJAADrDQAwSgAA7w0AMNwGAADsDQAw3QYAAO0NADDeBgAA7g0AIN8GAACvDAAw4AYAAK8MADDhBgAArwwAMOIGAACvDAAw4wYAAPANADDkBgAAsgwAMAtJAADiDQAwSgAA5g0AMNwGAADjDQAw3QYAAOQNADDeBgAA5Q0AIN8GAAC9CgAw4AYAAL0KADDhBgAAvQoAMOIGAAC9CgAw4wYAAOcNADDkBgAAwAoAMAtJAADZDQAwSgAA3Q0AMNwGAADaDQAw3QYAANsNADDeBgAA3A0AIN8GAACqCgAw4AYAAKoKADDhBgAAqgoAMOIGAACqCgAw4wYAAN4NADDkBgAArQoAMBMFAADnCgAgEwAA6AoAIBgAAOUKACAZAAD0CgAgKgAA6QoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ4FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaUFAQAAAAECAAAASAAgSQAA4Q0AIAMAAABIACBJAADhDQAgSgAA4A0AIAFCAAD1EQAwAgAAAEgAIEIAAOANACACAAAArgoAIEIAAN8NACAO6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ4FAQCyCgAhoAUBALIKACGhBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaUFAQCyCgAhEwUAALYKACATAAC3CgAgGAAAtAoAIBkAAPIKACAqAAC4CgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ4FAQCyCgAhoAUBALIKACGhBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaUFAQCyCgAhEwUAAOcKACATAADoCgAgGAAA5QoAIBkAAPQKACAqAADpCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKdBQEAAAABngUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpQUBAAAAARcjAADMCgAgJAAAzgoAICUAAM8KACAmAACiCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAY8FAQAAAAGQBQEAAAABkwUCAAAAAZsFAAAAqQUCogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAECAAAAZwAgSQAA6g0AIAMAAABnACBJAADqDQAgSgAA6Q0AIAFCAAD0EQAwAgAAAGcAIEIAAOkNACACAAAAwQoAIEIAAOgNACAT6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGPBQEAsgoAIZAFAQCECgAhkwUCAMQKACGbBQAAwwqpBSKiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGmBQEAsgoAIacFAQCyCgAhqQUCAMQKACGqBQIAxAoAIasFAgDFCgAhrAUCAMUKACGtBQEAsgoAIa4FAQCyCgAhFyMAAMcKACAkAADJCgAgJQAAygoAICYAAKALACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIY8FAQCyCgAhkAUBAIQKACGTBQIAxAoAIZsFAADDCqkFIqIFAQCyCgAhowUBALIKACGkBQEAsgoAIaYFAQCyCgAhpwUBALIKACGpBQIAxAoAIaoFAgDECgAhqwUCAMUKACGsBQIAxQoAIa0FAQCyCgAhrgUBALIKACEXIwAAzAoAICQAAM4KACAlAADPCgAgJgAAogsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkAUBAAAAAZMFAgAAAAGbBQAAAKkFAqIFAQAAAAGjBQEAAAABpAUBAAAAAaYFAQAAAAGnBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABEhEAAPUNACAnAADDDAAgPAEAAAAB6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZIFAQAAAAGTBQIAAAABuQUBAAAAAdcFAQAAAAH9BQEAAAAB_gUBAAAAAf8FAQAAAAGABgEAAAABgQYQAAAAAYIGEAAAAAGDBhAAAAABAgAAAGMAIEkAAPQNACADAAAAYwAgSQAA9A0AIEoAAPINACABQgAA8xEAMAIAAABjACBCAADyDQAgAgAAALMMACBCAADxDQAgEDwBAIQKACHoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZIFAQCECgAhkwUCAMQKACG5BQEAsgoAIdcFAQCECgAh_QUBAIQKACH-BQEAhAoAIf8FAQCECgAhgAYBAIQKACGBBhAA7AsAIYIGEADsCwAhgwYQAOwLACESEQAA8w0AICcAALcMACA8AQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZMFAgDECgAhuQUBALIKACHXBQEAhAoAIf0FAQCECgAh_gUBAIQKACH_BQEAhAoAIYAGAQCECgAhgQYQAOwLACGCBhAA7AsAIYMGEADsCwAhBUkAAO4RACBKAADxEQAg3AYAAO8RACDdBgAA8BEAIOIGAAAvACASEQAA9Q0AICcAAMMMACA8AQAAAAHoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABkgUBAAAAAZMFAgAAAAG5BQEAAAAB1wUBAAAAAf0FAQAAAAH-BQEAAAAB_wUBAAAAAYAGAQAAAAGBBhAAAAABggYQAAAAAYMGEAAAAAEDSQAA7hEAINwGAADvEQAg4gYAAC8AIA3oBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYQFAQAAAAGEBgEAAAABhQYBAAAAAYYGAQAAAAGHBgEAAAABiAYBAAAAAYkGAQAAAAGKBgEAAAABAgAAAP4DACBJAAD2DQAgAwAAAF8AIEkAAPYNACBKAAD6DQAgDwAAAF8AIEIAAPoNACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhAUBAIQKACGEBgEAhAoAIYUGAQCECgAhhgYBAIQKACGHBgEAhAoAIYgGAQCECgAhiQYBAIQKACGKBgEAsgoAIQ3oBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhAUBAIQKACGEBgEAhAoAIYUGAQCECgAhhgYBAIQKACGHBgEAhAoAIYgGAQCECgAhiQYBAIQKACGKBgEAsgoAIRIbAADEDQAgHAAAgQ4AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAANEFArkFAQAAAAHMBQEAAAABzQUBAAAAAc4FEAAAAAHPBQEAAAAB0QUBAAAAAdIFAQAAAAHTBQEAAAAB1AUBAAAAAdUFQAAAAAHWBUAAAAABAgAAAKQBACBJAAD7DQAgAwAAAFAAIEkAAPsNACBKAAD_DQAgFAAAAFAAIBsAAMENACAcAACADgAgQgAA_w0AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAAL4N0QUiuQUBALIKACHMBQEAhAoAIc0FAQCECgAhzgUQAOwLACHPBQEAhAoAIdEFAQCyCgAh0gUBALIKACHTBQEAsgoAIdQFAQCyCgAh1QVAALMLACHWBUAAswsAIRIbAADBDQAgHAAAgA4AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAAL4N0QUiuQUBALIKACHMBQEAhAoAIc0FAQCECgAhzgUQAOwLACHPBQEAhAoAIdEFAQCyCgAh0gUBALIKACHTBQEAsgoAIdQFAQCyCgAh1QVAALMLACHWBUAAswsAIQdJAADpEQAgSgAA7BEAINwGAADqEQAg3QYAAOsRACDgBgAAUgAg4QYAAFIAIOIGAAD_BgAgA0kAAOkRACDcBgAA6hEAIOIGAAD_BgAgCwEAAIoOACAgAACJDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAH8BUAAAAABggYQAAAAAawGAQAAAAGtBgEAAAABAgAAAFoAIEkAAIIOACADAAAAVwAgSQAAgg4AIEoAAIYOACANAAAAVwAgAQAAiA4AICAAAIcOACBCAACGDgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIfwFQACFCgAhggYQAOwLACGsBgEAhAoAIa0GAQCECgAhCwEAAIgOACAgAACHDgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIfwFQACFCgAhggYQAOwLACGsBgEAhAoAIa0GAQCECgAhBUkAAOERACBKAADnEQAg3AYAAOIRACDdBgAA5hEAIOIGAADwAgAgB0kAAN8RACBKAADkEQAg3AYAAOARACDdBgAA4xEAIOAGAABSACDhBgAAUgAg4gYAAP8GACADSQAA4REAINwGAADiEQAg4gYAAPACACADSQAA3xEAINwGAADgEQAg4gYAAP8GACAO6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAxwUCwgUBAAAAAcMFAQAAAAHEBQEAAAABxQUBAAAAAccFQAAAAAHIBUAAAAAByQVAAAAAAcoFAQAAAAHLBQEAAAABAgAAAM4FACBJAACLDgAgAwAAAFQAIEkAAIsOACBKAACPDgAgEAAAAFQAIEIAAI8OACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACQDscFIsIFAQCyCgAhwwUBALIKACHEBQEAsgoAIcUFAQCyCgAhxwVAALMLACHIBUAAswsAIckFQACzCwAhygUBALIKACHLBQEAsgoAIQ7oBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACQDscFIsIFAQCyCgAhwwUBALIKACHEBQEAsgoAIcUFAQCyCgAhxwVAALMLACHIBUAAswsAIckFQACzCwAhygUBALIKACHLBQEAsgoAIQHfBgAAAMcFAgodAACeDgAg6AQBAAAAAesEQAAAAAHsBEAAAAABigUAAAD5BQK5BQEAAAABzgUQAAAAAc8FAQAAAAH3BQAAAPcFAvkFgAAAAAECAAAAwgQAIEkAAJEOACADAAAATgAgSQAAkQ4AIEoAAJUOACAMAAAATgAgHQAAmA4AIEIAAJUOACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGKBQAAlw75BSK5BQEAsgoAIc4FEADsCwAhzwUBAIQKACH3BQAAlg73BSL5BYAAAAABCh0AAJgOACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGKBQAAlw75BSK5BQEAsgoAIc4FEADsCwAhzwUBAIQKACH3BQAAlg73BSL5BYAAAAABAd8GAAAA9wUCAd8GAAAA-QUCB0kAAJkOACBKAACcDgAg3AYAAJoOACDdBgAAmw4AIOAGAABQACDhBgAAUAAg4gYAAKQBACASGgAAww0AIBwAAIEOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAADRBQKfBQEAAAABuQUBAAAAAc0FAQAAAAHOBRAAAAABzwUBAAAAAdEFAQAAAAHSBQEAAAAB0wUBAAAAAdQFAQAAAAHVBUAAAAAB1gVAAAAAAQIAAACkAQAgSQAAmQ4AIAMAAABQACBJAACZDgAgSgAAnQ4AIBQAAABQACAaAADADQAgHAAAgA4AIEIAAJ0OACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAAC-DdEFIp8FAQCECgAhuQUBALIKACHNBQEAhAoAIc4FEADsCwAhzwUBAIQKACHRBQEAsgoAIdIFAQCyCgAh0wUBALIKACHUBQEAsgoAIdUFQACzCwAh1gVAALMLACESGgAAwA0AIBwAAIAOACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAAC-DdEFIp8FAQCECgAhuQUBALIKACHNBQEAhAoAIc4FEADsCwAhzwUBAIQKACHRBQEAsgoAIdIFAQCyCgAh0wUBALIKACHUBQEAsgoAIdUFQACzCwAh1gVAALMLACEDSQAAmQ4AINwGAACaDgAg4gYAAKQBACAaEwAApQ4AIBsAAKAOACAdAACjDgAgHgAAoQ4AICEAAKIOACAiAACkDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAACQBgKCBhAAAAABiwYBAAAAAYwGAQAAAAGNBgEAAAABjgYBAAAAAZAGEAAAAAGRBhAAAAABkgYQAAAAAZMGEAAAAAGUBgEAAAABlQYBAAAAAZYGQAAAAAGXBkAAAAABA0kAAJEOACDcBgAAkg4AIOIGAADCBAAgA0kAAIsOACDcBgAAjA4AIOIGAADOBQAgA0kAAIIOACDcBgAAgw4AIOIGAABaACADSQAA-w0AINwGAAD8DQAg4gYAAKQBACADSQAA9g0AINwGAAD3DQAg4gYAAP4DACAESQAA6w0AMNwGAADsDQAw3gYAAO4NACDiBgAArwwAMARJAADiDQAw3AYAAOMNADDeBgAA5Q0AIOIGAAC9CgAwBEkAANkNADDcBgAA2g0AMN4GAADcDQAg4gYAAKoKADAP6AQBAAAAAesEQAAAAAHsBEAAAAABmwUAAACaBgLjBQEAAAABmAYBAAAAAZsGAAAAmwYCnQYAAACdBgKeBgEAAAABnwaAAAAAAaAGIAAAAAGhBkAAAAABogZAAAAAAaMGQAAAAAGkBgEAAAABAgAAAJ4BACBJAAC2DgAgAwAAAJ4BACBJAAC2DgAgSgAAtQ4AIAFCAADeEQAwFAEAAOgHACDlBAAAvgkAMOYEAACcAQAQ5wQAAL4JADDoBAEAAAAB6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhmwUAAL8JmgYi4wUBAIYIACGYBgEAhggAIZsGAADACZsGIp0GAADBCZ0GIp4GAQCGCAAhnwYAALwIACCgBiAA8QcAIaEGQACICAAhogZAAIgIACGjBkAAiAgAIaQGAQCHCAAhAgAAAJ4BACBCAAC1DgAgAgAAALAOACBCAACxDgAgE-UEAACvDgAw5gQAALAOABDnBAAArw4AMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhmwUAAL8JmgYi4wUBAIYIACGYBgEAhggAIZsGAADACZsGIp0GAADBCZ0GIp4GAQCGCAAhnwYAALwIACCgBiAA8QcAIaEGQACICAAhogZAAIgIACGjBkAAiAgAIaQGAQCHCAAhE-UEAACvDgAw5gQAALAOABDnBAAArw4AMOgEAQC7CAAh6wRAAOcHACHsBEAA5wcAIfgEAQC7CAAhmwUAAL8JmgYi4wUBAIYIACGYBgEAhggAIZsGAADACZsGIp0GAADBCZ0GIp4GAQCGCAAhnwYAALwIACCgBiAA8QcAIaEGQACICAAhogZAAIgIACGjBkAAiAgAIaQGAQCHCAAhD-gEAQCECgAh6wRAAIUKACHsBEAAhQoAIZsFAACyDpoGIuMFAQCECgAhmAYBAIQKACGbBgAAsw6bBiKdBgAAtA6dBiKeBgEAhAoAIZ8GgAAAAAGgBiAAogoAIaEGQACzCwAhogZAALMLACGjBkAAswsAIaQGAQCyCgAhAd8GAAAAmgYCAd8GAAAAmwYCAd8GAAAAnQYCD-gEAQCECgAh6wRAAIUKACHsBEAAhQoAIZsFAACyDpoGIuMFAQCECgAhmAYBAIQKACGbBgAAsw6bBiKdBgAAtA6dBiKeBgEAhAoAIZ8GgAAAAAGgBiAAogoAIaEGQACzCwAhogZAALMLACGjBkAAswsAIaQGAQCyCgAhD-gEAQAAAAHrBEAAAAAB7ARAAAAAAZsFAAAAmgYC4wUBAAAAAZgGAQAAAAGbBgAAAJsGAp0GAAAAnQYCngYBAAAAAZ8GgAAAAAGgBiAAAAABoQZAAAAAAaIGQAAAAAGjBkAAAAABpAYBAAAAAQsJAADBDgAg6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAA5wUC4gUCAAAAAeMFAQAAAAHkBQEAAAAB5QUgAAAAAecFAgAAAAECAAAAMwAgSQAAwA4AIAMAAAAzACBJAADADgAgSgAAvg4AIAFCAADdEQAwAgAAADMAIEIAAL4OACACAAAAlAwAIEIAAL0OACAK6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACGKBQAAlgznBSLiBQIAxAoAIeMFAQCyCgAh5AUBAIQKACHlBSAAogoAIecFAgDFCgAhCwkAAL8OACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIYoFAACWDOcFIuIFAgDECgAh4wUBALIKACHkBQEAhAoAIeUFIACiCgAh5wUCAMUKACEFSQAA2BEAIEoAANsRACDcBgAA2REAIN0GAADaEQAg4gYAACEAIAsJAADBDgAg6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAA5wUC4gUCAAAAAeMFAQAAAAHkBQEAAAAB5QUgAAAAAecFAgAAAAEDSQAA2BEAINwGAADZEQAg4gYAACEAIBMTAADoCgAgGAAA5QoAIBkAAPQKACAaAADmCgAgKgAA6QoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ4FAQAAAAGfBQEAAAABoAUBAAAAAaEFAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAECAAAASAAgSQAAyg4AIAMAAABIACBJAADKDgAgSgAAyQ4AIAFCAADXEQAwAgAAAEgAIEIAAMkOACACAAAArgoAIEIAAMgOACAO6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ4FAQCyCgAhnwUBALIKACGgBQEAsgoAIaEFAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhExMAALcKACAYAAC0CgAgGQAA8goAIBoAALUKACAqAAC4CgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ4FAQCyCgAhnwUBALIKACGgBQEAsgoAIaEFAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhExMAAOgKACAYAADlCgAgGQAA9AoAIBoAAOYKACAqAADpCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAARcaAADNCgAgIwAAzAoAICQAAM4KACAmAACiCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAY8FAQAAAAGQBQEAAAABkwUCAAAAAZsFAAAAqQUCnwUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaYFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAECAAAAZwAgSQAA0w4AIAMAAABnACBJAADTDgAgSgAA0g4AIAFCAADWEQAwAgAAAGcAIEIAANIOACACAAAAwQoAIEIAANEOACAT6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGPBQEAsgoAIZAFAQCECgAhkwUCAMQKACGbBQAAwwqpBSKfBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaYFAQCyCgAhqQUCAMQKACGqBQIAxAoAIasFAgDFCgAhrAUCAMUKACGtBQEAsgoAIa4FAQCyCgAhFxoAAMgKACAjAADHCgAgJAAAyQoAICYAAKALACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIY8FAQCyCgAhkAUBAIQKACGTBQIAxAoAIZsFAADDCqkFIp8FAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpgUBALIKACGpBQIAxAoAIaoFAgDECgAhqwUCAMUKACGsBQIAxQoAIa0FAQCyCgAhrgUBALIKACEXGgAAzQoAICMAAMwKACAkAADOCgAgJgAAogsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkAUBAAAAAZMFAgAAAAGbBQAAAKkFAp8FAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGmBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABCxoAAOEOACAgAACJDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ8FAQAAAAH8BUAAAAABggYQAAAAAawGAQAAAAGtBgEAAAABAgAAAFoAIEkAAOAOACADAAAAWgAgSQAA4A4AIEoAAN4OACABQgAA1REAMBEBAAC1CQAgGgAAxAgAICAAANYJACDlBAAA1QkAMOYEAABXABDnBAAA1QkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh-AQBALMJACH_BCAA8QcAIZ8FAQAAAAH8BUAA5wcAIYIGEADjCAAhrAYBALsIACGtBgEAhggAIdIGAADUCQAgAgAAAFoAIEIAAN4OACACAAAA3A4AIEIAAN0OACAN5QQAANsOADDmBAAA3A4AEOcEAADbDgAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH_BCAA8QcAIZ8FAQC7CAAh_AVAAOcHACGCBhAA4wgAIawGAQC7CAAhrQYBAIYIACEN5QQAANsOADDmBAAA3A4AEOcEAADbDgAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH_BCAA8QcAIZ8FAQC7CAAh_AVAAOcHACGCBhAA4wgAIawGAQC7CAAhrQYBAIYIACEJ6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGfBQEAhAoAIfwFQACFCgAhggYQAOwLACGsBgEAhAoAIa0GAQCECgAhCxoAAN8OACAgAACHDgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGfBQEAhAoAIfwFQACFCgAhggYQAOwLACGsBgEAhAoAIa0GAQCECgAhBUkAANARACBKAADTEQAg3AYAANERACDdBgAA0hEAIOIGAAChAQAgCxoAAOEOACAgAACJDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ8FAQAAAAH8BUAAAAABggYQAAAAAawGAQAAAAGtBgEAAAABA0kAANARACDcBgAA0REAIOIGAAChAQAgDQgAAAC5BgLoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYAFAQAAAAGEBQEAAAABigUAAAC6BgKVBgEAAAABmAYBAAAAAbcGAQAAAAG6BkAAAAABAgAAAJUBACBJAADvDgAgAwAAAJUBACBJAADvDgAgSgAA7g4AIAFCAADPEQAwEgEAALUJACAIAADDCbkGIuUEAADCCQAw5gQAAJMBABDnBAAAwgkAMOgEAQAAAAHrBEAA5wcAIewEQADnBwAh-AQBALMJACH8BAEAhggAIf8EIADFCQAhgAUBAIYIACGEBQEAhwgAIYoFAADECboGIpUGAQCHCAAhmAYBAIYIACG3BgEAhggAIboGQACICAAhAgAAAJUBACBCAADuDgAgAgAAAOoOACBCAADrDgAgEQgAAMMJuQYi5QQAAOkOADDmBAAA6g4AEOcEAADpDgAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH8BAEAhggAIf8EIADFCQAhgAUBAIYIACGEBQEAhwgAIYoFAADECboGIpUGAQCHCAAhmAYBAIYIACG3BgEAhggAIboGQACICAAhEQgAAMMJuQYi5QQAAOkOADDmBAAA6g4AEOcEAADpDgAw6AQBALsIACHrBEAA5wcAIewEQADnBwAh-AQBALMJACH8BAEAhggAIf8EIADFCQAhgAUBAIYIACGEBQEAhwgAIYoFAADECboGIpUGAQCHCAAhmAYBAIYIACG3BgEAhggAIboGQACICAAhDQgAAOwOuQYi6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAA3gsAIYAFAQCECgAhhAUBALIKACGKBQAA7Q66BiKVBgEAsgoAIZgGAQCECgAhtwYBAIQKACG6BkAAswsAIQHfBgAAALkGAgHfBgAAALoGAg0IAADsDrkGIugEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAN4LACGABQEAhAoAIYQFAQCyCgAhigUAAO0OugYilQYBALIKACGYBgEAhAoAIbcGAQCECgAhugZAALMLACENCAAAALkGAugEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYQFAQAAAAGKBQAAALoGApUGAQAAAAGYBgEAAAABtwYBAAAAAboGQAAAAAEP6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAYQFAQAAAAGEBgEAAAABhQYBAAAAAYYGAQAAAAGHBgEAAAABiAYBAAAAAYkGAQAAAAGKBgEAAAABzwYAAADPBgLQBiAAAAAB0QYgAAAAAQIAAAABACBJAAD8DgAgAwAAAAEAIEkAAPwOACBKAAD7DgAgAUIAAM4RADAUAQAA6AcAIOUEAADGCQAw5gQAAJABABDnBAAAxgkAMOgEAQAAAAHrBEAAiAgAIewEQACICAAh-AQBALsIACH8BAEAhggAIYQFAQCGCAAhhAYBAIYIACGFBgEAhggAIYYGAQCGCAAhhwYBAIcIACGIBgEAhggAIYkGAQCHCAAhigYBAIYIACHPBgAAxwnPBiLQBiAAxQkAIdEGIADFCQAhAgAAAAEAIEIAAPsOACACAAAA-A4AIEIAAPkOACAT5QQAAPcOADDmBAAA-A4AEOcEAAD3DgAw6AQBALsIACHrBEAAiAgAIewEQACICAAh-AQBALsIACH8BAEAhggAIYQFAQCGCAAhhAYBAIYIACGFBgEAhggAIYYGAQCGCAAhhwYBAIcIACGIBgEAhggAIYkGAQCHCAAhigYBAIYIACHPBgAAxwnPBiLQBiAAxQkAIdEGIADFCQAhE-UEAAD3DgAw5gQAAPgOABDnBAAA9w4AMOgEAQC7CAAh6wRAAIgIACHsBEAAiAgAIfgEAQC7CAAh_AQBAIYIACGEBQEAhggAIYQGAQCGCAAhhQYBAIYIACGGBgEAhggAIYcGAQCHCAAhiAYBAIYIACGJBgEAhwgAIYoGAQCGCAAhzwYAAMcJzwYi0AYgAMUJACHRBiAAxQkAIQ_oBAEAhAoAIesEQACzCwAh7ARAALMLACH8BAEAhAoAIYQFAQCECgAhhAYBAIQKACGFBgEAhAoAIYYGAQCECgAhhwYBALIKACGIBgEAhAoAIYkGAQCyCgAhigYBAIQKACHPBgAA-g7PBiLQBiAA3gsAIdEGIADeCwAhAd8GAAAAzwYCD-gEAQCECgAh6wRAALMLACHsBEAAswsAIfwEAQCECgAhhAUBAIQKACGEBgEAhAoAIYUGAQCECgAhhgYBAIQKACGHBgEAsgoAIYgGAQCECgAhiQYBALIKACGKBgEAhAoAIc8GAAD6Ds8GItAGIADeCwAh0QYgAN4LACEP6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAYQFAQAAAAGEBgEAAAABhQYBAAAAAYYGAQAAAAGHBgEAAAABiAYBAAAAAYkGAQAAAAGKBgEAAAABzwYAAADPBgLQBiAAAAAB0QYgAAAAAQQTAACcCgAg6AQBAAAAAesEQAAAAAHsBEAAAAABAgAAAK8HACBJAAD9DgAgAwAAAI4BACBJAAD9DgAgSgAAgQ8AIAYAAACOAQAgEwAAjgoAIEIAAIEPACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACEEEwAAjgoAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIQUTAACTDwAg6AQBAAAAAesEQAAAAAHsBEAAAAABkwYQAAAAAQIAAAD8AQAgSQAAgg8AIAMAAAADACBJAACCDwAgSgAAhg8AIAcAAAADACATAACHDwAgQgAAhg8AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIZMGEADsCwAhBRMAAIcPACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACGTBhAA7AsAIQtJAACIDwAwSgAAjA8AMNwGAACJDwAw3QYAAIoPADDeBgAAiw8AIN8GAADIDAAw4AYAAMgMADDhBgAAyAwAMOIGAADIDAAw4wYAAI0PADDkBgAAywwAMAYRAACSDwAg6AQBAAAAAesEQAAAAAHsBEAAAAABkgUBAAAAAZMFAgAAAAECAAAABwAgSQAAkQ8AIAMAAAAHACBJAACRDwAgSgAAjw8AIAFCAADNEQAwAgAAAAcAIEIAAI8PACACAAAAzAwAIEIAAI4PACAF6AQBAIQKACHrBEAAhQoAIewEQACFCgAhkgUBAIQKACGTBQIAxAoAIQYRAACQDwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAhkgUBAIQKACGTBQIAxAoAIQVJAADIEQAgSgAAyxEAINwGAADJEQAg3QYAAMoRACDiBgAALwAgBhEAAJIPACDoBAEAAAAB6wRAAAAAAewEQAAAAAGSBQEAAAABkwUCAAAAAQNJAADIEQAg3AYAAMkRACDiBgAALwAgBEkAAIgPADDcBgAAiQ8AMN4GAACLDwAg4gYAAMgMADADSQAAgg8AINwGAACDDwAg4gYAAPwBACADSQAA_Q4AINwGAAD-DgAg4gYAAK8HACAESQAA8A4AMNwGAADxDgAw3gYAAPMOACDiBgAA9A4AMARJAADiDgAw3AYAAOMOADDeBgAA5Q4AIOIGAADmDgAwBEkAANQOADDcBgAA1Q4AMN4GAADXDgAg4gYAANgOADAESQAAyw4AMNwGAADMDgAw3gYAAM4OACDiBgAAvQoAMARJAADCDgAw3AYAAMMOADDeBgAAxQ4AIOIGAACqCgAwBEkAALcOADDcBgAAuA4AMN4GAAC6DgAg4gYAAJAMADAESQAAqA4AMNwGAACpDgAw3gYAAKsOACDiBgAArA4AMARJAADFDQAw3AYAAMYNADDeBgAAyA0AIOIGAADJDQAwBEkAALQNADDcBgAAtQ0AMN4GAAC3DQAg4gYAALgNADAESQAAqA0AMNwGAACpDQAw3gYAAKsNACDiBgAArA0AMARJAADDCwAw3AYAAMQLADDeBgAAxgsAIOIGAADHCwAwAgEAAJ0KACATAADMEAAgAgEAAJ0KACATAACeCgAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVJAADDEQAgSgAAxhEAINwGAADEEQAg3QYAAMURACDiBgAAFgAgA0kAAMMRACDcBgAAxBEAIOIGAAAWACAAAAAHSQAAvhEAIEoAAMERACDcBgAAvxEAIN0GAADAEQAg4AYAAAsAIOEGAAALACDiBgAADwAgA0kAAL4RACDcBgAAvxEAIOIGAAAPACAAAAAAAAAFSQAAuREAIEoAALwRACDcBgAAuhEAIN0GAAC7EQAg4gYAAKEBACADSQAAuREAINwGAAC6EQAg4gYAAKEBACAOAQAAnQoAIBMAAO8QACAbAADrEAAgHQAA9Q8AIB4AAOwQACAhAADtEAAgIgAA7hAAICcAAKYPACAoAACsCwAg-AQAAK0LACCUBgAArQsAIJUGAACtCwAglgYAAK0LACCXBgAArQsAIAAAAAAAAAAAAAAFSQAAtBEAIEoAALcRACDcBgAAtREAIN0GAAC2EQAg4gYAACEAIANJAAC0EQAg3AYAALURACDiBgAAIQAgAAAAAAAAAAAAAAVJAACvEQAgSgAAshEAINwGAACwEQAg3QYAALERACDiBgAAIQAgA0kAAK8RACDcBgAAsBEAIOIGAAAhACAAAAAAAAdJAACqEQAgSgAArREAINwGAACrEQAg3QYAAKwRACDgBgAACQAg4QYAAAkAIOIGAAAWACADSQAAqhEAINwGAACrEQAg4gYAABYAIAAAAAAABUkAAKURACBKAACoEQAg3AYAAKYRACDdBgAApxEAIOIGAAChAQAgA0kAAKURACDcBgAAphEAIOIGAAChAQAgChoAAM4PACAbAADrEAAgHAAAnQoAILkFAACtCwAg0QUAAK0LACDSBQAArQsAINMFAACtCwAg1AUAAK0LACDVBQAArQsAINYFAACtCwAgAAAABUkAAKARACBKAACjEQAg3AYAAKERACDdBgAAohEAIOIGAAD_BgAgA0kAAKARACDcBgAAoREAIOIGAAD_BgAgAAAAAAAAAAAFSQAAmxEAIEoAAJ4RACDcBgAAnBEAIN0GAACdEQAg4gYAAKEBACADSQAAmxEAINwGAACcEQAg4gYAAKEBACAAAAAAAAdJAACWEQAgSgAAmREAINwGAACXEQAg3QYAAJgRACDgBgAAUgAg4QYAAFIAIOIGAAD_BgAgA0kAAJYRACDcBgAAlxEAIOIGAAD_BgAgAAAABUkAAJERACBKAACUEQAg3AYAAJIRACDdBgAAkxEAIOIGAAD_BgAgA0kAAJERACDcBgAAkhEAIOIGAAD_BgAgAAAAAAAAAAAAAAHfBgAAAKwGAgAAAAAAAAAAAAAB3wYAAACvBgIB3wYAAAC3BgILSQAAqRAAMEoAAK0QADDcBgAAqhAAMN0GAACrEAAw3gYAAKwQACDfBgAA2A4AMOAGAADYDgAw4QYAANgOADDiBgAA2A4AMOMGAACuEAAw5AYAANsOADALAQAAig4AIBoAAOEOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAZ8FAQAAAAH8BUAAAAABggYQAAAAAa0GAQAAAAECAAAAWgAgSQAAsRAAIAMAAABaACBJAACxEAAgSgAAsBAAIAFCAACQEQAwAgAAAFoAIEIAALAQACACAAAA3A4AIEIAAK8QACAJ6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIZ8FAQCECgAh_AVAAIUKACGCBhAA7AsAIa0GAQCECgAhCwEAAIgOACAaAADfDgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIZ8FAQCECgAh_AVAAIUKACGCBhAA7AsAIa0GAQCECgAhCwEAAIoOACAaAADhDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGfBQEAAAAB_AVAAAAAAYIGEAAAAAGtBgEAAAABBEkAAKkQADDcBgAAqhAAMN4GAACsEAAg4gYAANgOADAAAAAHSQAAixEAIEoAAI4RACDcBgAAjBEAIN0GAACNEQAg4AYAAFIAIOEGAABSACDiBgAA_wYAIANJAACLEQAg3AYAAIwRACDiBgAA_wYAIAAAAAAAAAAAAAAAAAAAAAAAAAVJAACGEQAgSgAAiREAINwGAACHEQAg3QYAAIgRACDiBgAA_wYAIANJAACGEQAg3AYAAIcRACDiBgAA_wYAIAAAAAAAAAHfBgAAAMUGAgtJAADUEAAwSgAA2BAAMNwGAADVEAAw3QYAANYQADDeBgAA1xAAIN8GAADmCwAw4AYAAOYLADDhBgAA5gsAMOIGAADmCwAw4wYAANkQADDkBgAA6QsAMBoLAADtDwAgEAAA-QwAIBEAAPoMACASAAD7DAAgFQAA_AwAIBYAAP0MACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADwBQKvBQEAAAABuQUBAAAAAdwFEAAAAAHdBRAAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAECAAAAIQAgSQAA3BAAIAMAAAAhACBJAADcEAAgSgAA2xAAIAFCAACFEQAwAgAAACEAIEIAANsQACACAAAA6gsAIEIAANoQACAU6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEaCwAA7A8AIBAAAPALACARAADxCwAgEgAA8gsAIBUAAPMLACAWAAD0CwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEaCwAA7Q8AIBAAAPkMACARAAD6DAAgEgAA-wwAIBUAAPwMACAWAAD9DAAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA8AUCrwUBAAAAAbkFAQAAAAHcBRAAAAAB3QUQAAAAAe0FAQAAAAHuBQEAAAAB8AUgAAAAAfEFIAAAAAHyBSAAAAAB8wUBAAAAAfQFAQAAAAH1BUAAAAABBEkAANQQADDcBgAA1RAAMN4GAADXEAAg4gYAAOYLADAAAAAAAAAB3wYAAADKBgIB3wYAAADNBgIAAAAFSQAAgBEAIEoAAIMRACDcBgAAgREAIN0GAACCEQAg4gYAAP8GACADSQAAgBEAINwGAACBEQAg4gYAAP8GACADGgAAzg8AIB0AAPUPACC5BQAArQsAIAoaAADODwAgwgUAAK0LACDDBQAArQsAIMQFAACtCwAgxQUAAK0LACDHBQAArQsAIMgFAACtCwAgyQUAAK0LACDKBQAArQsAIMsFAACtCwAgBAEAAJ0KACAaAADODwAgIAAA9BAAIPgEAACtCwAgAhoAAM4PACCKBgAArQsAIAAOBQAAnQoAIBMAAPYQACAYAAD1EAAgGQAA9RAAIBoAAM4PACAqAACmDwAgngUAAK0LACCfBQAArQsAIKAFAACtCwAgoQUAAK0LACCiBQAArQsAIKMFAACtCwAgpAUAAK0LACClBQAArQsAIAURAADyEAAgGAAA9RAAIC0AAKYPACAuAAD2EAAgLwAA9hAAIAsJAAD3EAAgFwAAqwsAIDAAAPYQACAxAADMEAAgMgAA7xAAILAFAACtCwAg2AUAAK0LACDZBQAArQsAINoFAACtCwAg2wUAAK0LACDdBQAArQsAIAQRAADyEAAgGgAAzg8AICcAAKYPACC5BQAArQsAIAkfAAClDwAguQUAAK0LACD7BQAArQsAIK8GAACtCwAgsAYAAK0LACCxBgAArQsAILIGAACtCwAgswYAAK0LACC0BgAArQsAIAMXAACrCwAgKwAArAsAICwAAKwLACAADQsAAPgQACAPAAD5EAAgEAAA-hAAIBEAAPsQACASAACnDwAgFQAAngoAIBYAAPwQACCvBQAArQsAIN0FAACtCwAg7AUAAK0LACDzBQAArQsAIPQFAACtCwAg9QUAAK0LACAGCAAA_RAAIA0AAP4QACAOAADeEAAg_wQAAK0LACC5BQAArQsAILoFAACtCwAgBw4AAN4QACC5BQAArQsAIPMFAACtCwAg9AUAAK0LACDBBgAArQsAIMIGAACtCwAgwwYAAK0LACAAAAAOBQAAnQoAIAYAAP0QACAHAACsDwAgCgAA_BAAIAsAAP8QACCFBQAArQsAIIYFAACtCwAguQUAAK0LACDtBQAArQsAIPMFAACtCwAg9AUAAK0LACCqBgAArQsAILwGAACtCwAgvQYAAK0LACAAAB4hAACYDwAgJwAAmQ8AICgAAJoPACAzAACUDwAgNAAAlQ8AIDYAAJcPACA3AACbDwAgOAAAnA8AIDkAAJ0PACA6AACeDwAgOwAAnw8AIDwAAKAPACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYAFAQAAAAGBBQEAAAABggUBAAAAAYMFQAAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGIBQAAAIgFAooFAAAAigUCiwVAAAAAAYwFQAAAAAGNBUAAAAABjgUCAAAAAQIAAAD_BgAgSQAAgBEAIAMAAABSACBJAACAEQAgSgAAhBEAICAAAABSACAhAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNAAAtwsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACBCAACEEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEeIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA2AAC5CwAgNwAAvQsAIDgAAL4LACA5AAC_CwAgOgAAwAsAIDsAAMELACA8AADCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEU6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA8AUCrwUBAAAAAbkFAQAAAAHcBRAAAAAB3QUQAAAAAe0FAQAAAAHuBQEAAAAB8AUgAAAAAfEFIAAAAAHyBSAAAAAB8wUBAAAAAfQFAQAAAAH1BUAAAAABHiEAAJgPACAnAACZDwAgKAAAmg8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAgAAAP8GACBJAACGEQAgAwAAAFIAIEkAAIYRACBKAACKEQAgIAAAAFIAICEAALoLACAnAAC7CwAgKAAAvAsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIEIAAIoRACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4hAAC6CwAgJwAAuwsAICgAALwLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4hAACYDwAgJwAAmQ8AICgAAJoPACAzAACUDwAgNAAAlQ8AIDUAAJYPACA3AACbDwAgOAAAnA8AIDkAAJ0PACA6AACeDwAgOwAAnw8AIDwAAKAPACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYAFAQAAAAGBBQEAAAABggUBAAAAAYMFQAAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGIBQAAAIgFAooFAAAAigUCiwVAAAAAAYwFQAAAAAGNBUAAAAABjgUCAAAAAQIAAAD_BgAgSQAAixEAIAMAAABSACBJAACLEQAgSgAAjxEAICAAAABSACAhAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNAAAtwsAIDUAALgLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACBCAACPEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEeIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNwAAvQsAIDgAAL4LACA5AAC_CwAgOgAAwAsAIDsAAMELACA8AADCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEJ6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGfBQEAAAAB_AVAAAAAAYIGEAAAAAGtBgEAAAABHiEAAJgPACAnAACZDwAgKAAAmg8AIDMAAJQPACA0AACVDwAgNQAAlg8AIDYAAJcPACA3AACbDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAgAAAP8GACBJAACREQAgAwAAAFIAIEkAAJERACBKAACVEQAgIAAAAFIAICEAALoLACAnAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIEIAAJURACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4hAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNAAAtwsAIDUAALgLACA2AAC5CwAgNwAAvQsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4hAACYDwAgJwAAmQ8AICgAAJoPACAzAACUDwAgNAAAlQ8AIDUAAJYPACA2AACXDwAgNwAAmw8AIDgAAJwPACA6AACeDwAgOwAAnw8AIDwAAKAPACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYAFAQAAAAGBBQEAAAABggUBAAAAAYMFQAAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGIBQAAAIgFAooFAAAAigUCiwVAAAAAAYwFQAAAAAGNBUAAAAABjgUCAAAAAQIAAAD_BgAgSQAAlhEAIAMAAABSACBJAACWEQAgSgAAmhEAICAAAABSACAhAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNAAAtwsAIDUAALgLACA2AAC5CwAgNwAAvQsAIDgAAL4LACA6AADACwAgOwAAwQsAIDwAAMILACBCAACaEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEeIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOgAAwAsAIDsAAMELACA8AADCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEbAQAAixAAIBMAAKUOACAbAACgDgAgHQAAow4AIB4AAKEOACAhAACiDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAYoFAAAAkAYCggYQAAAAAYsGAQAAAAGMBgEAAAABjQYBAAAAAY4GAQAAAAGQBhAAAAABkQYQAAAAAZIGEAAAAAGTBhAAAAABlAYBAAAAAZUGAQAAAAGWBkAAAAABlwZAAAAAAQIAAAChAQAgSQAAmxEAIAMAAABMACBJAACbEQAgSgAAnxEAIB0AAABMACABAACKEAAgEwAA1g0AIBsAANENACAdAADUDQAgHgAA0g0AICEAANMNACAnAADXDQAgKAAA2A0AIEIAAJ8RACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEbAQAAihAAIBMAANYNACAbAADRDQAgHQAA1A0AIB4AANINACAhAADTDQAgJwAA1w0AICgAANgNACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEeIQAAmA8AICcAAJkPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA8AACgDwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABgQUBAAAAAYIFAQAAAAGDBUAAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABiAUAAACIBQKKBQAAAIoFAosFQAAAAAGMBUAAAAABjQVAAAAAAY4FAgAAAAECAAAA_wYAIEkAAKARACADAAAAUgAgSQAAoBEAIEoAAKQRACAgAAAAUgAgIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA8AADCCwAgQgAApBEAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhHiEAALoLACAnAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgPAAAwgsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhGwEAAIsQACATAAClDgAgHQAAow4AIB4AAKEOACAhAACiDgAgIgAApA4AICcAAKYOACAoAACnDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGKBQAAAJAGAoIGEAAAAAGLBgEAAAABjAYBAAAAAY0GAQAAAAGOBgEAAAABkAYQAAAAAZEGEAAAAAGSBhAAAAABkwYQAAAAAZQGAQAAAAGVBgEAAAABlgZAAAAAAZcGQAAAAAECAAAAoQEAIEkAAKURACADAAAATAAgSQAApREAIEoAAKkRACAdAAAATAAgAQAAihAAIBMAANYNACAdAADUDQAgHgAA0g0AICEAANMNACAiAADVDQAgJwAA1w0AICgAANgNACBCAACpEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhGwEAAIoQACATAADWDQAgHQAA1A0AIB4AANINACAhAADTDQAgIgAA1Q0AICcAANcNACAoAADYDQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhCwgAAMUPACANAACLDQAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGyBSAAAAABuQUBAAAAAboFAQAAAAG8BQAAALwFAgIAAAAWACBJAACqEQAgAwAAAAkAIEkAAKoRACBKAACuEQAgDQAAAAkAIAgAAMQPACANAADgCwAgQgAArhEAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAN4LACGyBSAAogoAIbkFAQCyCgAhugUBALIKACG8BQAA3Qu8BSILCAAAxA8AIA0AAOALACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIADeCwAhsgUgAKIKACG5BQEAsgoAIboFAQCyCgAhvAUAAN0LvAUiGwsAAO0PACAPAAD4DAAgEQAA-gwAIBIAAPsMACAVAAD8DAAgFgAA_QwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAPAFAq8FAQAAAAG5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAECAAAAIQAgSQAArxEAIAMAAAAfACBJAACvEQAgSgAAsxEAIB0AAAAfACALAADsDwAgDwAA7wsAIBEAAPELACASAADyCwAgFQAA8wsAIBYAAPQLACBCAACzEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIewFAQCyCgAh7QUBAIQKACHuBQEAhAoAIfAFIACiCgAh8QUgAKIKACHyBSAAogoAIfMFAQCyCgAh9AUBALIKACH1BUAAswsAIRsLAADsDwAgDwAA7wsAIBEAAPELACASAADyCwAgFQAA8wsAIBYAAPQLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhGwsAAO0PACAPAAD4DAAgEAAA-QwAIBIAAPsMACAVAAD8DAAgFgAA_QwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAPAFAq8FAQAAAAG5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAECAAAAIQAgSQAAtBEAIAMAAAAfACBJAAC0EQAgSgAAuBEAIB0AAAAfACALAADsDwAgDwAA7wsAIBAAAPALACASAADyCwAgFQAA8wsAIBYAAPQLACBCAAC4EQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIewFAQCyCgAh7QUBAIQKACHuBQEAhAoAIfAFIACiCgAh8QUgAKIKACHyBSAAogoAIfMFAQCyCgAh9AUBALIKACH1BUAAswsAIRsLAADsDwAgDwAA7wsAIBAAAPALACASAADyCwAgFQAA8wsAIBYAAPQLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhGwEAAIsQACATAAClDgAgGwAAoA4AIB0AAKMOACAhAACiDgAgIgAApA4AICcAAKYOACAoAACnDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGKBQAAAJAGAoIGEAAAAAGLBgEAAAABjAYBAAAAAY0GAQAAAAGOBgEAAAABkAYQAAAAAZEGEAAAAAGSBhAAAAABkwYQAAAAAZQGAQAAAAGVBgEAAAABlgZAAAAAAZcGQAAAAAECAAAAoQEAIEkAALkRACADAAAATAAgSQAAuREAIEoAAL0RACAdAAAATAAgAQAAihAAIBMAANYNACAbAADRDQAgHQAA1A0AICEAANMNACAiAADVDQAgJwAA1w0AICgAANgNACBCAAC9EQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhGwEAAIoQACATAADWDQAgGwAA0Q0AIB0AANQNACAhAADTDQAgIgAA1Q0AICcAANcNACAoAADYDQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhFQUAAKINACAGAACnDQAgBwAAow0AIAoAAKQNACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAAC_BgK5BQEAAAAB7QUBAAAAAfAFIAAAAAHzBQEAAAAB9AUBAAAAAaoGAgAAAAG7BgEAAAABvAYBAAAAAb0GAQAAAAECAAAADwAgSQAAvhEAIAMAAAALACBJAAC-EQAgSgAAwhEAIBcAAAALACAFAACgDQAgBgAAzwsAIAcAANALACAKAADRCwAgQgAAwhEAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhuwYBAIQKACG8BgEAsgoAIb0GAQCyCgAhFQUAAKANACAGAADPCwAgBwAA0AsAIAoAANELACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBALIKACGGBQEAsgoAIYoFAADNC78GIrkFAQCyCgAh7QUBALIKACHwBSAAogoAIfMFAQCyCgAh9AUBALIKACGqBgIAxQoAIbsGAQCECgAhvAYBALIKACG9BgEAsgoAIQsIAADFDwAgDgAAjA0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABsgUgAAAAAbkFAQAAAAG6BQEAAAABvAUAAAC8BQICAAAAFgAgSQAAwxEAIAMAAAAJACBJAADDEQAgSgAAxxEAIA0AAAAJACAIAADEDwAgDgAA4QsAIEIAAMcRACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIADeCwAhsgUgAKIKACG5BQEAsgoAIboFAQCyCgAhvAUAAN0LvAUiCwgAAMQPACAOAADhCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAA3gsAIbIFIACiCgAhuQUBALIKACG6BQEAsgoAIbwFAADdC7wFIhcJAADaDwAgFwAA5wwAIDAAAOgMACAyAADqDAAg6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA4gUCsAUBAAAAAdcFAQAAAAHYBQEAAAAB2QUBAAAAAdoFAQAAAAHbBRAAAAAB3AUQAAAAAd0FEAAAAAHeBQIAAAAB3wUCAAAAAeAFAgAAAAECAAAALwAgSQAAyBEAIAMAAAAtACBJAADIEQAgSgAAzBEAIBkAAAAtACAJAADZDwAgFwAApwwAIDAAAKgMACAyAACqDAAgQgAAzBEAIOgEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAKUM4gUisAUBALIKACHXBQEAhAoAIdgFAQCyCgAh2QUBALIKACHaBQEAsgoAIdsFEADaCgAh3AUQAOwLACHdBRAA2goAId4FAgDECgAh3wUCAMQKACHgBQIAxAoAIRcJAADZDwAgFwAApwwAIDAAAKgMACAyAACqDAAg6AQBAIQKACHqBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAApQziBSKwBQEAsgoAIdcFAQCECgAh2AUBALIKACHZBQEAsgoAIdoFAQCyCgAh2wUQANoKACHcBRAA7AsAId0FEADaCgAh3gUCAMQKACHfBQIAxAoAIeAFAgDECgAhBegEAQAAAAHrBEAAAAAB7ARAAAAAAZIFAQAAAAGTBQIAAAABD-gEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAGEBQEAAAABhAYBAAAAAYUGAQAAAAGGBgEAAAABhwYBAAAAAYgGAQAAAAGJBgEAAAABigYBAAAAAc8GAAAAzwYC0AYgAAAAAdEGIAAAAAENCAAAALkGAugEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYQFAQAAAAGKBQAAALoGApUGAQAAAAGYBgEAAAABtwYBAAAAAboGQAAAAAEbAQAAixAAIBMAAKUOACAbAACgDgAgHQAAow4AIB4AAKEOACAiAACkDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAYoFAAAAkAYCggYQAAAAAYsGAQAAAAGMBgEAAAABjQYBAAAAAY4GAQAAAAGQBhAAAAABkQYQAAAAAZIGEAAAAAGTBhAAAAABlAYBAAAAAZUGAQAAAAGWBkAAAAABlwZAAAAAAQIAAAChAQAgSQAA0BEAIAMAAABMACBJAADQEQAgSgAA1BEAIB0AAABMACABAACKEAAgEwAA1g0AIBsAANENACAdAADUDQAgHgAA0g0AICIAANUNACAnAADXDQAgKAAA2A0AIEIAANQRACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEbAQAAihAAIBMAANYNACAbAADRDQAgHQAA1A0AIB4AANINACAiAADVDQAgJwAA1w0AICgAANgNACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEJ6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ8FAQAAAAH8BUAAAAABggYQAAAAAawGAQAAAAGtBgEAAAABE-gEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkAUBAAAAAZMFAgAAAAGbBQAAAKkFAp8FAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGmBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABDugEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ4FAQAAAAGfBQEAAAABoAUBAAAAAaEFAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAEbCwAA7Q8AIA8AAPgMACAQAAD5DAAgEQAA-gwAIBUAAPwMACAWAAD9DAAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA8AUCrwUBAAAAAbkFAQAAAAHcBRAAAAAB3QUQAAAAAewFAQAAAAHtBQEAAAAB7gUBAAAAAfAFIAAAAAHxBSAAAAAB8gUgAAAAAfMFAQAAAAH0BQEAAAAB9QVAAAAAAQIAAAAhACBJAADYEQAgAwAAAB8AIEkAANgRACBKAADcEQAgHQAAAB8AIAsAAOwPACAPAADvCwAgEAAA8AsAIBEAAPELACAVAADzCwAgFgAA9AsAIEIAANwRACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhGwsAAOwPACAPAADvCwAgEAAA8AsAIBEAAPELACAVAADzCwAgFgAA9AsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAO0L8AUirwUBALIKACG5BQEAhAoAIdwFEADsCwAh3QUQANoKACHsBQEAsgoAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEK6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAYoFAAAA5wUC4gUCAAAAAeMFAQAAAAHkBQEAAAAB5QUgAAAAAecFAgAAAAEP6AQBAAAAAesEQAAAAAHsBEAAAAABmwUAAACaBgLjBQEAAAABmAYBAAAAAZsGAAAAmwYCnQYAAACdBgKeBgEAAAABnwaAAAAAAaAGIAAAAAGhBkAAAAABogZAAAAAAaMGQAAAAAGkBgEAAAABHicAAJkPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAgAAAP8GACBJAADfEQAgEugEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH9BAEAAAAB_wQgAAAAAYoFAAAAtwYCmwUAAACvBgK5BQEAAAABvgUQAAAAAfsFQAAAAAGvBhAAAAABsAYQAAAAAbEGAgAAAAGyBgIAAAABswYCAAAAAbQGQAAAAAG1BiAAAAABAgAAAPACACBJAADhEQAgAwAAAFIAIEkAAN8RACBKAADlEQAgIAAAAFIAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIEIAAOURACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4nAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIQMAAADzAgAgSQAA4REAIEoAAOgRACAUAAAA8wIAIEIAAOgRACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_wQgAKIKACGKBQAApxC3BiKbBQAAphCvBiK5BQEAsgoAIb4FEADsCwAh-wVAALMLACGvBhAA2goAIbAGEADaCgAhsQYCAMUKACGyBgIAxQoAIbMGAgDFCgAhtAZAALMLACG1BiAAogoAIRLoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_wQgAKIKACGKBQAApxC3BiKbBQAAphCvBiK5BQEAsgoAIb4FEADsCwAh-wVAALMLACGvBhAA2goAIbAGEADaCgAhsQYCAMUKACGyBgIAxQoAIbMGAgDFCgAhtAZAALMLACG1BiAAogoAIR4hAACYDwAgJwAAmQ8AICgAAJoPACAzAACUDwAgNAAAlQ8AIDUAAJYPACA2AACXDwAgNwAAmw8AIDgAAJwPACA5AACdDwAgOwAAnw8AIDwAAKAPACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYAFAQAAAAGBBQEAAAABggUBAAAAAYMFQAAAAAGEBQEAAAABhQUBAAAAAYYFAQAAAAGIBQAAAIgFAooFAAAAigUCiwVAAAAAAYwFQAAAAAGNBUAAAAABjgUCAAAAAQIAAAD_BgAgSQAA6REAIAMAAABSACBJAADpEQAgSgAA7REAICAAAABSACAhAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNAAAtwsAIDUAALgLACA2AAC5CwAgNwAAvQsAIDgAAL4LACA5AAC_CwAgOwAAwQsAIDwAAMILACBCAADtEQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEeIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDsAAMELACA8AADCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEXCQAA2g8AIBcAAOcMACAwAADoDAAgMQAA6QwAIOgEAQAAAAHqBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAOIFArAFAQAAAAHXBQEAAAAB2AUBAAAAAdkFAQAAAAHaBQEAAAAB2wUQAAAAAdwFEAAAAAHdBRAAAAAB3gUCAAAAAd8FAgAAAAHgBQIAAAABAgAAAC8AIEkAAO4RACADAAAALQAgSQAA7hEAIEoAAPIRACAZAAAALQAgCQAA2Q8AIBcAAKcMACAwAACoDAAgMQAAqQwAIEIAAPIRACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAAClDOIFIrAFAQCyCgAh1wUBAIQKACHYBQEAsgoAIdkFAQCyCgAh2gUBALIKACHbBRAA2goAIdwFEADsCwAh3QUQANoKACHeBQIAxAoAId8FAgDECgAh4AUCAMQKACEXCQAA2Q8AIBcAAKcMACAwAACoDAAgMQAAqQwAIOgEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAKUM4gUisAUBALIKACHXBQEAhAoAIdgFAQCyCgAh2QUBALIKACHaBQEAsgoAIdsFEADaCgAh3AUQAOwLACHdBRAA2goAId4FAgDECgAh3wUCAMQKACHgBQIAxAoAIRA8AQAAAAHoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABkgUBAAAAAZMFAgAAAAG5BQEAAAAB1wUBAAAAAf0FAQAAAAH-BQEAAAAB_wUBAAAAAYAGAQAAAAGBBhAAAAABggYQAAAAAYMGEAAAAAET6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAY8FAQAAAAGQBQEAAAABkwUCAAAAAZsFAAAAqQUCogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAEO6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKdBQEAAAABngUBAAAAAaAFAQAAAAGhBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpQUBAAAAARLoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAACQBgKCBhAAAAABiwYBAAAAAYwGAQAAAAGNBgEAAAABjgYBAAAAAZAGEAAAAAGRBhAAAAABkgYQAAAAAZMGEAAAAAGUBgEAAAABlQYBAAAAAZYGQAAAAAGXBkAAAAABCxoAAPQPACDoBAEAAAAB6wRAAAAAAewEQAAAAAGKBQAAAPkFAp8FAQAAAAG5BQEAAAABzgUQAAAAAc8FAQAAAAH3BQAAAPcFAvkFgAAAAAECAAAAwgQAIEkAAPcRACAbAQAAixAAIBMAAKUOACAbAACgDgAgHgAAoQ4AICEAAKIOACAiAACkDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAYoFAAAAkAYCggYQAAAAAYsGAQAAAAGMBgEAAAABjQYBAAAAAY4GAQAAAAGQBhAAAAABkQYQAAAAAZIGEAAAAAGTBhAAAAABlAYBAAAAAZUGAQAAAAGWBkAAAAABlwZAAAAAAQIAAAChAQAgSQAA-REAIAMAAABOACBJAAD3EQAgSgAA_REAIA0AAABOACAaAADzDwAgQgAA_REAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIYoFAACXDvkFIp8FAQCECgAhuQUBALIKACHOBRAA7AsAIc8FAQCECgAh9wUAAJYO9wUi-QWAAAAAAQsaAADzDwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAhigUAAJcO-QUinwUBAIQKACG5BQEAsgoAIc4FEADsCwAhzwUBAIQKACH3BQAAlg73BSL5BYAAAAABAwAAAEwAIEkAAPkRACBKAACAEgAgHQAAAEwAIAEAAIoQACATAADWDQAgGwAA0Q0AIB4AANINACAhAADTDQAgIgAA1Q0AICcAANcNACAoAADYDQAgQgAAgBIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIRsBAACKEAAgEwAA1g0AIBsAANENACAeAADSDQAgIQAA0w0AICIAANUNACAnAADXDQAgKAAA2A0AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIRDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAADRBQKfBQEAAAABuQUBAAAAAcwFAQAAAAHNBQEAAAABzgUQAAAAAc8FAQAAAAHRBQEAAAAB0gUBAAAAAdMFAQAAAAHVBUAAAAAB1gVAAAAAAQXoBAEAAAAB6wRAAAAAAfoFAQAAAAH7BUAAAAAB_AVAAAAAARUFAACiDQAgBgAApw0AIAoAAKQNACALAAClDQAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAAvwYCuQUBAAAAAe0FAQAAAAHwBSAAAAAB8wUBAAAAAfQFAQAAAAGqBgIAAAABuwYBAAAAAbwGAQAAAAG9BgEAAAABAgAAAA8AIEkAAIMSACAeIQAAmA8AICcAAJkPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABgQUBAAAAAYIFAQAAAAGDBUAAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABiAUAAACIBQKKBQAAAIoFAosFQAAAAAGMBUAAAAABjQVAAAAAAY4FAgAAAAECAAAA_wYAIEkAAIUSACADAAAAUgAgSQAAhRIAIEoAAIkSACAgAAAAUgAgIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgQgAAiRIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhHiEAALoLACAnAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhEOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAL8GArkFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAbsGAQAAAAG9BgEAAAABGwsAAO0PACAPAAD4DAAgEAAA-QwAIBEAAPoMACASAAD7DAAgFQAA_AwAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAPAFAq8FAQAAAAG5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAECAAAAIQAgSQAAixIAIAMAAAAfACBJAACLEgAgSgAAjxIAIB0AAAAfACALAADsDwAgDwAA7wsAIBAAAPALACARAADxCwAgEgAA8gsAIBUAAPMLACBCAACPEgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCECgAhhgUBAIQKACGKBQAA7QvwBSKvBQEAsgoAIbkFAQCECgAh3AUQAOwLACHdBRAA2goAIewFAQCyCgAh7QUBAIQKACHuBQEAhAoAIfAFIACiCgAh8QUgAKIKACHyBSAAogoAIfMFAQCyCgAh9AUBALIKACH1BUAAswsAIRsLAADsDwAgDwAA7wsAIBAAAPALACARAADxCwAgEgAA8gsAIBUAAPMLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhA-gEAQAAAAHqBAEAAAAB_wQgAAAAAQUNgAAAAAHoBAEAAAABsAUBAAAAAbEFAgAAAAGyBSAAAAABEOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAGKBQAAAMUGArkFAQAAAAHqBQEAAAAB7QUBAAAAAfAFIAAAAAHzBQEAAAAB9AUBAAAAAaoGAgAAAAHABgEAAAABwQYBAAAAAcIGAQAAAAHDBgEAAAABAgAAAOQBACBJAACSEgAgCugEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGGBQEAAAABsQUCAAAAAegFAQAAAAHpBQEAAAAB6gUBAAAAAesFIAAAAAEJKwAAqQsAICwAAKoLACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_QQBAAAAAf4EIAAAAAH_BCAAAAABAgAAAJcHACBJAACVEgAgAwAAAEoAIEkAAJUSACBKAACZEgAgCwAAAEoAICsAAKQKACAsAAClCgAgQgAAmRIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_QQBAIQKACH-BCAAogoAIf8EIACiCgAhCSsAAKQKACAsAAClCgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH9BAEAhAoAIf4EIACiCgAh_wQgAKIKACEI6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZ0FAQAAAAGlBgIAAAABpgYCAAAAAacGAgAAAAEL6AQBAAAAAesEQAAAAAGPBQEAAAABkAUBAAAAAZEFAQAAAAGTBQIAAAABlAUQAAAAAZYFAAAAlgUDlwUCAAAAAZgFAgAAAAGZBQIAAAABBgEAAMsQACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABkwYQAAAAAQIAAAD8AQAgSQAAnBIAIAMAAAADACBJAACcEgAgSgAAoBIAIAgAAAADACABAADKEAAgQgAAoBIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhkwYQAOwLACEGAQAAyhAAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhkwYQAOwLACEF6AQBAAAAAesEQAAAAAHsBEAAAAABkwUCAAAAAb8GAQAAAAEbAQAAixAAIBsAAKAOACAdAACjDgAgHgAAoQ4AICEAAKIOACAiAACkDgAgJwAApg4AICgAAKcOACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAAB_wQgAAAAAYoFAAAAkAYCggYQAAAAAYsGAQAAAAGMBgEAAAABjQYBAAAAAY4GAQAAAAGQBhAAAAABkQYQAAAAAZIGEAAAAAGTBhAAAAABlAYBAAAAAZUGAQAAAAGWBkAAAAABlwZAAAAAAQIAAAChAQAgSQAAohIAIBPoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABjwUBAAAAAZAFAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpwUBAAAAAakFAgAAAAGqBQIAAAABqwUCAAAAAawFAgAAAAGtBQEAAAABrgUBAAAAAQMAAABMACBJAACiEgAgSgAApxIAIB0AAABMACABAACKEAAgGwAA0Q0AIB0AANQNACAeAADSDQAgIQAA0w0AICIAANUNACAnAADXDQAgKAAA2A0AIEIAAKcSACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEbAQAAihAAIBsAANENACAdAADUDQAgHgAA0g0AICEAANMNACAiAADVDQAgJwAA1w0AICgAANgNACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAsgoAIf8EIACiCgAhigUAAM8NkAYiggYQAOwLACGLBgEAhAoAIYwGAQCECgAhjQYBAIQKACGOBgEAhAoAIZAGEADsCwAhkQYQAOwLACGSBhAA7AsAIZMGEADsCwAhlAYBALIKACGVBgEAsgoAIZYGQACzCwAhlwZAALMLACEQPAEAAAAB6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZMFAgAAAAGfBQEAAAABuQUBAAAAAdcFAQAAAAH9BQEAAAAB_gUBAAAAAf8FAQAAAAGABgEAAAABgQYQAAAAAYIGEAAAAAGDBhAAAAABEugEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA4gUCsAUBAAAAAdcFAQAAAAHYBQEAAAAB2QUBAAAAAdoFAQAAAAHbBRAAAAAB3AUQAAAAAd0FEAAAAAHeBQIAAAAB3wUCAAAAAeAFAgAAAAEeIQAAmA8AICcAAJkPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDgAAJwPACA5AACdDwAgOgAAng8AIDsAAJ8PACA8AACgDwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABgQUBAAAAAYIFAQAAAAGDBUAAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABiAUAAACIBQKKBQAAAIoFAosFQAAAAAGMBUAAAAABjQVAAAAAAY4FAgAAAAECAAAA_wYAIEkAAKoSACADAAAAUgAgSQAAqhIAIEoAAK4SACAgAAAAUgAgIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDgAAL4LACA5AAC_CwAgOgAAwAsAIDsAAMELACA8AADCCwAgQgAArhIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhHiEAALoLACAnAAC7CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhCugEAQAAAAHrBEAAAAAB7ARAAAAAAfgEAQAAAAGKBQAAAOcFAuIFAgAAAAHjBQEAAAAB5AUBAAAAAeUFIAAAAAHnBQIAAAABBOgEAQAAAAHpBAEAAAAB6wRAAAAAAewEQAAAAAEVBQAAog0AIAYAAKcNACAHAACjDQAgCwAApQ0AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAL8GArkFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAbsGAQAAAAG8BgEAAAABvQYBAAAAAQIAAAAPACBJAACxEgAgAwAAAAsAIEkAALESACBKAAC1EgAgFwAAAAsAIAUAAKANACAGAADPCwAgBwAA0AsAIAsAANILACBCAAC1EgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCyCgAhhgUBALIKACGKBQAAzQu_BiK5BQEAsgoAIe0FAQCyCgAh8AUgAKIKACHzBQEAsgoAIfQFAQCyCgAhqgYCAMUKACG7BgEAhAoAIbwGAQCyCgAhvQYBALIKACEVBQAAoA0AIAYAAM8LACAHAADQCwAgCwAA0gsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhuwYBAIQKACG8BgEAsgoAIb0GAQCyCgAhA-gEAQAAAAH_BCAAAAABugUBAAAAAQMAAAAlACBJAACSEgAgSgAAuRIAIBIAAAAlACBCAAC5EgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACGKBQAA0hDFBiK5BQEAsgoAIeoFAQCECgAh7QUBAIQKACHwBSAAogoAIfMFAQCyCgAh9AUBALIKACGqBgIAxAoAIcAGAQCECgAhwQYBALIKACHCBgEAsgoAIcMGAQCyCgAhEOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAhigUAANIQxQYiuQUBALIKACHqBQEAhAoAIe0FAQCECgAh8AUgAKIKACHzBQEAsgoAIfQFAQCyCgAhqgYCAMQKACHABgEAhAoAIcEGAQCyCgAhwgYBALIKACHDBgEAsgoAIRToBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADwBQK5BQEAAAAB3AUQAAAAAd0FEAAAAAHsBQEAAAAB7QUBAAAAAe4FAQAAAAHwBSAAAAAB8QUgAAAAAfIFIAAAAAHzBQEAAAAB9AUBAAAAAfUFQAAAAAEI6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGyBSAAAAABuQUBAAAAAbwFAAAAvAUCAwAAAAsAIEkAAIMSACBKAAC-EgAgFwAAAAsAIAUAAKANACAGAADPCwAgCgAA0QsAIAsAANILACBCAAC-EgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYUFAQCyCgAhhgUBALIKACGKBQAAzQu_BiK5BQEAsgoAIe0FAQCyCgAh8AUgAKIKACHzBQEAsgoAIfQFAQCyCgAhqgYCAMUKACG7BgEAhAoAIbwGAQCyCgAhvQYBALIKACEVBQAAoA0AIAYAAM8LACAKAADRCwAgCwAA0gsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAsgoAIYYFAQCyCgAhigUAAM0LvwYiuQUBALIKACHtBQEAsgoAIfAFIACiCgAh8wUBALIKACH0BQEAsgoAIaoGAgDFCgAhuwYBAIQKACG8BgEAsgoAIb0GAQCyCgAhEOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABhQUBAAAAAYYFAQAAAAGKBQAAAL8GArkFAQAAAAHtBQEAAAAB8AUgAAAAAfMFAQAAAAH0BQEAAAABqgYCAAAAAbwGAQAAAAG9BgEAAAABFwkAANoPACAwAADoDAAgMQAA6QwAIDIAAOoMACDoBAEAAAAB6gQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADiBQKwBQEAAAAB1wUBAAAAAdgFAQAAAAHZBQEAAAAB2gUBAAAAAdsFEAAAAAHcBRAAAAAB3QUQAAAAAd4FAgAAAAHfBQIAAAAB4AUCAAAAAQIAAAAvACBJAADAEgAgFAUAAOcKACATAADoCgAgGAAA5QoAIBkAAPQKACAaAADmCgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYoFAAAAnQUCmwUAAACbBQKdBQEAAAABngUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaUFAQAAAAECAAAASAAgSQAAwhIAIAMAAABGACBJAADCEgAgSgAAxhIAIBYAAABGACAFAAC2CgAgEwAAtwoAIBgAALQKACAZAADyCgAgGgAAtQoAIEIAAMYSACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACxCp0FIpsFAACwCpsFIp0FAQCECgAhngUBALIKACGfBQEAsgoAIaAFAQCyCgAhoQUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGlBQEAsgoAIRQFAAC2CgAgEwAAtwoAIBgAALQKACAZAADyCgAgGgAAtQoAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhigUAALEKnQUimwUAALAKmwUinQUBAIQKACGeBQEAsgoAIZ8FAQCyCgAhoAUBALIKACGhBQEAsgoAIaIFAQCyCgAhowUBALIKACGkBQEAsgoAIaUFAQCyCgAhE-gEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGPBQEAAAABkwUCAAAAAZsFAAAAqQUCnwUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaYFAQAAAAGnBQEAAAABqQUCAAAAAaoFAgAAAAGrBQIAAAABrAUCAAAAAa0FAQAAAAGuBQEAAAABC-gEAQAAAAHrBEAAAAABjwUBAAAAAZEFAQAAAAGSBQEAAAABkwUCAAAAAZQFEAAAAAGWBQAAAJYFA5cFAgAAAAGYBQIAAAABmQUCAAAAARQFAADnCgAgGAAA5QoAIBkAAPQKACAaAADmCgAgKgAA6QoAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ4FAQAAAAGfBQEAAAABoAUBAAAAAaEFAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGlBQEAAAABAgAAAEgAIEkAAMkSACADAAAARgAgSQAAyRIAIEoAAM0SACAWAAAARgAgBQAAtgoAIBgAALQKACAZAADyCgAgGgAAtQoAICoAALgKACBCAADNEgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGKBQAAsQqdBSKbBQAAsAqbBSKdBQEAhAoAIZ4FAQCyCgAhnwUBALIKACGgBQEAsgoAIaEFAQCyCgAhogUBALIKACGjBQEAsgoAIaQFAQCyCgAhpQUBALIKACEUBQAAtgoAIBgAALQKACAZAADyCgAgGgAAtQoAICoAALgKACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIYoFAACxCp0FIpsFAACwCpsFIp0FAQCECgAhngUBALIKACGfBQEAsgoAIaAFAQCyCgAhoQUBALIKACGiBQEAsgoAIaMFAQCyCgAhpAUBALIKACGlBQEAsgoAIQvoBAEAAAAB6wRAAAAAAY8FAQAAAAGQBQEAAAABkgUBAAAAAZMFAgAAAAGUBRAAAAABlgUAAACWBQOXBQIAAAABmAUCAAAAAZkFAgAAAAEDAAAALQAgSQAAwBIAIEoAANESACAZAAAALQAgCQAA2Q8AIDAAAKgMACAxAACpDAAgMgAAqgwAIEIAANESACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAAClDOIFIrAFAQCyCgAh1wUBAIQKACHYBQEAsgoAIdkFAQCyCgAh2gUBALIKACHbBRAA2goAIdwFEADsCwAh3QUQANoKACHeBQIAxAoAId8FAgDECgAh4AUCAMQKACEXCQAA2Q8AIDAAAKgMACAxAACpDAAgMgAAqgwAIOgEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAKUM4gUisAUBALIKACHXBQEAhAoAIdgFAQCyCgAh2QUBALIKACHaBQEAsgoAIdsFEADaCgAh3AUQAOwLACHdBRAA2goAId4FAgDECgAh3wUCAMQKACHgBQIAxAoAIQjoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABkgUBAAAAAaUGAgAAAAGmBgIAAAABpwYCAAAAAQkXAACoCwAgKwAAqQsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH9BAEAAAAB_gQgAAAAAf8EIAAAAAECAAAAlwcAIEkAANMSACADAAAASgAgSQAA0xIAIEoAANcSACALAAAASgAgFwAAowoAICsAAKQKACBCAADXEgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH9BAEAhAoAIf4EIACiCgAh_wQgAKIKACEJFwAAowoAICsAAKQKACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_gQgAKIKACH_BCAAogoAIQ7oBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABigUAAACdBQKbBQAAAJsFAp4FAQAAAAGfBQEAAAABoAUBAAAAAaEFAQAAAAGiBQEAAAABowUBAAAAAaQFAQAAAAGlBQEAAAABHiEAAJgPACAnAACZDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAgAAAP8GACBJAADZEgAgGwEAAIsQACATAAClDgAgGwAAoA4AIB0AAKMOACAeAAChDgAgIQAAog4AICIAAKQOACAnAACmDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGKBQAAAJAGAoIGEAAAAAGLBgEAAAABjAYBAAAAAY0GAQAAAAGOBgEAAAABkAYQAAAAAZEGEAAAAAGSBhAAAAABkwYQAAAAAZQGAQAAAAGVBgEAAAABlgZAAAAAAZcGQAAAAAECAAAAoQEAIEkAANsSACAJFwAAqAsAICwAAKoLACDoBAEAAAAB6wRAAAAAAewEQAAAAAH8BAEAAAAB_QQBAAAAAf4EIAAAAAH_BCAAAAABAgAAAJcHACBJAADdEgAgFwkAANoPACAXAADnDAAgMQAA6QwAIDIAAOoMACDoBAEAAAAB6gQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAYUFAQAAAAGGBQEAAAABigUAAADiBQKwBQEAAAAB1wUBAAAAAdgFAQAAAAHZBQEAAAAB2gUBAAAAAdsFEAAAAAHcBRAAAAAB3QUQAAAAAd4FAgAAAAHfBQIAAAAB4AUCAAAAAQIAAAAvACBJAADfEgAgDREAAKQLACAYAADlDAAgLQAApQsAIC4AAKYLACDoBAEAAAAB6wRAAAAAAewEQAAAAAH_BCAAAAABkgUBAAAAAZ0FAQAAAAGlBgIAAAABpgYCAAAAAacGAgAAAAECAAAAQwAgSQAA4RIAIA0RAACkCwAgGAAA5QwAIC0AAKULACAvAACnCwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZIFAQAAAAGdBQEAAAABpQYCAAAAAaYGAgAAAAGnBgIAAAABAgAAAEMAIEkAAOMSACADAAAALQAgSQAA3xIAIEoAAOcSACAZAAAALQAgCQAA2Q8AIBcAAKcMACAxAACpDAAgMgAAqgwAIEIAAOcSACDoBAEAhAoAIeoEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAAClDOIFIrAFAQCyCgAh1wUBAIQKACHYBQEAsgoAIdkFAQCyCgAh2gUBALIKACHbBRAA2goAIdwFEADsCwAh3QUQANoKACHeBQIAxAoAId8FAgDECgAh4AUCAMQKACEXCQAA2Q8AIBcAAKcMACAxAACpDAAgMgAAqgwAIOgEAQCECgAh6gQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAKUM4gUisAUBALIKACHXBQEAhAoAIdgFAQCyCgAh2QUBALIKACHaBQEAsgoAIdsFEADaCgAh3AUQAOwLACHdBRAA2goAId4FAgDECgAh3wUCAMQKACHgBQIAxAoAIQMAAABBACBJAADhEgAgSgAA6hIAIA8AAABBACARAACACwAgGAAA4wwAIC0AAIELACAuAACCCwAgQgAA6hIAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIf8EIACiCgAhkgUBAIQKACGdBQEAhAoAIaUGAgDECgAhpgYCAMQKACGnBgIAxAoAIQ0RAACACwAgGAAA4wwAIC0AAIELACAuAACCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZ0FAQCECgAhpQYCAMQKACGmBgIAxAoAIacGAgDECgAhAwAAAEEAIEkAAOMSACBKAADtEgAgDwAAAEEAIBEAAIALACAYAADjDAAgLQAAgQsAIC8AAIMLACBCAADtEgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZ0FAQCECgAhpQYCAMQKACGmBgIAxAoAIacGAgDECgAhDREAAIALACAYAADjDAAgLQAAgQsAIC8AAIMLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZIFAQCECgAhnQUBAIQKACGlBgIAxAoAIaYGAgDECgAhpwYCAMQKACEL6AQBAAAAAesEQAAAAAGQBQEAAAABkQUBAAAAAZIFAQAAAAGTBQIAAAABlAUQAAAAAZYFAAAAlgUDlwUCAAAAAZgFAgAAAAGZBQIAAAABHiEAAJgPACAoAACaDwAgMwAAlA8AIDQAAJUPACA1AACWDwAgNgAAlw8AIDcAAJsPACA4AACcDwAgOQAAnQ8AIDoAAJ4PACA7AACfDwAgPAAAoA8AIOgEAQAAAAHrBEAAAAAB7ARAAAAAAfwEAQAAAAH_BCAAAAABgAUBAAAAAYEFAQAAAAGCBQEAAAABgwVAAAAAAYQFAQAAAAGFBQEAAAABhgUBAAAAAYgFAAAAiAUCigUAAACKBQKLBUAAAAABjAVAAAAAAY0FQAAAAAGOBQIAAAABAgAAAP8GACBJAADvEgAgExEAAPUNACAaAADCDAAgPAEAAAAB6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZIFAQAAAAGTBQIAAAABnwUBAAAAAbkFAQAAAAHXBQEAAAAB_QUBAAAAAf4FAQAAAAH_BQEAAAABgAYBAAAAAYEGEAAAAAGCBhAAAAABgwYQAAAAAQIAAABjACBJAADxEgAgGwEAAIsQACATAAClDgAgGwAAoA4AIB0AAKMOACAeAAChDgAgIQAAog4AICIAAKQOACAoAACnDgAg6AQBAAAAAesEQAAAAAHsBEAAAAAB-AQBAAAAAf8EIAAAAAGKBQAAAJAGAoIGEAAAAAGLBgEAAAABjAYBAAAAAY0GAQAAAAGOBgEAAAABkAYQAAAAAZEGEAAAAAGSBhAAAAABkwYQAAAAAZQGAQAAAAGVBgEAAAABlgZAAAAAAZcGQAAAAAECAAAAoQEAIEkAAPMSACANEQAApAsAIBgAAOUMACAuAACmCwAgLwAApwsAIOgEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGSBQEAAAABnQUBAAAAAaUGAgAAAAGmBgIAAAABpwYCAAAAAQIAAABDACBJAAD1EgAgAwAAAFIAIEkAAO8SACBKAAD5EgAgIAAAAFIAICEAALoLACAoAAC8CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIEIAAPkSACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIR4hAAC6CwAgKAAAvAsAIDMAALYLACA0AAC3CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhgAUBAIQKACGBBQEAsgoAIYIFAQCyCgAhgwVAALMLACGEBQEAsgoAIYUFAQCyCgAhhgUBALIKACGIBQAAtAuIBSKKBQAAtQuKBSKLBUAAswsAIYwFQACzCwAhjQVAALMLACGOBQIAxQoAIQMAAABhACBJAADxEgAgSgAA_BIAIBUAAABhACARAADzDQAgGgAAtgwAIDwBAIQKACFCAAD8EgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZMFAgDECgAhnwUBAIQKACG5BQEAsgoAIdcFAQCECgAh_QUBAIQKACH-BQEAhAoAIf8FAQCECgAhgAYBAIQKACGBBhAA7AsAIYIGEADsCwAhgwYQAOwLACETEQAA8w0AIBoAALYMACA8AQCECgAh6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZMFAgDECgAhnwUBAIQKACG5BQEAsgoAIdcFAQCECgAh_QUBAIQKACH-BQEAhAoAIf8FAQCECgAhgAYBAIQKACGBBhAA7AsAIYIGEADsCwAhgwYQAOwLACEDAAAATAAgSQAA8xIAIEoAAP8SACAdAAAATAAgAQAAihAAIBMAANYNACAbAADRDQAgHQAA1A0AIB4AANINACAhAADTDQAgIgAA1Q0AICgAANgNACBCAAD_EgAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhGwEAAIoQACATAADWDQAgGwAA0Q0AIB0AANQNACAeAADSDQAgIQAA0w0AICIAANUNACAoAADYDQAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh-AQBALIKACH_BCAAogoAIYoFAADPDZAGIoIGEADsCwAhiwYBAIQKACGMBgEAhAoAIY0GAQCECgAhjgYBAIQKACGQBhAA7AsAIZEGEADsCwAhkgYQAOwLACGTBhAA7AsAIZQGAQCyCgAhlQYBALIKACGWBkAAswsAIZcGQACzCwAhAwAAAEEAIEkAAPUSACBKAACCEwAgDwAAAEEAIBEAAIALACAYAADjDAAgLgAAggsAIC8AAIMLACBCAACCEwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_wQgAKIKACGSBQEAhAoAIZ0FAQCECgAhpQYCAMQKACGmBgIAxAoAIacGAgDECgAhDREAAIALACAYAADjDAAgLgAAggsAIC8AAIMLACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH_BCAAogoAIZIFAQCECgAhnQUBAIQKACGlBgIAxAoAIaYGAgDECgAhpwYCAMQKACET6AQBAAAAAesEQAAAAAHsBEAAAAAB_wQgAAAAAZAFAQAAAAGTBQIAAAABmwUAAACpBQKfBQEAAAABogUBAAAAAaMFAQAAAAGkBQEAAAABpgUBAAAAAacFAQAAAAGpBQIAAAABqgUCAAAAAasFAgAAAAGsBQIAAAABrQUBAAAAAa4FAQAAAAEDAAAAUgAgSQAA2RIAIEoAAIYTACAgAAAAUgAgIQAAugsAICcAALsLACAzAAC2CwAgNAAAtwsAIDUAALgLACA2AAC5CwAgNwAAvQsAIDgAAL4LACA5AAC_CwAgOgAAwAsAIDsAAMELACA8AADCCwAgQgAAhhMAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhHiEAALoLACAnAAC7CwAgMwAAtgsAIDQAALcLACA1AAC4CwAgNgAAuQsAIDcAAL0LACA4AAC-CwAgOQAAvwsAIDoAAMALACA7AADBCwAgPAAAwgsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGABQEAhAoAIYEFAQCyCgAhggUBALIKACGDBUAAswsAIYQFAQCyCgAhhQUBALIKACGGBQEAsgoAIYgFAAC0C4gFIooFAAC1C4oFIosFQACzCwAhjAVAALMLACGNBUAAswsAIY4FAgDFCgAhAwAAAEwAIEkAANsSACBKAACJEwAgHQAAAEwAIAEAAIoQACATAADWDQAgGwAA0Q0AIB0AANQNACAeAADSDQAgIQAA0w0AICIAANUNACAnAADXDQAgQgAAiRMAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIRsBAACKEAAgEwAA1g0AIBsAANENACAdAADUDQAgHgAA0g0AICEAANMNACAiAADVDQAgJwAA1w0AIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCyCgAh_wQgAKIKACGKBQAAzw2QBiKCBhAA7AsAIYsGAQCECgAhjAYBAIQKACGNBgEAhAoAIY4GAQCECgAhkAYQAOwLACGRBhAA7AsAIZIGEADsCwAhkwYQAOwLACGUBgEAsgoAIZUGAQCyCgAhlgZAALMLACGXBkAAswsAIQMAAABKACBJAADdEgAgSgAAjBMAIAsAAABKACAXAACjCgAgLAAApQoAIEIAAIwTACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf0EAQCECgAh_gQgAKIKACH_BCAAogoAIQkXAACjCgAgLAAApQoAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_QQBAIQKACH-BCAAogoAIf8EIACiCgAhDugEAQAAAAHrBEAAAAAB7ARAAAAAAf8EIAAAAAGKBQAAAJ0FApsFAAAAmwUCnQUBAAAAAZ8FAQAAAAGgBQEAAAABoQUBAAAAAaIFAQAAAAGjBQEAAAABpAUBAAAAAaUFAQAAAAEeIQAAmA8AICcAAJkPACAoAACaDwAgMwAAlA8AIDUAAJYPACA2AACXDwAgNwAAmw8AIDgAAJwPACA5AACdDwAgOgAAng8AIDsAAJ8PACA8AACgDwAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGABQEAAAABgQUBAAAAAYIFAQAAAAGDBUAAAAABhAUBAAAAAYUFAQAAAAGGBQEAAAABiAUAAACIBQKKBQAAAIoFAosFQAAAAAGMBUAAAAABjQVAAAAAAY4FAgAAAAECAAAA_wYAIEkAAI4TACAE6AQBAAAAAeoEAQAAAAHrBEAAAAAB7ARAAAAAAQMAAABSACBJAACOEwAgSgAAkxMAICAAAABSACAhAAC6CwAgJwAAuwsAICgAALwLACAzAAC2CwAgNQAAuAsAIDYAALkLACA3AAC9CwAgOAAAvgsAIDkAAL8LACA6AADACwAgOwAAwQsAIDwAAMILACBCAACTEwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEeIQAAugsAICcAALsLACAoAAC8CwAgMwAAtgsAIDUAALgLACA2AAC5CwAgNwAAvQsAIDgAAL4LACA5AAC_CwAgOgAAwAsAIDsAAMELACA8AADCCwAg6AQBAIQKACHrBEAAhQoAIewEQACFCgAh_AQBAIQKACH_BCAAogoAIYAFAQCECgAhgQUBALIKACGCBQEAsgoAIYMFQACzCwAhhAUBALIKACGFBQEAsgoAIYYFAQCyCgAhiAUAALQLiAUiigUAALULigUiiwVAALMLACGMBUAAswsAIY0FQACzCwAhjgUCAMUKACEbCwAA7Q8AIA8AAPgMACAQAAD5DAAgEQAA-gwAIBIAAPsMACAWAAD9DAAg6AQBAAAAAesEQAAAAAHsBEAAAAAB_AQBAAAAAf8EIAAAAAGFBQEAAAABhgUBAAAAAYoFAAAA8AUCrwUBAAAAAbkFAQAAAAHcBRAAAAAB3QUQAAAAAewFAQAAAAHtBQEAAAAB7gUBAAAAAfAFIAAAAAHxBSAAAAAB8gUgAAAAAfMFAQAAAAH0BQEAAAAB9QVAAAAAAQIAAAAhACBJAACUEwAgBQEAAJsKACDoBAEAAAAB6wRAAAAAAewEQAAAAAH4BAEAAAABAgAAAK8HACBJAACWEwAgAwAAAB8AIEkAAJQTACBKAACaEwAgHQAAAB8AIAsAAOwPACAPAADvCwAgEAAA8AsAIBEAAPELACASAADyCwAgFgAA9AsAIEIAAJoTACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH8BAEAhAoAIf8EIACiCgAhhQUBAIQKACGGBQEAhAoAIYoFAADtC_AFIq8FAQCyCgAhuQUBAIQKACHcBRAA7AsAId0FEADaCgAh7AUBALIKACHtBQEAhAoAIe4FAQCECgAh8AUgAKIKACHxBSAAogoAIfIFIACiCgAh8wUBALIKACH0BQEAsgoAIfUFQACzCwAhGwsAAOwPACAPAADvCwAgEAAA8AsAIBEAAPELACASAADyCwAgFgAA9AsAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfwEAQCECgAh_wQgAKIKACGFBQEAhAoAIYYFAQCECgAhigUAAO0L8AUirwUBALIKACG5BQEAhAoAIdwFEADsCwAh3QUQANoKACHsBQEAsgoAIe0FAQCECgAh7gUBAIQKACHwBSAAogoAIfEFIACiCgAh8gUgAKIKACHzBQEAsgoAIfQFAQCyCgAh9QVAALMLACEDAAAAjgEAIEkAAJYTACBKAACdEwAgBwAAAI4BACABAACNCgAgQgAAnRMAIOgEAQCECgAh6wRAAIUKACHsBEAAhQoAIfgEAQCECgAhBQEAAI0KACDoBAEAhAoAIesEQACFCgAh7ARAAIUKACH4BAEAhAoAIQEBAAIODAAtIZgBHCeZASEomgEXMwQDNI8BEjWSAQE2lgEqN5sBEDifASs5ogEYOqUBGjupASw8qgEIAwEAAgwAKRMIBAIEAAMRAAUGCQAGDAAoF0QVMIYBJDGHAQQyiAEgCAsKBwwAFA8mDRAsDxEwBRI0EBU4ERY7CQQIDAgMAAwNHgsOIgYGBQACBg0IBxAIChQJCxcHDAAKAggACAkABgMHGAAKGQALGgABCwAHAg0jAA4kAAIMAA4OJwYBDigAAQkABgIBAAIJAAYCCQAGFAASAwEAAgwAExM5EQETOgAFEDwAET0AEj4AFT8AFkAABgwAJxEABRgAFi2AASEugQEkL4IBJAQMACYXRRUrSRcsfBcHBXMCDAAlE3ckGAAWGUsWGk0YKnkhCgFWAgwAIxNkIBtPGR1eGh5VGyFYHCJgHyduIShvFwIaABgdURoDGgAYGwAZHFMCARoAGAMBXQIaABggAB0CDAAeH1scAR9cAAEaABgEDAAiEQAFGgAYJ2ghBRppGCMAFSRqICVrAiZsFwEnbQADE3AAJ3EAKHIABBEABSMAFSYAFyl4FQITegAqewADF30AK34ALH8AAy2DAQAuhAEAL4UBAAQXiQEAMIoBADGLAQAyjAEAARONAQABAZcBAgEBAAIBAQACCyGtAQAnrgEAKK8BADWrAQA2rAEAN7ABADixAQA5sgEAOrMBADu0AQA8tQEAAAEBAAIBAQACAwwAMk8AM1AANAAAAAMMADJPADNQADQAAAAFDAA6TwA9UAA-YQA7YgA8AAAAAAAFDAA6TwA9UAA-YQA7YgA8AAAFDABDTwBGUABHYQBEYgBFAAAAAAAFDABDTwBGUABHYQBEYgBFAQEAAgEBAAIFDABMTwBPUABQYQBNYgBOAAAAAAAFDABMTwBPUABQYQBNYgBOAgQAAxEABQIEAAMRAAUFDABVTwBYUABZYQBWYgBXAAAAAAAFDABVTwBYUABZYQBWYgBXAgUAAga0AggCBQACBroCCAUMAF5PAGFQAGJhAF9iAGAAAAAAAAUMAF5PAGFQAGJhAF9iAGACCAAICQAGAggACAkABgMMAGdPAGhQAGkAAAADDABnTwBoUABpAQHiAgIBAegCAgMMAG5PAG9QAHAAAAADDABuTwBvUABwAAAFDAB1TwB4UAB5YQB2YgB3AAAAAAAFDAB1TwB4UAB5YQB2YgB3AwGTAwIaABggAB0DAZkDAhoAGCAAHQUMAH5PAIEBUACCAWEAf2IAgAEAAAAAAAUMAH5PAIEBUACCAWEAf2IAgAEAAAAFDACIAU8AiwFQAIwBYQCJAWIAigEAAAAAAAUMAIgBTwCLAVAAjAFhAIkBYgCKAQIRAAUYABYCEQAFGAAWBQwAkQFPAJQBUACVAWEAkgFiAJMBAAAAAAAFDACRAU8AlAFQAJUBYQCSAWIAkwEBAQACAQEAAgMMAJoBTwCbAVAAnAEAAAADDACaAU8AmwFQAJwBAQHwAwIBAfYDAgUMAKEBTwCkAVAApQFhAKIBYgCjAQAAAAAABQwAoQFPAKQBUAClAWEAogFiAKMBARoAGAEaABgDDACqAU8AqwFQAKwBAAAAAwwAqgFPAKsBUACsAQIRAAUaABgCEQAFGgAYBQwAsQFPALQBUAC1AWEAsgFiALMBAAAAAAAFDACxAU8AtAFQALUBYQCyAWIAswEBAQACAQEAAgMMALoBTwC7AVAAvAEAAAADDAC6AU8AuwFQALwBARoAGAEaABgFDADBAU8AxAFQAMUBYQDCAWIAwwEAAAAAAAUMAMEBTwDEAVAAxQFhAMIBYgDDAQIL5AQHD-UEDQIL6wQHD-wEDQUMAMoBTwDNAVAAzgFhAMsBYgDMAQAAAAAABQwAygFPAM0BUADOAWEAywFiAMwBAQkABgEJAAYFDADTAU8A1gFQANcBYQDUAWIA1QEAAAAAAAUMANMBTwDWAVAA1wFhANQBYgDVAQIBAAIJAAYCAQACCQAGBQwA3AFPAN8BUADgAWEA3QFiAN4BAAAAAAAFDADcAU8A3wFQAOABYQDdAWIA3gEBCQAGAQkABgUMAOUBTwDoAVAA6QFhAOYBYgDnAQAAAAAABQwA5QFPAOgBUADpAWEA5gFiAOcBAxoAGBsAGRzABQIDGgAYGwAZHMYFAgUMAO4BTwDxAVAA8gFhAO8BYgDwAQAAAAAABQwA7gFPAPEBUADyAWEA7wFiAPABARoAGAEaABgDDAD3AU8A-AFQAPkBAAAAAwwA9wFPAPgBUAD5AQAAAAMMAP8BTwCAAlAAgQIAAAADDAD_AU8AgAJQAIECAQiJBggBCI8GCAMMAIYCTwCHAlAAiAIAAAADDACGAk8AhwJQAIgCAQsABwELAAcFDACNAk8AkAJQAJECYQCOAmIAjwIAAAAAAAUMAI0CTwCQAlAAkQJhAI4CYgCPAgUatwYYIwAVJLgGICW5BgImugYXBRrABhgjABUkwQYgJcIGAibDBhcFDACWAk8AmQJQAJoCYQCXAmIAmAIAAAAAAAUMAJYCTwCZAlAAmgJhAJcCYgCYAgQF1wYCGAAWGdUGFhrWBhgEBd8GAhgAFhndBhYa3gYYAwwAnwJPAKACUAChAgAAAAMMAJ8CTwCgAlAAoQIEEQAFIwAVJgAXKfEGFQQRAAUjABUmABcp9wYVBQwApgJPAKkCUACqAmEApwJiAKgCAAAAAAAFDACmAk8AqQJQAKoCYQCnAmIAqAIAAAUMAK8CTwCyAlAAswJhALACYgCxAgAAAAAABQwArwJPALICUACzAmEAsAJiALECAAADDAC4Ak8AuQJQALoCAAAAAwwAuAJPALkCUAC6AgEBAAIBAQACAwwAvwJPAMACUADBAgAAAAMMAL8CTwDAAlAAwQICCQAGFAASAgkABhQAEgMMAMYCTwDHAlAAyAIAAAADDADGAk8AxwJQAMgCPQIBPrYBAT-3AQFAuAEBQbkBAUO7AQFEvQEuRb4BL0bAAQFHwgEuSMMBMEvEAQFMxQEBTcYBLlHJATFSygE1U8wBNlTNATZV0AE2VtEBNlfSATZY1AE2WdYBLlrXATdb2QE2XNsBLl3cAThe3QE2X94BNmDfAS5j4gE5ZOMBP2XlAQ1m5gENZ-gBDWjpAQ1p6gENauwBDWvuAS5s7wFAbfEBDW7zAS5v9AFBcPUBDXH2AQ1y9wEuc_oBQnT7AUh1_QEDdv4BA3eAAgN4gQIDeYICA3qEAgN7hgIufIcCSX2JAgN-iwIuf4wCSoABjQIDgQGOAgOCAY8CLoMBkgJLhAGTAlGFAZQCBIYBlQIEhwGWAgSIAZcCBIkBmAIEigGaAgSLAZwCLowBnQJSjQGfAgSOAaECLo8BogJTkAGjAgSRAaQCBJIBpQIukwGoAlSUAakCWpUBqgIIlgGrAgiXAawCCJgBrQIImQGuAgiaAbACCJsBsgIunAGzAludAbYCCJ4BuAIunwG5AlygAbsCCKEBvAIIogG9Ai6jAcACXaQBwQJjpQHCAgmmAcMCCacBxAIJqAHFAgmpAcYCCaoByAIJqwHKAi6sAcsCZK0BzQIJrgHPAi6vAdACZbAB0QIJsQHSAgmyAdMCLrMB1gJmtAHXAmq1AdgCKrYB2QIqtwHaAiq4AdsCKrkB3AIqugHeAiq7AeACLrwB4QJrvQHkAiq-AeYCLr8B5wJswAHpAirBAeoCKsIB6wIuwwHuAm3EAe8CccUB8QIdxgHyAh3HAfUCHcgB9gIdyQH3Ah3KAfkCHcsB-wIuzAH8AnLNAf4CHc4BgAMuzwGBA3PQAYIDHdEBgwMd0gGEAy7TAYcDdNQBiAN61QGJAxzWAYoDHNcBiwMc2AGMAxzZAY0DHNoBjwMc2wGRAy7cAZIDe90BlQMc3gGXAy7fAZgDfOABmgMc4QGbAxziAZwDLuMBnwN95AGgA4MB5QGiA4QB5gGjA4QB5wGmA4QB6AGnA4QB6QGoA4QB6gGqA4QB6wGsAy7sAa0DhQHtAa8DhAHuAbEDLu8BsgOGAfABswOEAfEBtAOEAfIBtQMu8wG4A4cB9AG5A40B9QG6AxX2AbsDFfcBvAMV-AG9AxX5Ab4DFfoBwAMV-wHCAy78AcMDjgH9AcUDFf4BxwMu_wHIA48BgALJAxWBAsoDFYICywMugwLOA5ABhALPA5YBhQLQAyuGAtEDK4cC0gMriALTAyuJAtQDK4oC1gMriwLYAy6MAtkDlwGNAtsDK44C3QMujwLeA5gBkALfAyuRAuADK5IC4QMukwLkA5kBlALlA50BlQLmAxiWAucDGJcC6AMYmALpAxiZAuoDGJoC7AMYmwLuAy6cAu8DngGdAvIDGJ4C9AMunwL1A58BoAL3AxihAvgDGKIC-QMuowL8A6ABpAL9A6YBpQL_Ax-mAoAEH6cCggQfqAKDBB-pAoQEH6oChgQfqwKIBC6sAokEpwGtAosEH64CjQQurwKOBKgBsAKPBB-xApAEH7ICkQQuswKUBKkBtAKVBK0BtQKWBCC2ApcEILcCmAQguAKZBCC5ApoEILoCnAQguwKeBC68Ap8ErgG9AqEEIL4CowQuvwKkBK8BwAKlBCDBAqYEIMICpwQuwwKqBLABxAKrBLYBxQKsBCzGAq0ELMcCrgQsyAKvBCzJArAELMoCsgQsywK0BC7MArUEtwHNArcELM4CuQQuzwK6BLgB0AK7BCzRArwELNICvQQu0wLABLkB1ALBBL0B1QLDBBnWAsQEGdcCxgQZ2ALHBBnZAsgEGdoCygQZ2wLMBC7cAs0EvgHdAs8EGd4C0QQu3wLSBL8B4ALTBBnhAtQEGeIC1QQu4wLYBMAB5ALZBMYB5QLaBAbmAtsEBucC3AQG6ALdBAbpAt4EBuoC4AQG6wLiBC7sAuMExwHtAucEBu4C6QQu7wLqBMgB8ALtBAbxAu4EBvIC7wQu8wLyBMkB9ALzBM8B9QL0BA_2AvUED_cC9gQP-AL3BA_5AvgED_oC-gQP-wL8BC78Av0E0AH9Av8ED_4CgQUu_wKCBdEBgAODBQ-BA4QFD4IDhQUugwOIBdIBhAOJBdgBhQOKBRCGA4sFEIcDjAUQiAONBRCJA44FEIoDkAUQiwOSBS6MA5MF2QGNA5UFEI4DlwUujwOYBdoBkAOZBRCRA5oFEJIDmwUukwOeBdsBlAOfBeEBlQOgBQWWA6EFBZcDogUFmAOjBQWZA6QFBZoDpgUFmwOoBS6cA6kF4gGdA6sFBZ4DrQUunwOuBeMBoAOvBQWhA7AFBaIDsQUuowO0BeQBpAO1BeoBpQO2BRqmA7cFGqcDuAUaqAO5BRqpA7oFGqoDvAUaqwO-BS6sA78F6wGtA8IFGq4DxAUurwPFBewBsAPHBRqxA8gFGrIDyQUuswPMBe0BtAPNBfMBtQPPBRu2A9AFG7cD0gUbuAPTBRu5A9QFG7oD1gUbuwPYBS68A9kF9AG9A9sFG74D3QUuvwPeBfUBwAPfBRvBA-AFG8ID4QUuwwPkBfYBxAPlBfoBxQPnBfsBxgPoBfsBxwPrBfsByAPsBfsByQPtBfsBygPvBfsBywPxBS7MA_IF_AHNA_QF-wHOA_YFLs8D9wX9AdAD-AX7AdED-QX7AdID-gUu0wP9Bf4B1AP-BYIC1QP_BQfWA4AGB9cDgQYH2AOCBgfZA4MGB9oDhQYH2wOHBi7cA4gGgwLdA4sGB94DjQYu3wOOBoQC4AOQBgfhA5EGB-IDkgYu4wOVBoUC5AOWBokC5QOXBgvmA5gGC-cDmQYL6AOaBgvpA5sGC-oDnQYL6wOfBi7sA6AGigLtA6IGC-4DpAYu7wOlBosC8AOmBgvxA6cGC_IDqAYu8wOrBowC9AOsBpIC9QOtBiH2A64GIfcDrwYh-AOwBiH5A7EGIfoDswYh-wO1Bi78A7YGkwL9A7wGIf4DvgYu_wO_BpQCgATEBiGBBMUGIYIExgYugwTJBpUChATKBpsChQTLBheGBMwGF4cEzQYXiATOBheJBM8GF4oE0QYXiwTTBi6MBNQGnAKNBNkGF44E2wYujwTcBp0CkATgBheRBOEGF5IE4gYukwTlBp4ClATmBqIClQTnBiSWBOgGJJcE6QYkmATqBiSZBOsGJJoE7QYkmwTvBi6cBPAGowKdBPMGJJ4E9QYunwT2BqQCoAT4BiShBPkGJKIE-gYuowT9BqUCpAT-BqsCpQSABwKmBIEHAqcEgwcCqASEBwKpBIUHAqoEhwcCqwSJBy6sBIoHrAKtBIwHAq4EjgcurwSPB60CsASQBwKxBJEHArIEkgcuswSVB64CtASWB7QCtQSYBxa2BJkHFrcEmwcWuAScBxa5BJ0HFroEnwcWuwShBy68BKIHtQK9BKQHFr4EpgcuvwSnB7YCwASoBxbBBKkHFsIEqgcuwwStB7cCxASuB7sCxQSwBxLGBLEHEscEswcSyAS0BxLJBLUHEsoEtwcSywS5By7MBLoHvALNBLwHEs4EvgcuzwS_B70C0ATABxLRBMEHEtIEwgcu0wTFB74C1ATGB8IC1QTHBxHWBMgHEdcEyQcR2ATKBxHZBMsHEdoEzQcR2wTPBy7cBNAHwwLdBNIHEd4E1Acu3wTVB8QC4ATWBxHhBNcHEeIE2Acu4wTbB8UC5ATcB8kC"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer: Buffer2 } = await import("buffer");
  const wasmArray = Buffer2.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config2.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config2);
}

// generated/prisma/internal/prismaNamespace.ts
var prismaNamespace_exports = {};
__export(prismaNamespace_exports, {
  AddressesScalarFieldEnum: () => AddressesScalarFieldEnum,
  AnyNull: () => AnyNull2,
  BannersScalarFieldEnum: () => BannersScalarFieldEnum,
  BrandsScalarFieldEnum: () => BrandsScalarFieldEnum,
  CartItemsScalarFieldEnum: () => CartItemsScalarFieldEnum,
  CartsScalarFieldEnum: () => CartsScalarFieldEnum,
  CategoriesScalarFieldEnum: () => CategoriesScalarFieldEnum,
  CategoryProductsScalarFieldEnum: () => CategoryProductsScalarFieldEnum,
  ContactMessagesScalarFieldEnum: () => ContactMessagesScalarFieldEnum,
  CouponUsagesScalarFieldEnum: () => CouponUsagesScalarFieldEnum,
  CouponsScalarFieldEnum: () => CouponsScalarFieldEnum,
  DbNull: () => DbNull2,
  Decimal: () => Decimal2,
  FaqsScalarFieldEnum: () => FaqsScalarFieldEnum,
  InventoriesScalarFieldEnum: () => InventoriesScalarFieldEnum,
  JsonNull: () => JsonNull2,
  JsonNullValueFilter: () => JsonNullValueFilter,
  JsonNullValueInput: () => JsonNullValueInput,
  ModelName: () => ModelName,
  NotificationsScalarFieldEnum: () => NotificationsScalarFieldEnum,
  NullTypes: () => NullTypes2,
  NullsOrder: () => NullsOrder,
  OrderAddressesScalarFieldEnum: () => OrderAddressesScalarFieldEnum,
  OrderItemsScalarFieldEnum: () => OrderItemsScalarFieldEnum,
  OrdersScalarFieldEnum: () => OrdersScalarFieldEnum,
  PasswordResetScalarFieldEnum: () => PasswordResetScalarFieldEnum,
  PaymentsScalarFieldEnum: () => PaymentsScalarFieldEnum,
  PrismaClientInitializationError: () => PrismaClientInitializationError2,
  PrismaClientKnownRequestError: () => PrismaClientKnownRequestError2,
  PrismaClientRustPanicError: () => PrismaClientRustPanicError2,
  PrismaClientUnknownRequestError: () => PrismaClientUnknownRequestError2,
  PrismaClientValidationError: () => PrismaClientValidationError2,
  ProductImagesScalarFieldEnum: () => ProductImagesScalarFieldEnum,
  ProductReviewsScalarFieldEnum: () => ProductReviewsScalarFieldEnum,
  ProductVariantsScalarFieldEnum: () => ProductVariantsScalarFieldEnum,
  ProductsScalarFieldEnum: () => ProductsScalarFieldEnum,
  QueryMode: () => QueryMode,
  RefundsScalarFieldEnum: () => RefundsScalarFieldEnum,
  ShippingsScalarFieldEnum: () => ShippingsScalarFieldEnum,
  SiteSettingsScalarFieldEnum: () => SiteSettingsScalarFieldEnum,
  SizeChartMeasurementsScalarFieldEnum: () => SizeChartMeasurementsScalarFieldEnum,
  SizeChartsScalarFieldEnum: () => SizeChartsScalarFieldEnum,
  SortOrder: () => SortOrder,
  Sql: () => Sql2,
  StockManagementsScalarFieldEnum: () => StockManagementsScalarFieldEnum,
  StockOperationItemsScalarFieldEnum: () => StockOperationItemsScalarFieldEnum,
  StockOperationsScalarFieldEnum: () => StockOperationsScalarFieldEnum,
  TransactionIsolationLevel: () => TransactionIsolationLevel,
  UsersScalarFieldEnum: () => UsersScalarFieldEnum,
  WarehousesScalarFieldEnum: () => WarehousesScalarFieldEnum,
  WishlistItemsScalarFieldEnum: () => WishlistItemsScalarFieldEnum,
  WishlistsScalarFieldEnum: () => WishlistsScalarFieldEnum,
  defineExtension: () => defineExtension,
  empty: () => empty2,
  getExtensionContext: () => getExtensionContext,
  join: () => join2,
  prismaVersion: () => prismaVersion,
  raw: () => raw2,
  sql: () => sql
});
import * as runtime2 from "@prisma/client/runtime/client";
var PrismaClientKnownRequestError2 = runtime2.PrismaClientKnownRequestError;
var PrismaClientUnknownRequestError2 = runtime2.PrismaClientUnknownRequestError;
var PrismaClientRustPanicError2 = runtime2.PrismaClientRustPanicError;
var PrismaClientInitializationError2 = runtime2.PrismaClientInitializationError;
var PrismaClientValidationError2 = runtime2.PrismaClientValidationError;
var sql = runtime2.sqltag;
var empty2 = runtime2.empty;
var join2 = runtime2.join;
var raw2 = runtime2.raw;
var Sql2 = runtime2.Sql;
var Decimal2 = runtime2.Decimal;
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var prismaVersion = {
  client: "7.10.1",
  engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var DbNull2 = runtime2.DbNull;
var JsonNull2 = runtime2.JsonNull;
var AnyNull2 = runtime2.AnyNull;
var ModelName = {
  Addresses: "Addresses",
  Banners: "Banners",
  Brands: "Brands",
  Carts: "Carts",
  CartItems: "CartItems",
  Categories: "Categories",
  CategoryProducts: "CategoryProducts",
  ContactMessages: "ContactMessages",
  Coupons: "Coupons",
  CouponUsages: "CouponUsages",
  Faqs: "Faqs",
  Inventories: "Inventories",
  Notifications: "Notifications",
  Orders: "Orders",
  OrderAddresses: "OrderAddresses",
  OrderItems: "OrderItems",
  PasswordReset: "PasswordReset",
  Payments: "Payments",
  Products: "Products",
  ProductImages: "ProductImages",
  ProductReviews: "ProductReviews",
  ProductVariants: "ProductVariants",
  Refunds: "Refunds",
  Shippings: "Shippings",
  SiteSettings: "SiteSettings",
  SizeCharts: "SizeCharts",
  SizeChartMeasurements: "SizeChartMeasurements",
  StockManagements: "StockManagements",
  StockOperations: "StockOperations",
  StockOperationItems: "StockOperationItems",
  Users: "Users",
  Warehouses: "Warehouses",
  Wishlists: "Wishlists",
  WishlistItems: "WishlistItems"
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  ReadUncommitted: "ReadUncommitted",
  ReadCommitted: "ReadCommitted",
  RepeatableRead: "RepeatableRead",
  Serializable: "Serializable"
});
var AddressesScalarFieldEnum = {
  id: "id",
  userId: "userId",
  name: "name",
  phone: "phone",
  addressType: "addressType",
  addressLine: "addressLine",
  city: "city",
  district: "district",
  postalCode: "postalCode",
  country: "country",
  landmark: "landmark",
  deliveryInstructions: "deliveryInstructions",
  isDefaultBilling: "isDefaultBilling",
  isDefaultShipping: "isDefaultShipping",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var BannersScalarFieldEnum = {
  id: "id",
  title: "title",
  subtitle: "subtitle",
  description: "description",
  image: "image",
  mobileImage: "mobileImage",
  buttonText: "buttonText",
  buttonLink: "buttonLink",
  position: "position",
  startsAt: "startsAt",
  endsAt: "endsAt",
  displayOrder: "displayOrder",
  status: "status",
  altText: "altText",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var BrandsScalarFieldEnum = {
  id: "id",
  name: "name",
  slug: "slug",
  description: "description",
  logo: "logo",
  logoPublicId: "logoPublicId",
  banner: "banner",
  bannerPublicId: "bannerPublicId",
  website: "website",
  isFeatured: "isFeatured",
  displayOrder: "displayOrder",
  metaTitle: "metaTitle",
  metaDescription: "metaDescription",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CartsScalarFieldEnum = {
  id: "id",
  userId: "userId",
  totalAmount: "totalAmount",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CartItemsScalarFieldEnum = {
  id: "id",
  cartId: "cartId",
  variantId: "variantId",
  quantity: "quantity",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CategoriesScalarFieldEnum = {
  id: "id",
  creatorId: "creatorId",
  name: "name",
  slug: "slug",
  description: "description",
  image: "image",
  imagePublicId: "imagePublicId",
  parentId: "parentId",
  isFeatured: "isFeatured",
  displayOrder: "displayOrder",
  metaTitle: "metaTitle",
  metaDescription: "metaDescription",
  icon: "icon",
  isDeleted: "isDeleted",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CategoryProductsScalarFieldEnum = {
  id: "id",
  productId: "productId",
  categoryId: "categoryId",
  isDeleted: "isDeleted"
};
var ContactMessagesScalarFieldEnum = {
  id: "id",
  userId: "userId",
  name: "name",
  email: "email",
  phone: "phone",
  subject: "subject",
  message: "message",
  category: "category",
  status: "status",
  adminNote: "adminNote",
  repliedAt: "repliedAt",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CouponsScalarFieldEnum = {
  id: "id",
  code: "code",
  name: "name",
  description: "description",
  type: "type",
  value: "value",
  maxDiscount: "maxDiscount",
  minOrderAmount: "minOrderAmount",
  usageLimit: "usageLimit",
  usagePerUser: "usagePerUser",
  usedCount: "usedCount",
  startsAt: "startsAt",
  expiresAt: "expiresAt",
  firstOrderOnly: "firstOrderOnly",
  isDeleted: "isDeleted",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CouponUsagesScalarFieldEnum = {
  id: "id",
  couponId: "couponId",
  userId: "userId",
  orderId: "orderId",
  usedAt: "usedAt",
  couponCode: "couponCode",
  discountAmount: "discountAmount",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var FaqsScalarFieldEnum = {
  id: "id",
  question: "question",
  answer: "answer",
  category: "category",
  displayOrder: "displayOrder",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var InventoriesScalarFieldEnum = {
  id: "id",
  variantId: "variantId",
  warehouseId: "warehouseId",
  quantityOnHand: "quantityOnHand",
  quantityReserved: "quantityReserved",
  reOrderLevel: "reOrderLevel",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var NotificationsScalarFieldEnum = {
  id: "id",
  userId: "userId",
  title: "title",
  message: "message",
  type: "type",
  priority: "priority",
  channel: "channel",
  accountUrl: "accountUrl",
  metaData: "metaData",
  isRead: "isRead",
  readAt: "readAt",
  sentAt: "sentAt",
  failedAt: "failedAt",
  failureReason: "failureReason",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var OrdersScalarFieldEnum = {
  id: "id",
  orderNumber: "orderNumber",
  userId: "userId",
  customerName: "customerName",
  customerEmail: "customerEmail",
  customerPhone: "customerPhone",
  status: "status",
  subtotal: "subtotal",
  discountAmount: "discountAmount",
  shippingCost: "shippingCost",
  taxAmount: "taxAmount",
  totalAmount: "totalAmount",
  customerNote: "customerNote",
  adminNote: "adminNote",
  isDeleted: "isDeleted",
  confirmedAt: "confirmedAt",
  cancelledAt: "cancelledAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var OrderAddressesScalarFieldEnum = {
  id: "id",
  orderId: "orderId",
  name: "name",
  phone: "phone",
  addressLine: "addressLine",
  city: "city",
  district: "district",
  postalCode: "postalCode",
  country: "country",
  landmark: "landmark",
  deliveryInstructions: "deliveryInstructions",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var OrderItemsScalarFieldEnum = {
  id: "id",
  orderId: "orderId",
  variantId: "variantId",
  description: "description",
  categories: "categories",
  productName: "productName",
  productSlug: "productSlug",
  productImage: "productImage",
  sku: "sku",
  variantName: "variantName",
  quantity: "quantity",
  unitPrice: "unitPrice",
  discountAmount: "discountAmount",
  totalPrice: "totalPrice",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var PasswordResetScalarFieldEnum = {
  id: "id",
  userId: "userId",
  tokenHash: "tokenHash",
  expiresAt: "expiresAt",
  usedAt: "usedAt",
  createdAt: "createdAt"
};
var PaymentsScalarFieldEnum = {
  id: "id",
  orderId: "orderId",
  method: "method",
  status: "status",
  description: "description",
  amount: "amount",
  currency: "currency",
  gatewayInfo: "gatewayInfo",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ProductsScalarFieldEnum = {
  id: "id",
  brandId: "brandId",
  sizeChartId: "sizeChartId",
  name: "name",
  slug: "slug",
  shortDescription: "shortDescription",
  description: "description",
  price: "price",
  salePrice: "salePrice",
  image: "image",
  imagePublicId: "imagePublicId",
  status: "status",
  isFeatured: "isFeatured",
  isNewArrival: "isNewArrival",
  isBestSeller: "isBestSeller",
  metaTitle: "metaTitle",
  metaDescription: "metaDescription",
  isDeleted: "isDeleted",
  publishedAt: "publishedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ProductImagesScalarFieldEnum = {
  id: "id",
  productId: "productId",
  url: "url",
  imagePublicId: "imagePublicId",
  alt: "alt",
  logo: "logo",
  isPrimary: "isPrimary",
  sortOrder: "sortOrder",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ProductReviewsScalarFieldEnum = {
  id: "id",
  productId: "productId",
  userId: "userId",
  rating: "rating",
  title: "title",
  comment: "comment",
  isVerifiedPurchase: "isVerifiedPurchase",
  status: "status",
  helpfulContent: "helpfulContent",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ProductVariantsScalarFieldEnum = {
  id: "id",
  productId: "productId",
  sku: "sku",
  barcode: "barcode",
  color: "color",
  size: "size",
  colorCode: "colorCode",
  unit_cost: "unit_cost",
  price: "price",
  salePrice: "salePrice",
  stock: "stock",
  reservedStock: "reservedStock",
  lowStockThreshold: "lowStockThreshold",
  image: "image",
  imagePublicId: "imagePublicId",
  status: "status",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var RefundsScalarFieldEnum = {
  id: "id",
  orderId: "orderId",
  paymentId: "paymentId",
  refundNumber: "refundNumber",
  amount: "amount",
  currency: "currency",
  description: "description",
  status: "status",
  gatewayRefundId: "gatewayRefundId",
  transactionReference: "transactionReference",
  processedBy: "processedBy",
  requestedBy: "requestedBy",
  processedAt: "processedAt",
  completedAt: "completedAt",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ShippingsScalarFieldEnum = {
  id: "id",
  orderId: "orderId",
  courierName: "courierName",
  courierService: "courierService",
  trackingNumber: "trackingNumber",
  consignmentId: "consignmentId",
  status: "status",
  estimatedDelivery: "estimatedDelivery",
  shippingAt: "shippingAt",
  deliveredAt: "deliveredAt",
  trackingUrl: "trackingUrl",
  deliveryNote: "deliveryNote",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SiteSettingsScalarFieldEnum = {
  id: "id",
  key: "key",
  value: "value",
  group: "group",
  label: "label",
  description: "description",
  isPublic: "isPublic",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SizeChartsScalarFieldEnum = {
  id: "id",
  name: "name",
  description: "description",
  categoryId: "categoryId",
  unit: "unit",
  isActive: "isActive",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SizeChartMeasurementsScalarFieldEnum = {
  id: "id",
  sizeChartId: "sizeChartId",
  size: "size",
  measurements: "measurements",
  sortOrder: "sortOrder",
  isActive: "isActive"
};
var StockManagementsScalarFieldEnum = {
  id: "id",
  inventoryId: "inventoryId",
  orderId: "orderId",
  orderItemId: "orderItemId",
  performedById: "performedById",
  type: "type",
  quantity: "quantity",
  stockBefore: "stockBefore",
  stockAfter: "stockAfter",
  reservedBefore: "reservedBefore",
  reservedAfter: "reservedAfter",
  note: "note",
  isDeleted: "isDeleted",
  operationId: "operationId",
  referenceId: "referenceId",
  referenceType: "referenceType",
  reason: "reason",
  idempotencyKey: "idempotencyKey",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var StockOperationsScalarFieldEnum = {
  id: "id",
  type: "type",
  status: "status",
  warehouseId: "warehouseId",
  destinationWarehouseId: "destinationWarehouseId",
  orderId: "orderId",
  supplier: "supplier",
  reference: "reference",
  reason: "reason",
  note: "note",
  idempotencyKey: "idempotencyKey",
  createdById: "createdById",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var StockOperationItemsScalarFieldEnum = {
  id: "id",
  operationId: "operationId",
  inventoryId: "inventoryId",
  destinationInventoryId: "destinationInventoryId",
  variantId: "variantId",
  quantity: "quantity",
  unitCost: "unitCost",
  adjustmentType: "adjustmentType",
  previousQuantity: "previousQuantity",
  adjustedQuantity: "adjustedQuantity",
  resultingQuantity: "resultingQuantity",
  createdAt: "createdAt"
};
var UsersScalarFieldEnum = {
  id: "id",
  email: "email",
  name: "name",
  password: "password",
  googleId: "googleId",
  dateOfBirth: "dateOfBirth",
  phone: "phone",
  image: "image",
  imagePublicId: "imagePublicId",
  role: "role",
  status: "status",
  emailVerifiedAt: "emailVerifiedAt",
  phoneVerifiedAt: "phoneVerifiedAt",
  lastLoggedInAt: "lastLoggedInAt",
  isDeleted: "isDeleted",
  tokenVersion: "tokenVersion",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var WarehousesScalarFieldEnum = {
  id: "id",
  name: "name",
  code: "code",
  isDefault: "isDefault",
  isDeleted: "isDeleted",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var WishlistsScalarFieldEnum = {
  id: "id",
  userId: "userId",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var WishlistItemsScalarFieldEnum = {
  id: "id",
  wishlistId: "wishlistId",
  productId: "productId",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SortOrder = {
  asc: "asc",
  desc: "desc"
};
var JsonNullValueInput = {
  JsonNull: JsonNull2
};
var QueryMode = {
  default: "default",
  insensitive: "insensitive"
};
var NullsOrder = {
  first: "first",
  last: "last"
};
var JsonNullValueFilter = {
  DbNull: DbNull2,
  JsonNull: JsonNull2,
  AnyNull: AnyNull2
};
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
globalThis["__dirname"] = path2.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new PrismaPg({ connectionString });
var prisma = new PrismaClient({ adapter });

// src/modules/auth/auth.service.ts
import crypto from "crypto";
import "jsonwebtoken";

// src/errors/appError.ts
var AppError = class extends Error {
  statusCode;
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
};
var appError_default = AppError;

// src/modules/auth/auth.service.ts
import httpStatus from "http-status";

// src/lib/google.ts
import { OAuth2Client } from "google-auth-library";
var googleClient = new OAuth2Client(config.google_client_id);

// src/lib/nodeMailer.ts
import nodemailer from "nodemailer";
var transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "arifulislamofficial26@gmail.com",
    pass: config.smtp_pass
  }
});
var sendForgetPasswordEmail = async (receiverEmail, subject, receiverName, resetPasswordLink) => {
  try {
    const info = await transporter.sendMail({
      from: "arifulislamofficial26@gmail.com",
      to: receiverEmail,
      subject,
      html: `
<div style="margin:0; padding:30px 15px; background-color:#f4f6f8; font-family:Arial,Helvetica,sans-serif;">

  <div style="max-width:600px; margin:0 auto; background-color:#ffffff; border-radius:8px; overflow:hidden;">

    <!-- Header -->
    <div style="padding:25px 30px; text-align:center; background-color:#111827;">
      <h1 style="margin:0; color:#ffffff; font-size:25px; font-weight:700; letter-spacing:1px;">
        Chaity E-commerce
      </h1>
      <p style="margin:8px 0 0; color:#d1d5db; font-size:12px;">
        Your Shopping Destination
      </p>
    </div>

    <!-- Main Content -->
    <div style="padding:35px 30px;">

      <h2 style="margin:0 0 20px; color:#111827; font-size:23px; font-weight:700;">
        Reset Your Password
      </h2>

      <p style="margin:0 0 15px; color:#374151; font-size:15px; line-height:1.8;">
        Hello <strong>${receiverName || "Dear User"}</strong>,
      </p>

      <p style="margin:0 0 18px; color:#4b5563; font-size:14px; line-height:1.8;">
        We received a request to reset the password associated with your account. If you made this request, click the button below to create a new password.
      </p>

      <!-- Reset Button -->
      <div style="text-align:center; margin:30px 0;">
        <a href="${resetPasswordLink}"
           target="_blank"
           style="display:inline-block; padding:15px 35px; background-color:#2563eb; color:#ffffff; text-decoration:none; font-size:15px; font-weight:600; border-radius:6px;">
          Reset My Password
        </a>
      </div>

      <!-- Expiration Notice -->
      <div style="padding:15px 18px; margin:25px 0; background-color:#eff6ff; border-left:4px solid #2563eb; border-radius:4px;">
        <p style="margin:0; color:#1e40af; font-size:13px; line-height:1.7;">
          <strong>Important:</strong> This password reset link will expire in <strong>15 minutes</strong> for security reasons.
        </p>
      </div>

      <!-- Fallback Link -->
      <p style="margin:20px 0 8px; color:#4b5563; font-size:13px; line-height:1.7;">
        If the button above doesn't work, copy and paste the following link into your browser:
      </p>

      <p style="margin:0 0 22px; padding:12px; background-color:#f9fafb; border:1px solid #e5e7eb; border-radius:5px; font-size:12px; line-height:1.7; word-break:break-all;">
        <a href="${resetPasswordLink}" style="color:#2563eb; text-decoration:underline;">
          ${resetPasswordLink}
        </a>
      </p>

      <!-- Security Notice -->
      <div style="margin-top:25px;">
        <h3 style="margin:0 0 10px; color:#111827; font-size:15px;">
          Didn't Request a Password Reset?
        </h3>

        <p style="margin:0 0 18px; color:#6b7280; font-size:13px; line-height:1.8;">
          No worries! Your account is still secure. You can safely ignore this email. Your password will remain unchanged unless you use the reset link above.
        </p>

        <p style="margin:0; color:#6b7280; font-size:13px; line-height:1.8;">
          For your security, never share this password reset link with anyone. Our team will never ask you for your password or reset token.
        </p>
      </div>

      <!-- Sign-off -->
      <div style="margin-top:30px; padding-top:20px; border-top:1px solid #e5e7eb;">
        <p style="margin:0; color:#374151; font-size:14px; line-height:1.8;">
          Best regards,<br />
          <strong>Chaity E-commerce Security Team</strong>
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="padding:22px 30px; background-color:#f9fafb; border-top:1px solid #e5e7eb; text-align:center;">

      <p style="margin:0 0 10px; color:#374151; font-size:13px; font-weight:600;">
        Chaity E-commerce
      </p>

      <p style="margin:0 0 12px; color:#9ca3af; font-size:12px; line-height:1.7;">
        Secure shopping. Trusted experience.
      </p>

      <p style="margin:0 0 12px; font-size:12px;">
        <a href="https://chaity.com" style="color:#2563eb; text-decoration:none;">
          Visit Website
        </a>
        &nbsp;|&nbsp;
        <a href="mailto:support@chaity.com" style="color:#2563eb; text-decoration:none;">
          Contact Support
        </a>
      </p>

      <p style="margin:0; color:#9ca3af; font-size:11px; line-height:1.6;">
        \xA9 2026 Chaity E-commerce. All rights reserved.<br />
        This is an automated security notification. Please do not reply to this email.
      </p>

    </div>

  </div>

</div>
`
    });
    console.log("Sent to your inbox! ID:", info.messageId);
  } catch (error) {
    console.log(error);
  }
};

// src/modules/auth/auth.service.ts
var registerUserOnDB = async (payload) => {
  const { password } = payload;
  const name = payload.name.trim();
  const email2 = payload.email.toLowerCase().trim();
  const isUserExists = await prisma.users.findUnique({
    where: {
      email: email2
    }
  });
  if (isUserExists) {
    throw new appError_default(
      httpStatus.CONFLICT,
      "User with this email already exists!"
    );
  }
  const hashedPassword = await bcrypt.hash(
    password,
    Number(config.bcrypt_salt_rounds)
  );
  const user = await prisma.users.create({
    data: {
      name,
      email: email2,
      password: hashedPassword
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true
    }
  });
  return user;
};
var loginUserFromDB = async (payload) => {
  const { password, isRemember } = payload;
  const email2 = payload.email.toLowerCase().trim();
  const isUserExists = await prisma.users.findUnique({
    where: {
      email: email2
    },
    select: {
      password: true,
      isDeleted: true,
      status: true,
      id: true,
      name: true,
      email: true,
      role: true,
      tokenVersion: true
    }
  });
  if (!isUserExists || !isUserExists.password) {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid email or password");
  }
  const isPasswordMatched = await bcrypt.compare(
    password,
    isUserExists.password
  );
  if (!isPasswordMatched) {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid email or password");
  }
  if (isUserExists.isDeleted) {
    throw new appError_default(
      httpStatus.NOT_FOUND,
      "This account has been deleted. Please contact support if you believe this is a mistake."
    );
  }
  if (isUserExists.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  await prisma.users.update({
    where: {
      email: email2
    },
    data: {
      lastLoggedInAt: /* @__PURE__ */ new Date()
    }
  });
  const jwtAccessTokenPayload = {
    id: isUserExists.id,
    name: isUserExists.name,
    email: isUserExists.email,
    role: isUserExists.role,
    tokenVersion: isUserExists.tokenVersion,
    tokenType: "accessToken"
  };
  const jwtRefreshTokenPayload = {
    id: isUserExists.id,
    name: isUserExists.name,
    email: isUserExists.email,
    role: isUserExists.role,
    tokenVersion: isUserExists.tokenVersion,
    tokenType: "refreshToken"
  };
  const accessToken = jwtUtils.generateToken(
    jwtAccessTokenPayload,
    config.jwt_access_secret,
    isRemember ? config.jwt_access_expires_in : "1d"
  );
  const refreshToken2 = jwtUtils.generateToken(
    jwtRefreshTokenPayload,
    config.jwt_refresh_secret,
    isRemember ? config.jwt_refresh_expires_in : "1d"
  );
  return {
    accessToken,
    refreshToken: refreshToken2,
    isRemember
  };
};
var googleAuthService = async (payload) => {
  const ticket = await googleClient.verifyIdToken({
    idToken: payload.idToken,
    audience: config.google_client_id
  });
  const googleUser = ticket.getPayload();
  if (!googleUser || !googleUser.email || !googleUser.email_verified || !googleUser.sub) {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid Google account");
  }
  const { sub: googleId, email: email2, name, picture } = googleUser;
  const normalizedEmail = email2.toLowerCase().trim();
  let user = await prisma.users.findUnique({
    where: { googleId },
    select: {
      id: true,
      emailVerifiedAt: true,
      isDeleted: true,
      status: true,
      name: true,
      email: true,
      role: true,
      password: true,
      tokenVersion: true
    }
  });
  if (!user) {
    user = await prisma.users.findUnique({
      where: { email: normalizedEmail }
    });
    if (user) {
      user = await prisma.users.update({
        where: { id: user.id },
        data: {
          googleId,
          emailVerifiedAt: user.emailVerifiedAt ?? /* @__PURE__ */ new Date()
        }
      });
    } else {
      user = await prisma.users.create({
        data: {
          name: name || "Google User",
          email: normalizedEmail,
          googleId,
          image: picture ? picture : null,
          emailVerifiedAt: /* @__PURE__ */ new Date()
        }
      });
    }
  }
  if (user && user.isDeleted) {
    throw new appError_default(
      httpStatus.NOT_FOUND,
      "This account has been deleted. Please contact support if you believe this is a mistake."
    );
  }
  if (user.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  await prisma.users.update({
    where: {
      email: email2
    },
    data: {
      lastLoggedInAt: /* @__PURE__ */ new Date()
    }
  });
  const jwtPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    tokenVersion: user.tokenVersion,
    role: user.role
  };
  const accessToken = jwtUtils.generateToken(
    jwtPayload,
    config.jwt_access_secret,
    config.jwt_access_expires_in
  );
  const refreshToken2 = jwtUtils.generateToken(
    jwtPayload,
    config.jwt_refresh_secret,
    config.jwt_refresh_expires_in
  );
  const { password, ...userWithoutPassword } = user;
  return { userWithoutPassword, accessToken, refreshToken: refreshToken2 };
};
var forgetPasswordService = async (payload) => {
  const { email: email2 } = payload;
  const genericResponse = {
    message: "If an account exists with this email, you will receive a password reset link."
  };
  const user = await prisma.users.findUnique({
    where: { email: email2 },
    select: {
      id: true,
      email: true,
      name: true,
      password: true
    }
  });
  if (!user) return genericResponse;
  if (!user.password) return genericResponse;
  const resetToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = crypto.createHash("sha256").update(resetToken).digest("hex");
  const expiresAt = new Date(Date.now() + 15 * 60 * 1e3);
  const resetRecord = await prisma.$transaction(async (tx) => {
    await tx.passwordReset.deleteMany({
      where: {
        userId: user.id
      }
    });
    return tx.passwordReset.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt
      },
      select: {
        id: true,
        expiresAt: true
      }
    });
  });
  const resetUrl = new URL("/reset-password", config.frontend_url_dev);
  resetUrl.searchParams.set("id", resetRecord.id);
  resetUrl.searchParams.set("token", resetToken);
  try {
    await sendForgetPasswordEmail(
      user.email,
      "Password Reset Email",
      user.name || "User",
      resetUrl.toString()
    );
  } catch (error) {
    await prisma.passwordReset.deleteMany({
      where: {
        id: resetRecord.id,
        tokenHash
      }
    });
    throw new appError_default(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Unable to send password reset email. Please try again."
    );
  }
  return genericResponse;
};
var refreshTokenService = async (token) => {
  const decodedToken = jwtUtils.verifyToken(
    token,
    config.jwt_refresh_secret
  );
  if (!decodedToken.success || !decodedToken.data) {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid Refresh Token!");
  }
  const payload = decodedToken.data;
  if (typeof payload.id !== "string" || payload.tokenType !== "refreshToken") {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid Refresh Token!");
  }
  const { id } = payload;
  const isUserExists = await prisma.users.findUnique({
    where: {
      id
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isDeleted: true,
      status: true,
      tokenVersion: true
    }
  });
  if (!isUserExists) {
    throw new appError_default(httpStatus.UNAUTHORIZED, "Invalid Refresh Token");
  }
  if (isUserExists.isDeleted) {
    throw new appError_default(
      httpStatus.NOT_FOUND,
      "This account has been deleted. Please contact support if you believe this is a mistake."
    );
  }
  if (isUserExists.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  const jwtAccessTokenPayload = {
    id: isUserExists.id,
    name: isUserExists.name,
    email: isUserExists.email,
    role: isUserExists.role,
    tokenVersion: isUserExists.tokenVersion,
    tokenType: "accessToken"
  };
  const accessToken = jwtUtils.generateToken(
    jwtAccessTokenPayload,
    config.jwt_access_secret,
    config.jwt_access_expires_in
  );
  return {
    accessToken
  };
};
var logoutUserService = async (userId) => {
  if (!userId) {
    throw new appError_default(
      httpStatus.UNAUTHORIZED,
      "You can't perform this action ,Please try again later!"
    );
  }
  const user = await prisma.users.findUnique({
    where: {
      id: userId,
      isDeleted: false
    },
    select: {
      id: true
    }
  });
  if (!user) {
    throw new appError_default(
      httpStatus.UNAUTHORIZED,
      "You can't perform this action ,Please try again later!"
    );
  }
  return {
    success: true
  };
};
var AuthServices = {
  registerUserOnDB,
  loginUserFromDB,
  googleAuthService,
  forgetPasswordService,
  refreshTokenService,
  logoutUserService
};

// src/modules/auth/auth.controller.ts
import httpStatus2 from "http-status";

// src/utils/catchAsync.ts
var catchAsync = (fn) => {
  return async (req, res, next) => {
    try {
      await fn(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};
var catchAsync_default = catchAsync;

// src/modules/auth/auth.consts.ts
var clearCookieOptions = {
  httpOnly: true,
  secure: config.node_env === "production",
  sameSite: "none",
  path: "/",
  maxAge: 0
};

// src/modules/auth/auth.controller.ts
var registerUser = catchAsync_default(
  async (req, res, next) => {
    const authInfo = req.body;
    const result = await AuthServices.registerUserOnDB(authInfo);
    sendResponse(res, {
      statusCode: httpStatus2.CREATED,
      message: "User Registered Successfully!",
      success: true,
      data: result
    });
  }
);
var loginUser = catchAsync_default(
  async (req, res, next) => {
    const authInfo = req.body;
    const result = await AuthServices.loginUserFromDB(authInfo);
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: 1e3 * 60 * 60 * 24 * 1
      // 1 day
    });
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: result.isRemember ? 1e3 * 60 * 60 * 24 * 30 : 1e3 * 60 * 60 * 24 * 1
      // 1 day
    });
    sendResponse(res, {
      statusCode: httpStatus2.OK,
      message: "User Logged In Successfully!",
      success: true,
      data: null
    });
  }
);
var googleAuth = catchAsync_default(
  async (req, res, next) => {
    const payload = req.body;
    const result = await AuthServices.googleAuthService(payload);
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: 1e3 * 60 * 60 * 24 * 1
      // 1 day
    });
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: 1e3 * 60 * 60 * 24 * 30
      // 30day
    });
    sendResponse(res, {
      statusCode: httpStatus2.OK,
      message: "Google Authentication Successful!",
      success: true,
      data: null
    });
  }
);
var forgetPassword = catchAsync_default(
  async (req, res, next) => {
    const payload = req.body;
    const result = await AuthServices.forgetPasswordService(payload);
    sendResponse(res, {
      statusCode: httpStatus2.OK,
      message: "Check out your email account for password reset link!",
      success: true,
      data: result
    });
  }
);
var refreshToken = catchAsync_default(
  async (req, res, next) => {
    const refreshToken2 = req.cookies?.refreshToken;
    if (!refreshToken2) {
      throw new appError_default(
        httpStatus2.UNAUTHORIZED,
        "Refresh token is missing. Please log in again."
      );
    }
    const result = await AuthServices.refreshTokenService(
      refreshToken2
    );
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "none",
      maxAge: 1e3 * 60 * 60 * 24 * 1
      // 1 day
    });
    sendResponse(res, {
      statusCode: httpStatus2.OK,
      message: "Token Refreshed Successfully!",
      success: true,
      data: null
    });
  }
);
var logoutUser = catchAsync_default(
  async (req, res, next) => {
    const userId = req.user?.id;
    const result = await AuthServices.logoutUserService(userId);
    if (result.success) {
      res.clearCookie("accessToken", clearCookieOptions);
      res.clearCookie("refreshToken", clearCookieOptions);
    }
    sendResponse(res, {
      statusCode: httpStatus2.OK,
      message: "User logged out successfully!",
      success: true,
      data: null
    });
  }
);
var AuthControllers = {
  registerUser,
  loginUser,
  googleAuth,
  forgetPassword,
  refreshToken,
  logoutUser
};

// src/middlewares/validateSchema.ts
import "zod";
var validateSchema = (schema) => {
  return catchAsync_default(async (req, res, next) => {
    const validatedData = schema.parse(req.body);
    req.body = validatedData;
    next();
  });
};

// src/modules/auth/auth.validation.ts
import * as z2 from "zod";
var UserRegistrationValidationSchema = z2.object({
  name: z2.string().min(2, "Name Can't be less then 2 Characters").max(50, "Name Can't be More then 50 Character!"),
  email: z2.email(),
  password: z2.string().min(6, "Password Can't be less then 6 Character!").max(50, "Password Can't be more then 50 Characters!").regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
    "Password must contain uppercase, lowercase, number, and special character!"
  )
});
var UserLoginValidationSchema = z2.object({
  email: z2.email("Please provide a valid email address").toLowerCase().trim(),
  password: z2.string().min(1, "Password is required").max(72, "Invalid credentials"),
  isRemember: z2.enum(["true", "false"]).transform((value) => value === "true").optional()
});
var UserForgetPasswordValidationSchema = z2.object({
  email: z2.email()
});

// src/middlewares/multer.ts
import multer from "multer";
var storage = multer.memoryStorage();
var upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
    // 5 MB per file
  }
});
var uploadTextOnly = () => upload.none();
var uploadSingleImage = (fieldName) => {
  return upload.single(fieldName);
};
var uploadMultipleImages = (fieldName, maxCount) => upload.array(fieldName, maxCount);
var uploadMultipleFields = (fields) => upload.fields(fields);

// src/middlewares/rateLimiter.ts
import httpStatus3 from "http-status";
import { rateLimit } from "express-rate-limit";
var authLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  limit: 10,
  standardHeaders: "draft-8",
  message: "Too many authentication attempts. Please try again after 15 minutes.",
  legacyHeaders: false
});
var profilePictureUpdateLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  limit: 5,
  standardHeaders: "draft-8",
  message: {
    success: false,
    message: "Too many authentication attempts. Please try again after 15 minutes.",
    statusCode: httpStatus3.BAD_REQUEST
  },
  legacyHeaders: false
});
var changePasswordLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1e3,
  limit: 5,
  standardHeaders: "draft-8",
  message: "Too many authentication attempts. Please try again after 24 hours.",
  legacyHeaders: false
});

// src/middlewares/auth.ts
import httpStatus4 from "http-status";
var auth = (...roles) => {
  return catchAsync_default(async (req, res, next) => {
    const token = req.cookies.accessToken ? req.cookies.accessToken : req.headers.authorization?.startsWith("Bearer") ? req.headers.authorization.split(" ")[1] : req.headers.authorization;
    if (!token) {
      throw new appError_default(
        httpStatus4.UNAUTHORIZED,
        "You are not logged in , please logged in to access your resource!"
      );
    }
    const verifyToken2 = jwtUtils.verifyToken(token, config.jwt_access_secret);
    if (!verifyToken2.success) {
      throw new appError_default(
        httpStatus4.UNAUTHORIZED,
        "Unauthorized access , You do not have permission to access this route!"
      );
    }
    const { email: email2, name, id, role, tokenVersion } = verifyToken2.data;
    const user = await prisma.users.findUnique({
      where: {
        id
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isDeleted: true,
        status: true,
        tokenVersion: true
      }
    });
    if (!user || user.isDeleted) {
      throw new appError_default(
        httpStatus4.NOT_FOUND,
        "This account has been deleted. Please contact support if you believe this is a mistake."
      );
    }
    if (roles.length && !roles.includes(user.role)) {
      throw new appError_default(
        httpStatus4.FORBIDDEN,
        "You do not have permission to access this route!"
      );
    }
    if (user.status !== "ACTIVE") {
      throw new appError_default(
        httpStatus4.FORBIDDEN,
        "Your account is currently inactive or suspended. Please activate your account or contact support for assistance."
      );
    }
    if (Number(user.tokenVersion) !== Number(tokenVersion)) {
      throw new appError_default(
        httpStatus4.UNAUTHORIZED,
        "Your session has expired. Please log in again!"
      );
    }
    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
    next();
  });
};

// src/modules/auth/auth.routes.ts
var router = Router();
router.post(
  "/register",
  uploadTextOnly(),
  validateSchema(UserRegistrationValidationSchema),
  AuthControllers.registerUser
);
router.post(
  "/login",
  authLimiter,
  uploadTextOnly(),
  validateSchema(UserLoginValidationSchema),
  AuthControllers.loginUser
);
router.post("/google", AuthControllers.googleAuth);
router.post(
  "/logout",
  auth(UserRoles.CUSTOMER, UserRoles.ADMIN, UserRoles.STUFF),
  AuthControllers.logoutUser
);
router.post(
  "/forget-password",
  uploadTextOnly(),
  validateSchema(UserForgetPasswordValidationSchema),
  AuthControllers.forgetPassword
);
router.post("/refresh-token", AuthControllers.refreshToken);
var authRoutes = router;

// src/modules/user/user.routes.ts
import { Router as Router2 } from "express";

// src/modules/user/user.service.ts
import httpStatus5 from "http-status";

// src/config/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
cloudinary.config({
  cloud_name: config.cloudinary_client_name,
  api_key: config.cloudinary_api_key,
  api_secret: config.cloudinary_api_secret,
  secure: true
});
var cloudinary_default = cloudinary;

// src/utils/uploadCloudinary.ts
var uploadToCloudinary = async (file, folder = "e-commerce") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary_default.uploader.upload_stream(
      {
        folder,
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }
        if (!result) {
          return reject(new Error("Upload failed"));
        }
        resolve(result);
      }
    );
    stream.end(file.buffer);
  });
};
var uploadCloudinary_default = uploadToCloudinary;

// src/modules/user/user.service.ts
import bcrypt2 from "bcryptjs";

// src/modules/user/user.const.ts
var allowedSortFields = [
  "createdAt",
  "updatedAt",
  "name",
  "email",
  "lastLoggedInAt"
];
var allowedUserStatus = ["ACTIVE", "INACTIVE", "SUSPENDED"];
var allowedUserRoles = [
  "CUSTOMER",
  "STUFF",
  "ADMIN",
  "SUPER_ADMIN"
];
var allowedRolesByPerformer = {
  ADMIN: ["CUSTOMER", "STUFF"],
  SUPER_ADMIN: ["CUSTOMER", "STUFF", "ADMIN"]
};

// src/modules/user/user.service.ts
var getMyUserInfoFromDB = async (payload) => {
  const { id } = payload;
  if (!id) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "Unauthorized access! Please log in again."
    );
  }
  const result = await prisma.users.findUnique({
    where: {
      id
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      image: true,
      dateOfBirth: true,
      role: true,
      status: true,
      emailVerifiedAt: true,
      phoneVerifiedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User Profile Not Found!");
  }
  if (result.isDeleted) {
    throw new appError_default(
      httpStatus5.NOT_FOUND,
      "This account has been deleted. Please contact support if you believe this is a mistake."
    );
  }
  if (result.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  return result;
};
var updateMyUserInfoOnDB = async (userId, payload) => {
  if (!userId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "Unauthorized access! Please log in again."
    );
  }
  const isUserExists = await prisma.users.findUnique({
    where: { id: userId },
    select: {
      id: true,
      status: true,
      isDeleted: true,
      imagePublicId: true
    }
  });
  if (!isUserExists || isUserExists.isDeleted) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User profile not found!");
  }
  if (isUserExists.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  const safeUpdateData = {};
  if (payload.name !== void 0) {
    const trimmedName = payload.name.trim();
    if (!trimmedName) {
      throw new appError_default(httpStatus5.BAD_REQUEST, "Name cannot be empty.");
    }
    safeUpdateData.name = trimmedName;
  }
  if (payload.phone !== void 0) {
    const trimmedPhone = payload.phone.trim();
    if (!trimmedPhone) {
      throw new appError_default(httpStatus5.BAD_REQUEST, "Phone cannot be empty.");
    }
    safeUpdateData.phone = trimmedPhone;
  }
  if (payload.dateOfBirth !== void 0 && new Date(payload.dateOfBirth) < /* @__PURE__ */ new Date()) {
    safeUpdateData.dateOfBirth = payload.dateOfBirth;
  }
  if (Object.keys(safeUpdateData).length === 0) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "Please provide at least one valid field to update."
    );
  }
  const result = await prisma.users.update({
    where: { id: userId },
    data: safeUpdateData,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      image: true,
      dateOfBirth: true,
      updatedAt: true
    }
  });
  return result;
};
var changeMyPasswordFromDB = async (userId, payload) => {
  const { newPassword, oldPassword, confirmPassword } = payload;
  if (newPassword !== confirmPassword) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "New password and confirm password do not match."
    );
  }
  if (oldPassword === newPassword) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "New password cannot be the same as your old password."
    );
  }
  const user = await prisma.users.findUnique({
    where: {
      id: userId
    },
    select: {
      password: true,
      isDeleted: true,
      status: true
    }
  });
  if (!user || user.isDeleted) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User profile not found!");
  }
  if (!user.password) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You can't change a local password of this account!"
    );
  }
  if (user.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  const isPasswordMatched = await bcrypt2.compare(oldPassword, user.password);
  if (!isPasswordMatched) {
    throw new appError_default(httpStatus5.UNAUTHORIZED, "Old password is incorrect");
  }
  const hashedNewPassword = await bcrypt2.hash(
    confirmPassword,
    Number(config.bcrypt_salt_rounds)
  );
  const result = await prisma.users.update({
    where: {
      id: userId
    },
    data: {
      password: hashedNewPassword,
      tokenVersion: {
        increment: 1
      }
    },
    select: {
      updatedAt: true
    }
  });
  return {
    success: result ? true : false
  };
};
var updateProfilePictureOnDB = async (userId, payload) => {
  if (!payload) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "Please provide an image you're trying to update!"
    );
  }
  const user = await prisma.users.findUnique({
    where: {
      id: userId
    },
    select: {
      isDeleted: true,
      status: true,
      imagePublicId: true
    }
  });
  if (!user || user.isDeleted) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User profile not found!");
  }
  if (user.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "Your account is currently inactive or suspended. Please activate your account or contact support."
    );
  }
  const uploadedImage = payload?.buffer?.length ? await uploadCloudinary_default(payload, "user") : void 0;
  const safeUpdateData = {};
  if (uploadedImage) {
    safeUpdateData.image = uploadedImage.secure_url;
    safeUpdateData.imagePublicId = uploadedImage.public_id;
  }
  let result;
  try {
    result = await prisma.users.update({
      where: { id: userId },
      data: safeUpdateData,
      select: {
        image: true,
        updatedAt: true
      }
    });
  } catch (error) {
    if (uploadedImage) {
      try {
        await cloudinary_default.uploader.destroy(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Failed to clean up new Cloudinary image:", cleanupError);
      }
    }
    throw error;
  }
  if (uploadedImage && user.imagePublicId) {
    try {
      await cloudinary_default.uploader.destroy(user.imagePublicId);
    } catch (cleanupError) {
      console.error("Failed to delete old Cloudinary image:", cleanupError);
    }
  }
  return result;
};
var deleteMyAccountFromDB = async (userId) => {
  if (!userId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission to delete this account!"
    );
  }
  const deletedUser = await prisma.$transaction(async (tx) => {
    const user = await prisma.users.findUnique({
      where: {
        id: userId
      },
      select: {
        id: true,
        isDeleted: true
      }
    });
    if (!user || user.isDeleted) {
      throw new appError_default(
        httpStatus5.NOT_FOUND,
        "User you're trying to delete possibly already deleted!"
      );
    }
    const activeOrders = await prisma.orders.findFirst({
      where: {
        userId,
        status: {
          in: [
            "PENDING",
            "CONFIRMED",
            "PROCESSING",
            "OUT_FOR_DELIVERY",
            "READY_TO_SHIP",
            "SHIPPED"
          ]
        }
      },
      select: {
        id: true
      }
    });
    if (activeOrders) {
      throw new appError_default(
        httpStatus5.CONFLICT,
        "You cannot delete your account while you have active orders!"
      );
    }
    const result = await prisma.users.update({
      where: {
        id: userId,
        isDeleted: false
      },
      data: {
        isDeleted: true,
        tokenVersion: {
          increment: 1
        }
      },
      select: {
        isDeleted: true
      }
    });
    return result;
  });
  return {
    success: deletedUser ? true : false
  };
};
var getAllUserFromDB = async (userId, query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedSortFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder && query.sortOrder === "asc" ? "asc" : "desc";
  const andConditions = [];
  const orConditions = [];
  const usersSearchableFields = ["name", "email", "phone"];
  if (query.isDeleted) {
    if (typeof query.isDeleted === "string") {
      andConditions.push({
        isDeleted: query.isDeleted === "true" ? true : false
      });
    } else {
      andConditions.push({
        isDeleted: Boolean(query.isDeleted) === true ? true : false
      });
    }
  }
  if (query.role) {
    andConditions.push({
      role: query.role
    });
  }
  if (query.status) {
    andConditions.push({
      status: query.status
    });
  }
  if (query.lastLoggedInAt) {
    andConditions.push({
      lastLoggedInAt: {
        gte: new Date(query.lastLoggedInAt)
      }
    });
  }
  if (query.dateOfBirth) {
    andConditions.push({
      dateOfBirth: {
        gte: new Date(query.dateOfBirth)
      }
    });
  }
  if (query.createdAt) {
    andConditions.push({
      createdAt: {
        gte: new Date(query.createdAt)
      }
    });
  }
  if (query.searchTerm) {
    usersSearchableFields.forEach((field) => {
      orConditions.push({
        [field]: {
          contains: query.searchTerm.trim(),
          mode: "insensitive"
        }
      });
    });
    andConditions.push({
      OR: orConditions
    });
  }
  if (!userId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission , to see users information!"
    );
  }
  const isUserExists = await prisma.users.findUnique({
    where: {
      id: userId
    },
    select: {
      isDeleted: true,
      role: true
    }
  });
  if (!isUserExists || isUserExists.isDeleted || isUserExists.role !== "SUPER_ADMIN" && isUserExists.role !== "ADMIN") {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission , to see users information!"
    );
  }
  const [result, total] = await Promise.all([
    prisma.users.findMany({
      where: {
        AND: andConditions
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        image: true,
        dateOfBirth: true,
        role: true,
        status: true,
        emailVerifiedAt: true,
        lastLoggedInAt: true,
        phoneVerifiedAt: true,
        isDeleted: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        [sortBy]: sortOrder
      },
      skip,
      take: limit
    }),
    prisma.users.count({
      where: {
        AND: andConditions
      }
    })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit
    }
  };
};
var getUserDetailsFromDB = async (userId, payload) => {
  if (!userId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You're not permitted to access this route!"
    );
  }
  if (!payload) {
    throw new appError_default(
      httpStatus5.NOT_FOUND,
      "User details you're trying to access is not found!"
    );
  }
  const adminInfo = await prisma.users.findUnique({
    where: {
      id: userId
    },
    select: {
      isDeleted: true,
      status: true,
      role: true
    }
  });
  if (!adminInfo || adminInfo.isDeleted || adminInfo.role !== "SUPER_ADMIN" && adminInfo.role !== "ADMIN") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You're not permitted to access this route!"
    );
  }
  if (adminInfo.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You're not permitted to access this route!"
    );
  }
  const user = await prisma.users.findUnique({
    where: {
      id: payload
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      image: true,
      dateOfBirth: true,
      role: true,
      status: true,
      emailVerifiedAt: true,
      lastLoggedInAt: true,
      phoneVerifiedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true,
      addresses: true
    }
  });
  if (!user) {
    throw new appError_default(
      httpStatus5.NOT_FOUND,
      "User details you're trying to access is not found!"
    );
  }
  return user;
};
var changeUserStatusOnDB = async (performerId, userId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission to change this account status!"
    );
  }
  if (!userId || !payload.status || !allowedUserStatus.includes(payload.status)) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "Please provide valid information to change user status!"
    );
  }
  const performerInfo = await prisma.users.findFirst({
    where: {
      id: performerId,
      isDeleted: false,
      status: "ACTIVE",
      role: {
        in: ["ADMIN", "SUPER_ADMIN"]
      }
    },
    select: {
      role: true
    }
  });
  if (!performerInfo) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You do not have permission to change this account status!"
    );
  }
  const targetUser = await prisma.users.findFirst({
    where: {
      id: userId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!targetUser) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User not found!");
  }
  if (targetUser.role === "SUPER_ADMIN" || targetUser.role === "ADMIN" && performerInfo.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You do not have permission to change this account status!"
    );
  }
  if (performerId === userId) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You cannot change your own account status!"
    );
  }
  if (targetUser.status === payload.status) {
    throw new appError_default(httpStatus5.BAD_REQUEST, "User already has this status!");
  }
  const updatedUser = await prisma.users.update({
    where: {
      id: userId,
      isDeleted: false
    },
    data: {
      status: payload.status,
      tokenVersion: {
        increment: 1
      }
    },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      image: true,
      dateOfBirth: true,
      role: true,
      status: true,
      emailVerifiedAt: true,
      phoneVerifiedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true
    }
  });
  return updatedUser;
};
var changeUserRoleOnDB = async (performerId, userId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission to change this account role!"
    );
  }
  if (!userId || !payload.role || !allowedUserRoles.includes(payload.role)) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "Please provide valid information to change user role!"
    );
  }
  if (performerId === userId) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You cannot change your own account role!"
    );
  }
  const performerInfo = await prisma.users.findFirst({
    where: {
      id: performerId,
      isDeleted: false,
      status: "ACTIVE",
      role: {
        in: ["ADMIN", "SUPER_ADMIN"]
      }
    },
    select: {
      role: true
    }
  });
  if (!performerInfo) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You do not have permission to change this account role!"
    );
  }
  const assignableRoles = allowedRolesByPerformer[performerInfo.role] ?? [];
  if (!assignableRoles.includes(payload.role)) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You do not have permission to assign this role!"
    );
  }
  const targetUser = await prisma.users.findFirst({
    where: {
      id: userId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!targetUser) {
    throw new appError_default(httpStatus5.NOT_FOUND, "User not found!");
  }
  if (targetUser.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "Currently you can't change this user role!"
    );
  }
  if (targetUser.role === "SUPER_ADMIN" || targetUser.role === "ADMIN" && performerInfo.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You do not have permission to change this account role!"
    );
  }
  if (targetUser.role === payload.role) {
    throw new appError_default(httpStatus5.BAD_REQUEST, "User already has this role!");
  }
  const updatedUser = await prisma.$transaction(async (tx) => {
    const result = await tx.users.updateMany({
      where: {
        id: userId,
        isDeleted: false,
        status: "ACTIVE",
        role: targetUser.role
      },
      data: {
        role: payload.role,
        tokenVersion: {
          increment: 1
        }
      }
    });
    if (result.count !== 1) {
      throw new appError_default(
        httpStatus5.CONFLICT,
        "User information changed. Please try again!"
      );
    }
    const updated = await tx.users.findFirst({
      where: {
        id: userId,
        isDeleted: false,
        status: "ACTIVE"
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        image: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true
      }
    });
    if (!updated) {
      throw new appError_default(
        httpStatus5.CONFLICT,
        "Unable to retrieve updated user information!"
      );
    }
    return updated;
  });
  return updatedUser;
};
var deleteUserFromDB = async (performerId, userId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus5.UNAUTHORIZED,
      "You do not have permission to delete this account!"
    );
  }
  if (!userId) {
    throw new appError_default(
      httpStatus5.BAD_REQUEST,
      "Please provide valid information to delete a user!"
    );
  }
  if (performerId === userId) {
    throw new appError_default(
      httpStatus5.FORBIDDEN,
      "You cannot delete your own account like this!"
    );
  }
  const deletedUser = await prisma.$transaction(async (tx) => {
    const performerInfo = await tx.users.findFirst({
      where: {
        id: performerId,
        isDeleted: false,
        status: "ACTIVE",
        role: {
          in: ["ADMIN", "SUPER_ADMIN"]
        }
      },
      select: {
        role: true
      }
    });
    if (!performerInfo) {
      throw new appError_default(
        httpStatus5.FORBIDDEN,
        "You do not have permission to delete this account!"
      );
    }
    const targetUser = await tx.users.findFirst({
      where: {
        id: userId,
        isDeleted: false
      },
      select: {
        id: true,
        role: true
      }
    });
    if (!targetUser) {
      throw new appError_default(httpStatus5.NOT_FOUND, "User not found!");
    }
    if (targetUser.role === "SUPER_ADMIN" || targetUser.role === "ADMIN" && performerInfo.role !== "SUPER_ADMIN") {
      throw new appError_default(
        httpStatus5.FORBIDDEN,
        "You do not have permission to delete this user!"
      );
    }
    const result = await tx.users.updateMany({
      where: {
        id: userId,
        isDeleted: false,
        role: targetUser.role
      },
      data: {
        isDeleted: true,
        tokenVersion: {
          increment: 1
        }
      }
    });
    if (result.count !== 1) {
      throw new appError_default(
        httpStatus5.CONFLICT,
        "User information changed. Please try again!"
      );
    }
    return {
      id: targetUser.id
    };
  });
  return {
    success: true,
    message: "User account deleted successfully!",
    data: deletedUser
  };
};
var UserServices = {
  getMyUserInfoFromDB,
  updateMyUserInfoOnDB,
  changeMyPasswordFromDB,
  updateProfilePictureOnDB,
  deleteMyAccountFromDB,
  getAllUserFromDB,
  getUserDetailsFromDB,
  changeUserStatusOnDB,
  changeUserRoleOnDB,
  deleteUserFromDB
};

// src/modules/user/user.controller.ts
import httpStatus6 from "http-status";
var getMyUserInfo = catchAsync_default(
  async (req, res, next) => {
    const userInfo = req.user;
    const result = await UserServices.getMyUserInfoFromDB(
      userInfo
    );
    sendResponse(res, {
      success: true,
      message: "User Info Retrieve Successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var updateMyUserInfo = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.body;
    const result = await UserServices.updateMyUserInfoOnDB(
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "User Info Updated Successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var changeMyPassword = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.body;
    const result = await UserServices.changeMyPasswordFromDB(
      id,
      payload
    );
    res.clearCookie("accessToken", clearCookieOptions);
    res.clearCookie("refreshToken", clearCookieOptions);
    sendResponse(res, {
      success: true,
      message: "User password has been changed successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var updateProfilePicture = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.file;
    const result = await UserServices.updateProfilePictureOnDB(
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "User Profile Picture Updated Successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var deleteMyAccount = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const result = await UserServices.deleteMyAccountFromDB(id);
    res.clearCookie("accessToken", clearCookieOptions);
    res.clearCookie("refreshToken", clearCookieOptions);
    sendResponse(res, {
      success: true,
      message: "User Account deleted successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var getAllUser = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const queries = req.query;
    const result = await UserServices.getAllUserFromDB(id, queries);
    sendResponse(res, {
      success: true,
      message: "Users data retrieve successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var getUserDetails = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.params.id;
    const result = await UserServices.getUserDetailsFromDB(
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "User details retrieve successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var changeUserStatus = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const userId = req.params.id;
    const payload = req.body;
    const result = await UserServices.changeUserStatusOnDB(
      id,
      userId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "User status changed successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var changeUserRole = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const userId = req.params.id;
    const payload = req.body;
    const result = await UserServices.changeUserRoleOnDB(
      id,
      userId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "User role changed successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var deleteUser = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const userId = req.params.id;
    const result = await UserServices.deleteUserFromDB(
      id,
      userId
    );
    sendResponse(res, {
      success: true,
      message: "User deleted successfully!",
      statusCode: httpStatus6.OK,
      data: result
    });
  }
);
var UserControllers = {
  getMyUserInfo,
  updateMyUserInfo,
  changeMyPassword,
  updateProfilePicture,
  deleteMyAccount,
  getAllUser,
  getUserDetails,
  changeUserStatus,
  changeUserRole,
  deleteUser
};

// src/modules/user/user.validation.ts
import z3 from "zod";
var updateMyUserInfoValidationSchema = z3.object({
  name: z3.string().min(2, "Name can't be less than 2 characters").max(50, "Name can't be more than 50 characters").optional(),
  dateOfBirth: z3.coerce.date({ message: "Invalid date of birth format" }).refine((date) => date <= /* @__PURE__ */ new Date(), {
    message: "Date of birth cannot be in the future"
  }).refine(
    (date) => {
      const minAge = /* @__PURE__ */ new Date();
      minAge.setFullYear(minAge.getFullYear() - 13);
      return date <= minAge;
    },
    { message: "You must be at least 13 years old" }
  ).optional(),
  phone: z3.string().regex(/^(?:\+8801|01)[3-9]\d{8}$/, "Invalid Bangladeshi phone number").optional()
});
var updateMyUserPasswordValidationSchema = z3.object({
  oldPassword: z3.string().min(1, "Password is required").max(72, "Invalid credentials"),
  newPassword: z3.string().min(6, "Password Can't be less then 6 Character!").max(50, "Password Can't be more then 50 Characters!").regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
    "Password must contain uppercase, lowercase, number, and special character!"
  ),
  confirmPassword: z3.string().min(6, "Password Can't be less then 6 Character!").max(50, "Password Can't be more then 50 Characters!").regex(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
    "Password must contain uppercase, lowercase, number, and special character!"
  )
});
var updateProfilePictureValidationSchema = z3.object({
  image: z3.string().url("Invalid image URL").optional()
});
var changeUserStatusValidationSchema = z3.object({
  status: z3.enum(UserStatus)
});
var changeUserRoleValidationSchema = z3.object({
  role: z3.enum(UserRoles)
});

// src/modules/user/user.routes.ts
var router2 = Router2();
router2.get(
  "/me",
  auth(UserRoles.CUSTOMER, UserRoles.STUFF, UserRoles.ADMIN),
  UserControllers.getMyUserInfo
);
router2.patch(
  "/me",
  auth(UserRoles.CUSTOMER, UserRoles.STUFF, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateMyUserInfoValidationSchema),
  UserControllers.updateMyUserInfo
);
router2.patch(
  "/me/update-profile-picture",
  profilePictureUpdateLimiter,
  auth(UserRoles.CUSTOMER, UserRoles.STUFF, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateSchema(updateProfilePictureValidationSchema),
  UserControllers.updateProfilePicture
);
router2.patch(
  "/me/change-password",
  auth(UserRoles.ADMIN, UserRoles.CUSTOMER, UserRoles.STUFF),
  uploadTextOnly(),
  validateSchema(updateMyUserPasswordValidationSchema),
  UserControllers.changeMyPassword
);
router2.delete(
  "/me",
  auth(UserRoles.ADMIN, UserRoles.CUSTOMER, UserRoles.STUFF),
  UserControllers.deleteMyAccount
);
router2.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  UserControllers.getAllUser
);
router2.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  UserControllers.getUserDetails
);
router2.patch(
  "/:id/change-status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateSchema(changeUserStatusValidationSchema),
  UserControllers.changeUserStatus
);
router2.patch(
  "/:id/change-role",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateSchema(changeUserRoleValidationSchema),
  UserControllers.changeUserRole
);
router2.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  UserControllers.deleteUser
);
var userRoutes = router2;

// src/modules/category/category.routes.ts
import { Router as Router3 } from "express";

// src/modules/category/category.service.ts
import httpStatus7 from "http-status";

// src/modules/category/category.consts.ts
var allowedCategorySortableFields = [
  "name",
  "isFeatured",
  "displayOrder",
  "status",
  "createdAt",
  "updatedAt"
];
var allowedCategorySearchableFields = [
  "name",
  "slug",
  "description",
  "metaTitle",
  "metaDescription"
];

// src/modules/category/category.service.ts
var createCategoryOnDB = async (creatorId, payload, image) => {
  if (!creatorId) {
    throw new appError_default(httpStatus7.UNAUTHORIZED, "Authentication is required!");
  }
  if (!image?.buffer?.length || !payload) {
    throw new appError_default(
      httpStatus7.BAD_REQUEST,
      "Please provide all required information to create a category!"
    );
  }
  const creator = await prisma.users.findUnique({
    where: {
      id: creatorId
    },
    select: {
      id: true,
      role: true,
      status: true
    }
  });
  if (!creator || creator.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus7.FORBIDDEN,
      "You are not authorized to create categories!"
    );
  }
  if (creator.role !== "ADMIN" && creator.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus7.FORBIDDEN,
      "You are not authorized to create categories!"
    );
  }
  const name = payload.name?.trim();
  if (!name) {
    throw new appError_default(httpStatus7.BAD_REQUEST, "Category name is required!");
  }
  const slug = payload.slug?.trim() || name.toLowerCase().replace(/\s+/g, "-");
  if (payload.parentId) {
    const parentCategory = await prisma.categories.findUnique({
      where: {
        id: payload.parentId
      },
      select: {
        id: true,
        status: true
      }
    });
    if (!parentCategory) {
      throw new appError_default(httpStatus7.NOT_FOUND, "Parent category not found!");
    }
    if (parentCategory.status !== "ACTIVE") {
      throw new appError_default(
        httpStatus7.BAD_REQUEST,
        "Please active parent category first!"
      );
    }
  }
  let uploadedImage;
  let result;
  try {
    uploadedImage = await uploadCloudinary_default(image, "image");
    if (!uploadedImage?.secure_url || !uploadedImage.public_id) {
      throw new appError_default(
        httpStatus7.INTERNAL_SERVER_ERROR,
        "Failed to upload category image!"
      );
    }
    result = await prisma.categories.create({
      data: {
        createdBy: {
          connect: {
            id: creator.id
          }
        },
        name,
        slug,
        image: uploadedImage.secure_url,
        imagePublicId: uploadedImage.public_id,
        ...payload.description !== void 0 && {
          description: payload.description
        },
        ...payload.icon !== void 0 && {
          icon: payload.icon
        },
        ...payload.parentId !== void 0 && {
          parent: {
            connect: {
              id: payload.parentId
            }
          }
        },
        ...payload.isFeatured !== void 0 && {
          isFeatured: payload.isFeatured
        },
        ...payload.displayOrder !== void 0 && {
          displayOrder: payload.displayOrder
        },
        ...payload.metaTitle !== void 0 && {
          metaTitle: payload.metaTitle
        },
        ...payload.metaDescription !== void 0 && {
          metaDescription: payload.metaDescription
        },
        ...payload.status !== void 0 && {
          status: payload.status
        }
      }
    });
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await cloudinary_default.uploader.destroy(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Failed to clean up new Cloudinary image:", cleanupError);
      }
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus7.CONFLICT,
        "A category with this slug already exists!"
      );
    }
    throw error;
  }
  return result;
};
var getAllCategoryFromDB = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedCategorySortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  const orConditions = [];
  if (query.isFeatured !== void 0) {
    if (typeof query.isFeatured === "string") {
      andConditions.push({
        isFeatured: query.isFeatured === "true" ? true : false
      });
    } else {
      andConditions.push({
        isFeatured: Boolean(query.isFeatured) === true ? true : false
      });
    }
  }
  if (query.status) {
    andConditions.push({
      status: query.status
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    andConditions.push({
      createdAt: {
        ...query.createdAtFrom && {
          gte: query.createdAtFrom
        },
        ...query.createdAtTo && {
          lte: query.createdAtTo
        }
      }
    });
  }
  if (query.searchTerm) {
    allowedCategorySearchableFields.forEach((field) => {
      orConditions.push({
        [field]: {
          contains: query.searchTerm.trim(),
          mode: "insensitive"
        }
      });
    });
    andConditions.push({
      OR: orConditions
    });
  }
  const [result, total] = await Promise.all([
    prisma.categories.findMany({
      where: {
        AND: andConditions
      },
      select: {
        id: true,
        name: true,
        slug: true,
        image: true,
        icon: true,
        displayOrder: true,
        status: true,
        createdAt: true,
        isFeatured: true,
        parent: {
          select: {
            name: true
          }
        },
        createdBy: {
          select: {
            name: true,
            role: true
          }
        },
        children: {
          where: {
            isDeleted: false,
            status: "ACTIVE"
          },
          select: {
            id: true,
            name: true,
            slug: true
          }
        }
      },
      orderBy: {
        [sortBy]: sortOrder
      },
      skip,
      take: limit
    }),
    prisma.categories.count({
      where: {
        AND: andConditions
      }
    })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit
    }
  };
};
var getSpecificCategoryFromDB = async (slug) => {
  if (!slug) {
    throw new appError_default(httpStatus7.NOT_FOUND, "Please Provide a valid slug!");
  }
  const result = await prisma.categories.findFirst({
    where: {
      slug
    },
    select: {
      id: true,
      name: true,
      slug: true,
      image: true,
      icon: true,
      description: true,
      displayOrder: true,
      status: true,
      isFeatured: true,
      metaTitle: true,
      metaDescription: true,
      parent: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      },
      createdBy: {
        select: {
          id: true,
          name: true,
          role: true,
          email: true
        }
      },
      createdAt: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus7.NOT_FOUND, "Category Not Found!");
  }
  return result;
};
var updateCategoryOnDB = async (performerId, categorySlug, payload, image) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus7.UNAUTHORIZED,
      "You do not have access to update a category!"
    );
  }
  if (!categorySlug) {
    throw new appError_default(
      httpStatus7.BAD_REQUEST,
      "Please Provide a valid category url!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId
    },
    select: {
      role: true
    }
  });
  if (!performer || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus7.FORBIDDEN,
      "You do not have permission to update this category!"
    );
  }
  const targetedCategory = await prisma.categories.findUnique({
    where: {
      slug: categorySlug
    },
    select: {
      id: true,
      imagePublicId: true
    }
  });
  if (!targetedCategory) {
    throw new appError_default(httpStatus7.NOT_FOUND, "Category not found!");
  }
  if (payload.parentId === targetedCategory.id) {
    throw new appError_default(
      httpStatus7.BAD_REQUEST,
      "A category cannot be its own parent!"
    );
  }
  const updateCategorySafePayload = {};
  if (payload.name !== void 0) {
    updateCategorySafePayload.name = payload.name;
  }
  if (payload.slug !== void 0 && typeof payload.slug === "string") {
    updateCategorySafePayload.slug = payload.slug;
  }
  if (payload.description !== void 0 && typeof payload.description === "string") {
    updateCategorySafePayload.description = payload.description;
  }
  if (payload.isFeatured !== void 0) {
    updateCategorySafePayload.isFeatured = payload.isFeatured === "true" ? true : false;
  }
  if (payload.icon !== void 0) {
    updateCategorySafePayload.icon = payload.icon;
  }
  if (payload.displayOrder !== void 0 && (typeof payload.displayOrder === "number" || typeof payload.displayOrder === "string")) {
    updateCategorySafePayload.displayOrder = Number(payload.displayOrder);
  }
  if (payload.metaTitle !== void 0 && typeof payload.metaTitle === "string") {
    updateCategorySafePayload.metaTitle = payload.metaTitle;
  }
  if (payload.metaDescription !== void 0 && typeof payload.metaDescription === "string") {
    updateCategorySafePayload.metaDescription = payload.metaDescription;
  }
  if (payload.status !== void 0) {
    updateCategorySafePayload.status = payload.status;
  }
  if (payload.parentId !== void 0 && typeof payload.parentId === "string") {
    const parentCategory = await prisma.categories.findUnique({
      where: {
        id: payload.parentId
      }
    });
    if (!parentCategory) {
      throw new appError_default(
        httpStatus7.NOT_FOUND,
        "Your provided Parent Category doesn't exists!"
      );
    }
    updateCategorySafePayload.parentId = payload.parentId;
  }
  let uploadedImage;
  let result;
  if (image?.buffer.length) {
    uploadedImage = await uploadCloudinary_default(image, "image");
    if (!uploadedImage?.secure_url || !uploadedImage.public_id) {
      throw new appError_default(
        httpStatus7.INTERNAL_SERVER_ERROR,
        "Failed to upload category image!"
      );
    }
    updateCategorySafePayload.image = uploadedImage.secure_url;
    updateCategorySafePayload.imagePublicId = uploadedImage.public_id;
  }
  if (Object.keys(updateCategorySafePayload).length === 0 && !image?.buffer.length) {
    throw new appError_default(
      httpStatus7.BAD_REQUEST,
      "Please provide valid information to update a category!"
    );
  }
  try {
    result = await prisma.categories.update({
      where: {
        id: targetedCategory.id
      },
      data: updateCategorySafePayload,
      select: {
        id: true,
        name: true,
        slug: true,
        status: true,
        image: true,
        icon: true,
        description: true,
        displayOrder: true,
        isFeatured: true,
        parent: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        },
        children: {
          select: {
            id: true,
            name: true,
            slug: true
          }
        },
        metaTitle: true,
        metaDescription: true,
        createdBy: {
          select: {
            id: true,
            name: true
          }
        },
        createdAt: true,
        updatedAt: true
      }
    });
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await cloudinary_default.uploader.destroy(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error("Failed to clean up new image:", cleanupError);
      }
    }
    throw error;
  }
  if (uploadedImage?.public_id && targetedCategory.imagePublicId) {
    try {
      await cloudinary_default.uploader.destroy(targetedCategory.imagePublicId);
    } catch (cleanupError) {
      console.error("Failed to delete old image:", cleanupError);
    }
  }
  return result;
};
var deleteCategoryFromDB = async (performerId, categorySlug) => {
  const normalizeSlug = categorySlug.trim();
  if (!performerId) {
    throw new appError_default(
      httpStatus7.UNAUTHORIZED,
      "You do not have permission to delete a category."
    );
  }
  if (!normalizeSlug) {
    throw new appError_default(
      httpStatus7.BAD_REQUEST,
      "Please try to delete a valid category!"
    );
  }
  const user = await prisma.users.findUnique({
    where: {
      id: performerId
    },
    select: {
      status: true,
      isDeleted: true,
      role: true
    }
  });
  if (!user || user.isDeleted || user.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus7.UNAUTHORIZED,
      "You do not have permission to delete category , please try to contact an admin."
    );
  }
  if (user.role !== "SUPER_ADMIN" && user.role !== "ADMIN") {
    throw new appError_default(
      httpStatus7.FORBIDDEN,
      "You do not have permission to delete categories!"
    );
  }
  const category = await prisma.categories.findUnique({
    where: {
      slug: normalizeSlug
    },
    select: {
      id: true,
      isDeleted: true,
      children: {
        select: {
          slug: true
        },
        take: 1
      }
    }
  });
  if (!category || category.isDeleted) {
    throw new appError_default(
      httpStatus7.NOT_FOUND,
      "Category not found or already deleted!"
    );
  }
  if (category.children.length > 0) {
    throw new appError_default(
      httpStatus7.CONFLICT,
      "Please move or delete the child categories before deleting this category!"
    );
  }
  const deletedCategory = await prisma.categories.updateMany({
    where: {
      slug: normalizeSlug,
      isDeleted: false
    },
    data: {
      isDeleted: true
    }
  });
  if (deletedCategory.count === 0) {
    throw new appError_default(
      httpStatus7.NOT_FOUND,
      "Category not found or already deleted!"
    );
  }
  return {
    success: true,
    data: null
  };
};
var CategoryServices = {
  createCategoryOnDB,
  getAllCategoryFromDB,
  getSpecificCategoryFromDB,
  updateCategoryOnDB,
  deleteCategoryFromDB
};

// src/modules/category/category.controller.ts
import httpStatus8 from "http-status";
var createCategory = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const image = req.file;
    const payload = req.body;
    const result = await CategoryServices.createCategoryOnDB(
      id,
      payload,
      image
    );
    sendResponse(res, {
      success: true,
      message: "Category created successfully!",
      statusCode: httpStatus8.CREATED,
      data: result
    });
  }
);
var getAllCategory = catchAsync_default(
  async (req, res, next) => {
    const query = req.query;
    const result = await CategoryServices.getAllCategoryFromDB(query);
    sendResponse(res, {
      success: true,
      message: "Categories retrieve successfully!",
      statusCode: httpStatus8.OK,
      data: result
    });
  }
);
var getSpecificCategory = catchAsync_default(
  async (req, res, next) => {
    const slug = req.params.slug;
    const result = await CategoryServices.getSpecificCategoryFromDB(
      slug
    );
    sendResponse(res, {
      success: true,
      message: "Category retrieve successfully!",
      statusCode: httpStatus8.OK,
      data: result
    });
  }
);
var updateCategory = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const slug = req.params.slug;
    const payload = req.body;
    const image = req.file;
    const result = await CategoryServices.updateCategoryOnDB(
      id,
      slug,
      payload,
      image
    );
    sendResponse(res, {
      success: true,
      message: "Category updated successfully!",
      statusCode: httpStatus8.OK,
      data: result
    });
  }
);
var deleteCategory = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const slug = req.params.slug;
    const result = await CategoryServices.deleteCategoryFromDB(
      id,
      slug
    );
    sendResponse(res, {
      success: true,
      message: "Category deleted successfully!",
      statusCode: httpStatus8.OK,
      data: result
    });
  }
);
var CategoryController = {
  createCategory,
  getAllCategory,
  getSpecificCategory,
  updateCategory,
  deleteCategory
};

// src/modules/category/category.validations.ts
import z4 from "zod";
var createCategoryValidationSchema = z4.object({
  name: z4.string().trim().min(2, "Minimum 2 Characters Requires as category name!").max(30, "Category name can't be more then 30 character long!"),
  slug: z4.string().trim().min(2).max(35).regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must contain lowercase letters, numbers, and hyphens only!"
  ).optional(),
  description: z4.string().trim().min(10, "Minimum 10 Characters Requires as category description!").max(255, "Category Description can't be more then 250 character long!").optional(),
  icon: z4.string().trim().min(2, "Icon must be at least 2 characters").max(30, "Icon cannot exceed 30 characters").optional(),
  parentId: z4.string().uuid().optional(),
  isFeatured: z4.boolean().optional(),
  displayOrder: z4.number().int().min(0).max(500).optional(),
  metaTitle: z4.string().trim().max(60).optional(),
  metaDescription: z4.string().trim().max(160).optional(),
  status: z4.enum(CategoryStatus).optional()
}).strict();
var getAllCategoryQueryValidationSchema = z4.object({
  // Search
  searchTerm: z4.string().trim().optional(),
  // Pagination
  page: z4.coerce.number().int().min(1).default(1),
  limit: z4.coerce.number().int().min(1).max(100).default(10),
  // Sorting
  sortBy: z4.enum(allowedCategorySortableFields).default("createdAt"),
  sortOrder: z4.enum(["asc", "desc"]).default("desc"),
  // Filters
  isFeatured: z4.enum(["true", "false"]).transform((value) => value === "true").optional(),
  status: z4.nativeEnum(CategoryStatus).optional(),
  // Date filters
  createdAtFrom: z4.coerce.date().optional(),
  createdAtTo: z4.coerce.date().optional()
}).refine(
  (data) => !data.createdAtFrom || !data.createdAtTo || data.createdAtFrom <= data.createdAtTo,
  {
    message: "createdAtFrom must be earlier than or equal to createdAtTo",
    path: ["createdAtTo"]
  }
);
var UpdateCategoryValidationSchema = z4.object({
  name: z4.string().trim().min(2, "Category name must be at least 2 characters").max(25, "Category name cannot exceed 25 characters").optional(),
  slug: z4.string().trim().min(2, "Slug must be at least 2 characters").max(30, "Slug cannot exceed 30 characters").regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must contain lowercase letters, numbers, and hyphens only"
  ).optional().nullable(),
  description: z4.string().trim().max(255, "Description cannot exceed 255 characters").optional().nullable(),
  image: z4.string().url("Please provide a valid image URL").optional().nullable(),
  icon: z4.string().trim().min(2, "Icon must be at least 2 characters").max(30, "Icon cannot exceed 30 characters").optional(),
  parentId: z4.string().uuid("Please provide a valid parent category ID").optional().nullable(),
  isFeatured: z4.enum(["true", "false"]).optional(),
  displayOrder: z4.coerce.number().int("Display order must be an integer").min(0, "Display order is too small").max(32767, "Display order is too large").optional().nullable(),
  metaTitle: z4.string().trim().optional().nullable(),
  metaDescription: z4.string().trim().optional().nullable(),
  status: z4.nativeEnum(CategoryStatus).optional()
}).strict().refine((data) => Object.keys(data).length > 0, {
  message: "At least one field is required to update category"
});

// src/middlewares/validateRequest.ts
import "zod";
var validateRequest = (schemas) => {
  return catchAsync_default(async (req, res, next) => {
    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }
    if (schemas.query) {
      const validatedQuery = schemas.query.parse(req.query);
      Object.defineProperty(req, "query", {
        value: validatedQuery,
        writable: true,
        configurable: true
      });
    }
    if (schemas.params) {
      req.params = schemas.params.parse(req.params);
    }
    next();
  });
};
var validateRequest_default = validateRequest;

// src/modules/category/category.routes.ts
var router3 = Router3();
router3.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateSchema(createCategoryValidationSchema),
  CategoryController.createCategory
);
router3.get(
  "/",
  validateRequest_default({
    query: getAllCategoryQueryValidationSchema
  }),
  CategoryController.getAllCategory
);
router3.get("/:slug", CategoryController.getSpecificCategory);
router3.patch(
  "/:slug/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateSchema(UpdateCategoryValidationSchema),
  CategoryController.updateCategory
);
router3.delete(
  "/:slug/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  CategoryController.deleteCategory
);
var categoryRoutes = router3;

// src/modules/brand/brand.routes.ts
import { Router as Router4 } from "express";

// src/modules/brand/brand.service.ts
import httpStatus9 from "http-status";

// src/modules/brand/brand.consts.ts
var brandSearchableFields = [
  "name",
  "slug",
  "description",
  "metaTitle",
  "metaDescription"
];
var allowedBrandSortableFields = [
  "name",
  "slug",
  "description",
  "isFeatured",
  "displayOrder",
  "createdAt",
  "updatedAt"
];

// src/modules/brand/brand.service.ts
var createBrandOnDB = async (performerId, payload, images) => {
  const logo = images?.logo?.[0];
  const banner = images?.banner?.[0];
  if (!logo) {
    throw new appError_default(httpStatus9.BAD_REQUEST, "Brand logo is required!");
  }
  if (!performerId) {
    throw new appError_default(
      httpStatus9.UNAUTHORIZED,
      "You do not have permission to create a brand!"
    );
  }
  if (!payload) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Please provide valid information to create a brand!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN" || performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus9.FORBIDDEN,
      "You do not have permission to create a brand!"
    );
  }
  const brandSlug = (payload.slug?.trim() || payload.name.trim()).toLowerCase().replace(/\s+/g, "-");
  const isFeatured = payload.isFeatured === true || typeof payload.isFeatured === "string" && payload.isFeatured === "true";
  const displayOrder = Number(payload.displayOrder);
  if (!Number.isSafeInteger(displayOrder) || displayOrder < 0) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Display order must be a non-negative integer!"
    );
  }
  const description = payload.description?.trim();
  const website = payload.website?.trim();
  const metaTitle = payload.metaTitle?.trim();
  const metaDescription = payload.metaDescription?.trim();
  let logoUpload;
  let bannerUpload;
  let result;
  try {
    logoUpload = await uploadCloudinary_default(logo, "image");
    if (!logoUpload?.secure_url || !logoUpload.public_id) {
      throw new appError_default(
        httpStatus9.INTERNAL_SERVER_ERROR,
        "Failed to upload brand logo!"
      );
    }
    bannerUpload = banner && await uploadCloudinary_default(banner, "image");
    if (banner && (!bannerUpload?.secure_url || !bannerUpload?.public_id)) {
      throw new appError_default(
        httpStatus9.INTERNAL_SERVER_ERROR,
        "Failed to upload brand banner!"
      );
    }
    result = await prisma.brands.create({
      data: {
        name: payload.name.trim(),
        slug: brandSlug,
        displayOrder,
        logo: logoUpload.secure_url,
        logoPublicId: logoUpload.public_id,
        isFeatured,
        ...banner && bannerUpload && {
          banner: bannerUpload?.secure_url,
          bannerPublicId: bannerUpload?.public_id
        },
        ...description && { description },
        ...website && { website },
        ...metaTitle && { metaTitle },
        ...metaDescription && { metaDescription },
        ...payload.status && {
          status: payload.status
        }
      }
    });
  } catch (error) {
    const cleanupTasks = [logoUpload?.public_id, bannerUpload?.public_id].filter((publicId) => Boolean(publicId)).map((publicId) => cloudinary_default.uploader.destroy(publicId));
    const cleanupResults = await Promise.allSettled(cleanupTasks);
    cleanupResults.forEach((result2) => {
      if (result2.status === "rejected") {
        console.error("Cloudinary cleanup failed:", result2.reason);
      }
    });
    throw error;
  }
  return result;
};
var updateBrandOnDB = async (performerId, slug, payload, images) => {
  const logo = images?.logo?.[0];
  const banner = images?.banner?.[0];
  if (!performerId) {
    throw new appError_default(
      httpStatus9.UNAUTHORIZED,
      "You do not have permission to update a brand!"
    );
  }
  if (!slug) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Please choose a valid brand that you wan't to update!"
    );
  }
  const hasImages = Boolean(logo || banner);
  const hasPayload = Object.values(payload ?? {}).some(
    (value) => value !== void 0
  );
  if (!hasImages && !hasPayload) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Please provide at least one field or image to update!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN" || performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus9.FORBIDDEN,
      "You do not have permission to update a brand!"
    );
  }
  const targetedBrand = await prisma.brands.findUnique({
    where: {
      slug
    },
    select: {
      id: true,
      logoPublicId: true,
      bannerPublicId: true
    }
  });
  if (!targetedBrand) {
    throw new appError_default(
      httpStatus9.NOT_FOUND,
      "Please try to update a valid brand!"
    );
  }
  const name = payload.name && payload.name.trim();
  const brandSlug = payload.slug !== void 0 ? payload.slug.trim().toLowerCase().replace(/\s+/g, "-") : name?.toLowerCase().replace(/\s+/g, "-");
  const description = payload.description?.trim();
  const website = payload.website?.trim();
  const isFeatured = payload.isFeatured !== void 0 && (typeof payload.isFeatured === "string" && payload.isFeatured === "true" || payload.isFeatured === true);
  const displayOrder = payload.displayOrder !== void 0 ? Number(payload.displayOrder) : void 0;
  if (displayOrder !== void 0 && (!Number.isSafeInteger(displayOrder) || displayOrder < 0)) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Display order must be a non-negative integer!"
    );
  }
  const metaTitle = payload.metaTitle?.trim();
  const metaDescription = payload.metaDescription?.trim();
  const status = payload.status;
  const oldLogoPublicId = targetedBrand.logoPublicId;
  const oldBannerPublicId = targetedBrand.bannerPublicId;
  let logoUpload;
  let bannerUpload;
  let result;
  try {
    logoUpload = logo && await uploadCloudinary_default(logo, "image");
    if (logo && (!logoUpload?.secure_url || !logoUpload.public_id)) {
      throw new appError_default(
        httpStatus9.INTERNAL_SERVER_ERROR,
        "Failed to upload brand logo!"
      );
    }
    bannerUpload = banner && await uploadCloudinary_default(banner, "image");
    if (banner && (!bannerUpload?.secure_url || !bannerUpload?.public_id)) {
      throw new appError_default(
        httpStatus9.INTERNAL_SERVER_ERROR,
        "Failed to upload brand banner!"
      );
    }
    result = await prisma.brands.update({
      where: {
        id: targetedBrand.id
      },
      data: {
        ...name !== void 0 && { name },
        ...brandSlug !== void 0 && { slug: brandSlug },
        ...description !== void 0 && { description },
        ...website !== void 0 && { website },
        ...payload.isFeatured !== void 0 ? { isFeatured } : {},
        ...displayOrder !== void 0 && { displayOrder },
        ...metaTitle !== void 0 && { metaTitle },
        ...metaDescription !== void 0 && { metaDescription },
        ...status !== void 0 && { status },
        ...logoUpload?.secure_url && logoUpload.public_id && {
          logo: logoUpload.secure_url,
          logoPublicId: logoUpload.public_id
        },
        ...bannerUpload?.secure_url && bannerUpload.public_id && {
          banner: bannerUpload.secure_url,
          bannerPublicId: bannerUpload.public_id
        }
      }
    });
  } catch (error) {
    const cleanupTasks = [logoUpload?.public_id, bannerUpload?.public_id].filter((publicId) => Boolean(publicId)).map((publicId) => cloudinary_default.uploader.destroy(publicId));
    const cleanupResults = await Promise.allSettled(cleanupTasks);
    cleanupResults.forEach((result2) => {
      if (result2.status === "rejected") {
        console.error("Cloudinary cleanup failed:", result2.reason);
      }
    });
    throw error;
  }
  const oldPublicIds = [
    logoUpload?.public_id ? oldLogoPublicId : null,
    bannerUpload?.public_id ? oldBannerPublicId : null
  ].filter((id) => Boolean(id));
  const deletionResults = await Promise.allSettled(
    oldPublicIds.map((publicId) => cloudinary_default.uploader.destroy(publicId))
  );
  deletionResults.forEach((item) => {
    if (item.status === "rejected") {
      console.error("Old image deletion failed:", item.reason);
    }
  });
  return result;
};
var getAllBrandsFromDB = async (query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 10;
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedBrandSortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder === "asc" || query.sortOrder === "desc" ? query.sortOrder : "desc";
  const andConditions = [];
  const orConditions = [];
  if (query.isFeatured) {
    if (typeof query.isFeatured === "string") {
      andConditions.push({
        isFeatured: query.isFeatured === "true" ? true : false
      });
    } else {
      andConditions.push({
        isFeatured: Boolean(query.isFeatured) === true ? true : false
      });
    }
  }
  andConditions.push({
    status: "ACTIVE"
  });
  if (query.createdAtFrom || query.createdAtTo) {
    andConditions.push({
      createdAt: {
        ...query.createdAtFrom && {
          gte: query.createdAtFrom
        },
        ...query.createdAtTo && {
          lte: query.createdAtTo
        }
      }
    });
  }
  if (query.searchTerm) {
    brandSearchableFields.forEach((field) => {
      orConditions.push({
        [field]: {
          contains: query.searchTerm.trim(),
          mode: "insensitive"
        }
      });
    });
    andConditions.push({
      OR: orConditions
    });
  }
  const [result, total] = await Promise.all([
    prisma.brands.findMany({
      where: {
        AND: andConditions
      },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        logo: true,
        banner: true,
        isFeatured: true,
        displayOrder: true,
        website: true,
        status: true,
        metaTitle: true,
        metaDescription: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        [sortBy]: sortOrder
      },
      skip,
      take: limit
    }),
    prisma.brands.count({
      where: {
        AND: andConditions
      }
    })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit
    }
  };
};
var getSpecificBrandFromDB = async (slug) => {
  if (!slug) {
    throw new appError_default(
      httpStatus9.BAD_REQUEST,
      "Brand slug is required to access brand information."
    );
  }
  const normalizedSlug = slug.trim();
  const result = await prisma.brands.findUnique({
    where: {
      slug: normalizedSlug,
      status: "ACTIVE"
    },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      isFeatured: true,
      displayOrder: true,
      logo: true,
      banner: true,
      status: true,
      metaTitle: true,
      metaDescription: true,
      website: true,
      products: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
          price: true,
          salePrice: true
        },
        orderBy: {
          createdAt: "desc"
        },
        take: 10
      },
      createdAt: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus9.NOT_FOUND, "Brand not Found!");
  }
  return result;
};
var BrandServices = {
  createBrandOnDB,
  updateBrandOnDB,
  getAllBrandsFromDB,
  getSpecificBrandFromDB
};

// src/modules/brand/brand.controller.ts
import httpStatus10 from "http-status";
var createBrand = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.body;
    const images = req.files;
    const result = await BrandServices.createBrandOnDB(
      id,
      payload,
      images
    );
    sendResponse(res, {
      success: true,
      message: "Brand Created successfully!",
      statusCode: httpStatus10.CREATED,
      data: result
    });
  }
);
var updateBrand = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const slug = req.params.slug;
    const payload = req.body;
    const images = req.files;
    const result = await BrandServices.updateBrandOnDB(
      id,
      slug,
      payload,
      images
    );
    sendResponse(res, {
      success: true,
      message: "Brand updated successfully!",
      statusCode: httpStatus10.OK,
      data: result
    });
  }
);
var getAllBrand = catchAsync_default(
  async (req, res, next) => {
    const query = req.query;
    const result = await BrandServices.getAllBrandsFromDB(query);
    sendResponse(res, {
      success: true,
      message: "Brands retrieve successfully!",
      statusCode: httpStatus10.OK,
      data: result
    });
  }
);
var getSpecificBrand = catchAsync_default(
  async (req, res, next) => {
    const slug = req.params.slug;
    const result = await BrandServices.getSpecificBrandFromDB(slug);
    sendResponse(res, {
      success: true,
      message: "Brand retrieve successfully!",
      statusCode: httpStatus10.OK,
      data: result
    });
  }
);
var BrandControllers = {
  createBrand,
  updateBrand,
  getAllBrand,
  getSpecificBrand
};

// src/modules/brand/brand.validation.ts
import { z as z6 } from "zod";
var createBrandValidationSchema = z6.object({
  name: z6.string().trim().min(1, "Brand name is required.").max(50, "Brand name cannot exceed 50 characters."),
  slug: z6.string().trim().min(1, "Brand slug is required.").max(60, "Brand slug cannot exceed 60 characters.").regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Slug must contain lowercase letters, numbers, and hyphens only."
  ),
  description: z6.string().trim().max(255, "Description cannot exceed 255 characters.").optional(),
  logo: z6.string().url("Invalid logo URL").optional().nullable(),
  banner: z6.string().url("Please provide a valid image URL").optional().nullable(),
  website: z6.string().trim().url("Please provide a valid website URL.").optional(),
  isFeatured: z6.enum(["true", "false"]).default("false"),
  displayOrder: z6.coerce.number().int("Display order must be an integer.").min(0).max(32767),
  metaTitle: z6.string().trim().optional(),
  metaDescription: z6.string().trim().optional(),
  status: z6.enum(["ACTIVE", "INACTIVE", "ARCHIVED"]).default("INACTIVE")
});
var updateBrandValidationSchema = createBrandValidationSchema.partial();
var getAllBrandQueryValidationSchema = z6.object({
  // Pagination
  page: z6.string().optional().default("1").transform(Number).pipe(
    z6.number().int("Page must be an integer!").min(1, "Page must be at least 1!").max(1e6, "Page value is too large!")
  ),
  limit: z6.string().optional().default("10").transform(Number).pipe(
    z6.number().int("Limit must be an integer!").min(1, "Limit must be at least 1!").max(100, "Limit cannot exceed 100!")
  ),
  // Sorting
  sortBy: z6.enum(brandSearchableFields).optional().default("createdAt"),
  sortOrder: z6.enum(["asc", "desc"]).optional().default("desc"),
  // Filters
  isFeatured: z6.enum(["true", "false"]).optional().transform(
    (value) => value === void 0 ? void 0 : value === "true"
  ),
  status: z6.nativeEnum(BrandStatus).optional(),
  // Date filters
  createdAtFrom: z6.string().datetime({ offset: true }).optional(),
  createdAtTo: z6.string().datetime({ offset: true }).optional(),
  // Search
  searchTerm: z6.string().trim().min(1, "Search term cannot be empty!").max(100, "Search term cannot exceed 100 characters!").optional()
}).strict().refine(
  (data) => !data.createdAtFrom || !data.createdAtTo || new Date(data.createdAtFrom) <= new Date(data.createdAtTo),
  {
    message: "Starting date cannot be later than ending date!",
    path: ["createdAtTo"]
  }
);

// src/modules/brand/brand.routes.ts
var router4 = Router4();
router4.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleFields([
    { name: "logo", maxCount: 1 },
    { name: "banner", maxCount: 1 }
  ]),
  validateSchema(createBrandValidationSchema),
  BrandControllers.createBrand
);
router4.patch(
  "/:slug/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleFields([
    { name: "logo", maxCount: 1 },
    { name: "banner", maxCount: 1 }
  ]),
  validateSchema(updateBrandValidationSchema),
  BrandControllers.updateBrand
);
router4.get(
  "/",
  validateRequest_default({
    query: getAllBrandQueryValidationSchema
  }),
  BrandControllers.getAllBrand
);
router4.get("/:slug", BrandControllers.getSpecificBrand);
var brandRoutes = router4;

// src/modules/address/address.routes.ts
import { Router as Router5 } from "express";

// src/modules/address/address.validations.ts
import { z as z7 } from "zod";
var createAddressValidationSchema = z7.object({
  name: z7.string().trim().min(2, "Name must be at least 2 characters long.").max(50, "Name cannot exceed 50 characters."),
  phone: z7.string().trim().regex(
    /^\+?[1-9]\d{6,14}$/,
    "Please provide a valid phone number (7\u201315 digits, optionally starting with +)."
  ),
  addressType: z7.nativeEnum(AddressType, {
    message: "Please provide a valid address type."
  }),
  addressLine: z7.string().trim().min(5, "Address line must be at least 5 characters long.").max(100, "Address line cannot exceed 100 characters."),
  city: z7.string().trim().min(2, "City must be at least 2 characters long.").max(30, "City cannot exceed 30 characters."),
  district: z7.string().trim().min(2, "District must be at least 2 characters long.").max(30, "District cannot exceed 30 characters."),
  postalCode: z7.string().trim().max(6, "Postal code cannot exceed 6 characters.").optional().nullable(),
  country: z7.string().trim().min(2, "Country must be at least 2 characters long.").max(30, "Country cannot exceed 30 characters."),
  landmark: z7.string().trim().optional().nullable(),
  deliveryInstructions: z7.string().trim().max(150, "Delivery instructions cannot exceed 150 characters.").default(""),
  isDefaultBilling: z7.enum(["true", "false"]).optional().default("false"),
  isDefaultShipping: z7.enum(["true", "false"]).optional().default("false")
});
var updateAddressSchema = createAddressValidationSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: "Please provide at least one field to update."
});
var updateAddressValidationSchema = z7.object({
  name: z7.string().trim().min(2, "Name must be at least 2 characters long.").max(50, "Name cannot exceed 50 characters.").optional(),
  phone: z7.string().trim().regex(
    /^\+?[1-9]\d{6,14}$/,
    "Please provide a valid phone number (7\u201315 digits, optionally starting with +)."
  ).optional(),
  addressType: z7.nativeEnum(AddressType, {
    message: "Please provide a valid address type."
  }).optional(),
  addressLine: z7.string().trim().min(5, "Address line must be at least 5 characters long.").max(100, "Address line cannot exceed 100 characters.").optional(),
  city: z7.string().trim().min(2, "City must be at least 2 characters long.").max(30, "City cannot exceed 30 characters.").optional(),
  district: z7.string().trim().min(2, "District must be at least 2 characters long.").max(30, "District cannot exceed 30 characters.").optional(),
  postalCode: z7.string().trim().max(6, "Postal code cannot exceed 6 characters.").nullable().optional(),
  country: z7.string().trim().min(2, "Country must be at least 2 characters long.").max(30, "Country cannot exceed 30 characters.").optional(),
  landmark: z7.string().trim().nullable().optional(),
  deliveryInstructions: z7.string().trim().max(150, "Delivery instructions cannot exceed 150 characters.").optional(),
  isDefaultBilling: z7.enum(["true", "false"]).optional(),
  isDefaultShipping: z7.enum(["true", "false"]).optional()
}).strict().refine((data) => Object.keys(data).length > 0, {
  message: "Please provide at least one field to update."
});

// src/modules/address/address.service.ts
import httpStatus11 from "http-status";

// src/helper/index.ts
import { v2 as cloudinary2 } from "cloudinary";
var toBoolean = (value) => {
  return value === true || value === "true";
};
var uploadImagesSafely = async (tasks) => {
  const results = await Promise.allSettled(tasks.map((task) => task()));
  const failedResult = results.find((result) => result.status === "rejected");
  if (failedResult?.status === "rejected") {
    throw failedResult.reason;
  }
  return results.map((result) => {
    if (result.status === "fulfilled") {
      return result.value;
    }
    throw new Error("Unexpected upload result");
  });
};
var deleteCloudinaryAssets = async (publicIds) => {
  const uniquePublicIds = [...new Set(publicIds)].filter(
    (id) => id.trim().length > 0
  );
  if (!uniquePublicIds.length) return;
  const results = await Promise.allSettled(
    uniquePublicIds.map(
      (publicId) => cloudinary2.uploader.destroy(publicId, {
        resource_type: "image",
        invalidate: true
      })
    )
  );
  const failedDeletions = results.map((result, index) => ({
    result,
    publicId: uniquePublicIds[index]
  })).filter(({ result }) => result.status === "rejected");
  if (failedDeletions.length) {
    console.error(
      "Failed to delete Cloudinary assets:",
      failedDeletions.map(({ publicId, result }) => ({
        publicId,
        reason: result.status === "rejected" ? result.reason : void 0
      }))
    );
  }
};

// src/modules/address/address.service.ts
import "zod";
var createAddressOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus11.UNAUTHORIZED,
      "You do not have permission to create an address"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      id: true,
      status: true
    }
  });
  if (!performer || performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus11.FORBIDDEN,
      "Please try to login using a valid user account!"
    );
  }
  const safePayload = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    addressType: payload.addressType,
    addressLine: payload.addressLine.trim(),
    city: payload.city.trim(),
    district: payload.district.trim(),
    ...payload.postalCode !== void 0 && {
      postalCode: payload.postalCode.trim()
    },
    country: payload.country.trim(),
    ...payload.landmark !== void 0 && {
      landmark: payload.landmark.trim()
    },
    deliveryInstructions: payload.deliveryInstructions.trim(),
    ...payload.isDefaultBilling !== void 0 && {
      isDefaultBilling: toBoolean(payload.isDefaultBilling)
    },
    ...payload.isDefaultShipping !== void 0 && {
      isDefaultShipping: toBoolean(payload.isDefaultShipping)
    }
  };
  const result = await prisma.$transaction(async (tx) => {
    const addressCount = await tx.addresses.count({
      where: {
        userId: performer.id
      }
    });
    if (addressCount >= 4) {
      throw new appError_default(
        httpStatus11.FORBIDDEN,
        "You have already reached maximum amount of address , please delete one to add a new address or update existing!"
      );
    }
    if (safePayload.isDefaultBilling) {
      await tx.addresses.updateMany({
        where: {
          userId: performer.id,
          isDefaultBilling: true
        },
        data: {
          isDefaultBilling: false
        }
      });
    }
    if (safePayload.isDefaultShipping) {
      await tx.addresses.updateMany({
        where: {
          userId: performer.id,
          isDefaultShipping: true
        },
        data: {
          isDefaultShipping: false
        }
      });
    }
    const result2 = await tx.addresses.create({
      data: {
        userId: performer.id,
        ...safePayload
      }
    });
    return result2;
  });
  return result;
};
var getMyAddressesFromDB = async (performerId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus11.UNAUTHORIZED,
      "You do not have permission to access any address!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      id: true,
      status: true,
      addresses: {
        select: {
          id: true,
          name: true,
          phone: true,
          deliveryInstructions: true,
          postalCode: true,
          addressLine: true,
          addressType: true,
          landmark: true,
          city: true,
          district: true,
          country: true,
          isDefaultBilling: true,
          isDefaultShipping: true,
          updatedAt: true
        },
        orderBy: {
          updatedAt: "desc"
        }
      }
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus11.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus11.FORBIDDEN,
      "Your account has been deactivated or suspended , please contact our support team for further details!"
    );
  }
  return performer.addresses;
};
var getSpecificAddressFromDB = async (performerId, addressId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus11.UNAUTHORIZED,
      "You do not have permission to access this user address!"
    );
  }
  if (!addressId) {
    throw new appError_default(
      httpStatus11.BAD_REQUEST,
      "Please try to access a valid address!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      id: true,
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus11.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus11.FORBIDDEN,
      "Your account has been deactivated or suspended please try to contact our support for any further information!"
    );
  }
  const isAdmin = performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  const address = await prisma.addresses.findFirst({
    where: {
      id: addressId,
      ...isAdmin ? {} : { userId: performer.id }
    },
    select: {
      id: true,
      name: true,
      phone: true,
      addressLine: true,
      addressType: true,
      postalCode: true,
      city: true,
      district: true,
      country: true,
      landmark: true,
      deliveryInstructions: true,
      isDefaultBilling: true,
      isDefaultShipping: true,
      createdAt: true,
      updatedAt: true
    }
  });
  if (!address) {
    throw new appError_default(httpStatus11.NOT_FOUND, "Address not found!");
  }
  return address;
};
var updateSpecificAddressOnDB = async (performerId, addressId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus11.UNAUTHORIZED,
      "You do not have permission to update this address!"
    );
  }
  if (!addressId || !Object.keys(payload).length) {
    throw new appError_default(
      httpStatus11.BAD_REQUEST,
      "Please provide valid information to update an address!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      id: true,
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(
      httpStatus11.NOT_FOUND,
      "You do not have permission to update this address!"
    );
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus11.FORBIDDEN,
      "Your account has been deactivated or suspended please contact our support for further information "
    );
  }
  const updateAddressSafePayload = {
    ...payload.name !== void 0 && { name: payload.name.trim() },
    ...payload.phone !== void 0 && {
      phone: payload.phone.trim()
    },
    ...payload.addressType !== void 0 && {
      addressType: payload.addressType
    },
    ...payload.addressLine !== void 0 && {
      addressLine: payload.addressLine.trim()
    },
    ...payload.city !== void 0 && {
      city: payload.city.trim()
    },
    ...payload.district !== void 0 && {
      district: payload.district.trim()
    },
    ...payload.postalCode !== void 0 && {
      postalCode: payload.postalCode.trim()
    },
    ...payload.country !== void 0 && {
      country: payload.country.trim()
    },
    ...payload.landmark !== void 0 && {
      landmark: payload.landmark.trim()
    },
    ...payload.deliveryInstructions !== void 0 && {
      deliveryInstructions: payload.deliveryInstructions.trim()
    },
    ...payload.isDefaultBilling !== void 0 && {
      isDefaultBilling: toBoolean(payload.isDefaultBilling)
    },
    ...payload.isDefaultShipping !== void 0 && {
      isDefaultShipping: toBoolean(payload.isDefaultShipping)
    }
  };
  if (!Object.keys(updateAddressSafePayload).length) {
    throw new appError_default(
      httpStatus11.BAD_REQUEST,
      "Please provide minimum information to update this address!"
    );
  }
  const isAdmin = performer.role === "SUPER_ADMIN" || performer.role === "ADMIN";
  const result = await prisma.addresses.update({
    where: {
      id: addressId,
      ...isAdmin ? {} : { userId: performer.id }
    },
    data: updateAddressSafePayload
  });
  return result;
};
var deleteSpecificAddressFromDB = async (performerId, addressId) => {
  if (!performerId) {
    throw new appError_default(httpStatus11.UNAUTHORIZED, "Authentication required!");
  }
  if (!addressId) {
    throw new appError_default(
      httpStatus11.BAD_REQUEST,
      "Please try to delete a valid address!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      id: true,
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus11.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus11.FORBIDDEN,
      "Your account has been deactivated or suspended, try to contact our support for further information!"
    );
  }
  const isAdmin = performer.role === "SUPER_ADMIN" || performer.role === "ADMIN";
  await prisma.addresses.delete({
    where: {
      id: addressId,
      ...isAdmin ? {} : { userId: performer.id }
    }
  });
  return {
    success: true,
    data: null
  };
};
var AddressServices = {
  createAddressOnDB,
  getMyAddressesFromDB,
  getSpecificAddressFromDB,
  updateSpecificAddressOnDB,
  deleteSpecificAddressFromDB
};

// src/modules/address/address.controller.ts
import httpStatus12 from "http-status";
var createAddress = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.body;
    const result = await AddressServices.createAddressOnDB(
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Address created successfully!",
      statusCode: httpStatus12.CREATED,
      data: result
    });
  }
);
var getMyAddresses = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const result = await AddressServices.getMyAddressesFromDB(id);
    sendResponse(res, {
      success: true,
      message: "Addresses retrieve successfully!",
      statusCode: httpStatus12.OK,
      data: result
    });
  }
);
var getSpecificAddress = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const addressId = req.params.id;
    const result = await AddressServices.getSpecificAddressFromDB(
      id,
      addressId
    );
    sendResponse(res, {
      success: true,
      message: "Address retrieve successfully!",
      statusCode: httpStatus12.OK,
      data: result
    });
  }
);
var updateSpecificAddress = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const addressId = req.params.id;
    const payload = req.body;
    const result = await AddressServices.updateSpecificAddressOnDB(
      id,
      addressId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Address updated successfully!",
      statusCode: httpStatus12.OK,
      data: result
    });
  }
);
var deleteSpecificAddress = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const addressId = req.params.id;
    const result = await AddressServices.deleteSpecificAddressFromDB(
      id,
      addressId
    );
    sendResponse(res, {
      success: true,
      message: "Address deleted successfully!",
      statusCode: httpStatus12.OK,
      data: result
    });
  }
);
var AddressControllers = {
  createAddress,
  getMyAddresses,
  getSpecificAddress,
  updateSpecificAddress,
  deleteSpecificAddress
};

// src/modules/address/address.routes.ts
var router5 = Router5();
router5.post(
  "/",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER
  ),
  uploadTextOnly(),
  validateSchema(createAddressValidationSchema),
  AddressControllers.createAddress
);
router5.get(
  "/",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER
  ),
  AddressControllers.getMyAddresses
);
router5.get(
  "/:id",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER
  ),
  AddressControllers.getSpecificAddress
);
router5.patch(
  "/:id/update",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER
  ),
  uploadTextOnly(),
  validateSchema(updateAddressValidationSchema),
  AddressControllers.updateSpecificAddress
);
router5.delete(
  "/:id/delete",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER
  ),
  AddressControllers.deleteSpecificAddress
);
var addressRoutes = router5;

// src/modules/sizeChart/sizeChart.routes.ts
import { Router as Router6 } from "express";

// src/modules/sizeChart/sizeChart.validations.ts
import { z as z8 } from "zod";
var createSizeChartValidationSchema = z8.object({
  name: z8.string().min(1, "Size chart name is required").max(150, "Name cannot exceed 150 characters"),
  description: z8.string().optional(),
  categoryId: z8.string().uuid("Invalid category ID").nullable().optional(),
  unit: z8.enum(["CM", "INCH"]).default("CM"),
  isActive: z8.enum(["true", "false"]).default("true")
});
var updateSizeChartValidationSchema = z8.object({
  name: z8.string().min(1, "Name cannot be empty").max(150, "Name cannot exceed 150 characters").optional(),
  description: z8.string().nullable().optional(),
  categoryId: z8.string().uuid("Invalid category ID").nullable().optional(),
  unit: z8.enum(["CM", "INCH"]).optional(),
  isActive: z8.enum(["true", "false"]).optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  "Please provide at least one field to update"
);
var getAllSizeChartQueryValidationSchema = z8.object({
  searchTerm: z8.string().optional(),
  page: z8.coerce.number().int().positive().optional(),
  limit: z8.coerce.number().int().positive().optional(),
  sortBy: z8.enum(["name", "description", "unit", "isActive", "createdAt", "updatedAt"]).optional(),
  sortOrder: z8.enum(["asc", "desc"]).optional(),
  isActive: z8.enum(["true", "false"]).transform((value) => value === "true").optional(),
  unit: z8.nativeEnum(MeasurementUnit).optional(),
  createdAtFrom: z8.coerce.date().optional(),
  createdAtTo: z8.coerce.date().optional()
});

// src/modules/sizeChart/sizeChart.service.ts
import httpStatus13 from "http-status";
import { validate as isValidUUID } from "uuid";

// src/modules/sizeChart/sizeChart.consts.ts
var allowedSizeChartSortableFields = [
  "name",
  "description",
  "unit",
  "isActive",
  "createdAt",
  "updatedAt"
];
var allowedSizeChartSearchableFields = ["name", "description"];

// src/modules/sizeChart/sizeChart.service.ts
var createSizeChartOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus13.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus13.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus13.FORBIDDEN,
      "You do not have permission to create a size chart!"
    );
  }
  if (payload.categoryId) {
    const isCategoryExists = await prisma.categories.findUnique({
      where: {
        id: payload.categoryId,
        isDeleted: false
      },
      select: {
        name: true
      }
    });
    if (!isCategoryExists) {
      throw new appError_default(
        httpStatus13.NOT_FOUND,
        "Please provide a valid category!"
      );
    }
  }
  const createSizeChartSafePayload = {
    name: payload.name,
    ...payload.description !== void 0 && {
      description: payload.description
    },
    ...payload.categoryId !== void 0 && {
      categoryId: payload.categoryId
    },
    ...payload.unit !== void 0 && {
      unit: payload.unit
    },
    ...payload.isActive !== void 0 && {
      isActive: toBoolean(payload.isActive)
    }
  };
  const result = await prisma.sizeCharts.create({
    data: createSizeChartSafePayload
  });
  return result;
};
var getAllSizeChartFromDB = async (performerId, query) => {
  if (!performerId) {
    throw new appError_default(httpStatus13.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus13.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus13.FORBIDDEN,
      "You do not have permission to see all size chart!"
    );
  }
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedSizeChartSortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  const orConditions = [];
  if (query.isActive !== void 0) {
    if (typeof query.isActive === "string") {
      andConditions.push({
        isActive: query.isActive === "true" ? true : false
      });
    } else {
      andConditions.push({
        isActive: Boolean(query.isActive) === true ? true : false
      });
    }
  }
  if (query.unit) {
    andConditions.push({
      unit: query.unit
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    andConditions.push({
      createdAt: {
        ...query.createdAtFrom && {
          gte: query.createdAtFrom
        },
        ...query.createdAtTo && {
          lte: query.createdAtTo
        }
      }
    });
  }
  if (query.searchTerm) {
    allowedSizeChartSearchableFields.forEach((field) => {
      orConditions.push({
        [field]: {
          contains: query.searchTerm.trim(),
          mode: "insensitive"
        }
      });
    });
    andConditions.push({
      OR: orConditions
    });
  }
  andConditions.push({ isDeleted: false });
  const result = await prisma.sizeCharts.findMany({
    where: {
      AND: andConditions
    },
    orderBy: {
      [sortBy]: sortOrder
    },
    skip,
    take: limit
  });
  return result;
};
var getSpecificSizeChartFromDB = async (sizeChartId) => {
  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new appError_default(
      httpStatus13.BAD_REQUEST,
      "Please provide a valid size chart ID!"
    );
  }
  const result = await prisma.sizeCharts.findUnique({
    where: {
      id: sizeChartId,
      isActive: true,
      isDeleted: false
    },
    select: {
      id: true,
      name: true,
      unit: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      },
      description: true,
      measurements: {
        select: {
          id: true,
          size: true,
          sortOrder: true,
          measurements: true
        }
      },
      isActive: true,
      createdAt: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus13.NOT_FOUND, "Size chart not found!");
  }
  return result;
};
var updateSizeChartOnDB = async (performerId, sizeChartId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus13.UNAUTHORIZED, "Authentication Required!");
  }
  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new appError_default(
      httpStatus13.BAD_REQUEST,
      "Please provide a valid size chart ID!"
    );
  }
  if (!payload || !Object.keys(payload).length) {
    throw new appError_default(
      httpStatus13.BAD_REQUEST,
      "Please provide at least one field to update!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus13.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus13.FORBIDDEN,
      "You do not have permission to update size chart!"
    );
  }
  if (payload.categoryId) {
    const isCategoryExists = await prisma.categories.findFirst({
      where: {
        id: payload.categoryId,
        isDeleted: false
      },
      select: {
        id: true
      }
    });
    if (!isCategoryExists) {
      throw new appError_default(httpStatus13.BAD_REQUEST, "Category not found!");
    }
  }
  const sizeChartUpdateSafePayload = {
    ...payload.name !== void 0 && {
      name: payload.name.trim()
    },
    ...payload.description !== void 0 && {
      description: payload.description
    },
    ...payload.categoryId !== void 0 && {
      category: {
        connect: {
          id: payload.categoryId
        }
      }
    },
    ...payload.unit !== void 0 && {
      unit: payload.unit
    },
    ...payload.isActive !== void 0 && {
      isActive: toBoolean(payload.isActive)
    }
  };
  if (!Object.keys(sizeChartUpdateSafePayload).length) {
    throw new appError_default(httpStatus13.BAD_REQUEST, "Already updated!");
  }
  const result = await prisma.sizeCharts.update({
    where: {
      id: sizeChartId,
      isDeleted: false
    },
    data: sizeChartUpdateSafePayload,
    select: {
      id: true,
      name: true,
      unit: true,
      isActive: true,
      description: true,
      category: {
        select: {
          name: true,
          slug: true
        }
      },
      measurements: {
        select: {
          id: true,
          size: true,
          sortOrder: true,
          measurements: true
        }
      },
      createdAt: true,
      updatedAt: true
    }
  });
  return result;
};
var deleteSizeChartFromDB = async (performerId, sizeChartId) => {
  if (!performerId) {
    throw new appError_default(httpStatus13.UNAUTHORIZED, "Authentication Required!");
  }
  if (!sizeChartId || !isValidUUID(sizeChartId)) {
    throw new appError_default(
      httpStatus13.BAD_REQUEST,
      "Please provide a valid size chart ID!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus13.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus13.FORBIDDEN,
      "You do not have permission to delete a size chart!"
    );
  }
  const existingSizeChart = await prisma.sizeCharts.findUnique({
    where: {
      id: sizeChartId,
      isDeleted: false
    },
    select: {
      id: true
    }
  });
  if (!existingSizeChart) {
    throw new appError_default(httpStatus13.NOT_FOUND, "Size chart not found!");
  }
  const result = await prisma.sizeCharts.update({
    where: {
      id: sizeChartId,
      isDeleted: false
    },
    data: {
      isDeleted: true
    }
  });
  return result;
};
var SizeChartServices = {
  createSizeChartOnDB,
  getAllSizeChartFromDB,
  getSpecificSizeChartFromDB,
  updateSizeChartOnDB,
  deleteSizeChartFromDB
};

// src/modules/sizeChart/sizeChart.controller.ts
import httpStatus14 from "http-status";
var createSizeChart = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await SizeChartServices.createSizeChartOnDB(
      performerId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Size chart created successfully!",
      statusCode: httpStatus14.CREATED,
      data: result
    });
  }
);
var getAllSizeCharts = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const query = req.query;
    const result = await SizeChartServices.getAllSizeChartFromDB(
      performerId,
      query
    );
    sendResponse(res, {
      success: true,
      message: "Size charts retrieve successfully!",
      statusCode: httpStatus14.OK,
      data: result
    });
  }
);
var getSpecificSizeChart = catchAsync_default(
  async (req, res, next) => {
    const sizeChartId = req.params.id;
    const result = await SizeChartServices.getSpecificSizeChartFromDB(
      sizeChartId
    );
    sendResponse(res, {
      success: true,
      message: "Size chart retrieve successfully!",
      statusCode: httpStatus14.OK,
      data: result
    });
  }
);
var updateSizeChart = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const sizeChartId = req.params.id;
    const payload = req.body;
    const result = await SizeChartServices.updateSizeChartOnDB(
      performerId,
      sizeChartId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Size chart updated successfully!",
      statusCode: httpStatus14.OK,
      data: result
    });
  }
);
var deleteSizeChart = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const sizeChartId = req.params.id;
    const payload = req.body;
    const result = await SizeChartServices.deleteSizeChartFromDB(
      performerId,
      sizeChartId
    );
    sendResponse(res, {
      success: true,
      message: "Size chart deleted successfully!",
      statusCode: httpStatus14.OK,
      data: result
    });
  }
);
var SizeChartControllers = {
  createSizeChart,
  getAllSizeCharts,
  getSpecificSizeChart,
  updateSizeChart,
  deleteSizeChart
};

// src/modules/sizeChart/sizeChart.routes.ts
var router6 = Router6();
router6.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartValidationSchema),
  SizeChartControllers.createSizeChart
);
router6.get(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest_default({
    query: getAllSizeChartQueryValidationSchema
  }),
  SizeChartControllers.getAllSizeCharts
);
router6.get("/:id", SizeChartControllers.getSpecificSizeChart);
router6.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateSizeChartValidationSchema),
  SizeChartControllers.updateSizeChart
);
router6.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  SizeChartControllers.deleteSizeChart
);
var sizeChartRoutes = router6;

// src/modules/sizeChartMeasurement/sizeChartMeasurement.routes.ts
import { Router as Router7 } from "express";

// src/modules/sizeChartMeasurement/sizeChartMeasurement.consts.ts
var allowedMeasurementSortableFields = [
  "size",
  "sortOrder",
  "isActive"
];
var allowedMeasurementSearchableFields = ["size"];

// src/modules/sizeChartMeasurement/sizeChartMeasurement.service.ts
import httpStatus15 from "http-status";
import { validate as isValidUUID2 } from "uuid";
var createMeasurementRowOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to create a Size chart measurement."
    );
  }
  if (payload.sizeChartId && !isValidUUID2(payload.sizeChartId)) {
    throw new appError_default(
      httpStatus15.BAD_REQUEST,
      "Please provide a valid size chart ID!"
    );
  }
  if (payload.sizeChartId) {
    const isSizeChartExists = await prisma.sizeCharts.findUnique({
      where: {
        id: payload.sizeChartId,
        isDeleted: false
      }
    });
    if (!isSizeChartExists) {
      throw new appError_default(
        httpStatus15.NOT_FOUND,
        "Please provide a valid size chart!"
      );
    }
  }
  const createSizeChartSafePayload = {
    sizeChartId: payload.sizeChartId,
    size: payload.size,
    measurements: payload.measurements,
    sortOrder: payload.sortOrder ?? 0
  };
  const result = await prisma.sizeChartMeasurements.create({
    data: createSizeChartSafePayload
  });
  return result;
};
var getAllMeasurementRowsFromDB = async (performerId, query) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to see all size chart!"
    );
  }
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedMeasurementSortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  const orConditions = [];
  if (query.isActive !== void 0) {
    if (typeof query.isActive === "string") {
      andConditions.push({
        isActive: query.isActive === "true" ? true : false
      });
    } else {
      andConditions.push({
        isActive: toBoolean(query.isActive) === true ? true : false
      });
    }
  }
  if (query.searchTerm) {
    allowedMeasurementSearchableFields.forEach((field) => {
      orConditions.push({
        [field]: {
          contains: query.searchTerm.trim(),
          mode: "insensitive"
        }
      });
    });
    andConditions.push({
      OR: orConditions
    });
  }
  const [result, total] = await Promise.all([
    prisma.sizeChartMeasurements.findMany({
      where: {
        AND: andConditions
      },
      orderBy: {
        [sortBy]: sortOrder
      },
      skip,
      take: limit
    }),
    prisma.sizeChartMeasurements.count({
      where: {
        AND: andConditions
      }
    })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit
    }
  };
};
var getSpecificMeasurementRowFromDB = async (performerId, measurementRowId) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not Found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to see all size chart!"
    );
  }
  const result = await prisma.sizeChartMeasurements.findUnique({
    where: {
      id: measurementRowId
    },
    select: {
      id: true,
      size: true,
      isActive: true,
      measurements: true,
      sortOrder: true
    }
  });
  return result;
};
var updateSpecificMeasurementRowOnDB = async (performerId, sizeMeasurementId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to update size measurement row!"
    );
  }
  const isMeasurementRowExists = await prisma.sizeChartMeasurements.findUnique({
    where: {
      id: sizeMeasurementId
    },
    select: {
      id: true
    }
  });
  if (!isMeasurementRowExists) {
    throw new appError_default(
      httpStatus15.NOT_FOUND,
      "Measurement row your'e trying to update not exists!"
    );
  }
  const safeSizeChartUpdatePayload = {
    ...payload.size !== void 0 && { size: payload.size },
    ...payload.isActive !== void 0 && {
      isActive: toBoolean(payload.isActive)
    },
    ...payload.sortOrder !== void 0 && { sortOrder: payload.sortOrder },
    ...payload.sizeChartId !== void 0 && {
      sizeChartId: payload.sizeChartId
    },
    ...payload.measurements !== void 0 && {
      measurements: payload.measurements
    }
  };
  const result = await prisma.sizeChartMeasurements.update({
    where: {
      id: sizeMeasurementId
    },
    data: safeSizeChartUpdatePayload
  });
  return result;
};
var deleteSpecificMeasurementRowFromDB = async (performerId, measurementId) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to delete a measurement row!"
    );
  }
  if (!isValidUUID2(measurementId)) {
    throw new appError_default(
      httpStatus15.BAD_REQUEST,
      "Please provide a valid measurement row ID!"
    );
  }
  const result = await prisma.sizeChartMeasurements.delete({
    where: {
      id: measurementId
    },
    select: {
      id: true
    }
  });
  return result;
};
var changeSpecificMeasurementRowStatusOnDB = async (performerId, measurementId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus15.UNAUTHORIZED, "Authentication Required!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus15.NOT_FOUND, "User not found!");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
    throw new appError_default(
      httpStatus15.FORBIDDEN,
      "You do not have permission to change measurement row status!"
    );
  }
  if (!isValidUUID2(measurementId)) {
    throw new appError_default(
      httpStatus15.BAD_REQUEST,
      "Please provide a valid measurement row ID!"
    );
  }
  if (payload.isActive === void 0) {
    throw new appError_default(
      httpStatus15.BAD_REQUEST,
      "Please try to provide payload to change active status!"
    );
  }
  const isMeasurementExists = await prisma.sizeChartMeasurements.findUnique({
    where: {
      id: measurementId
    },
    select: {
      id: true,
      isActive: true
    }
  });
  if (!isMeasurementExists) {
    throw new appError_default(
      httpStatus15.NOT_FOUND,
      "Size Chart Measurement row doesn't exists!"
    );
  }
  if (isMeasurementExists.isActive === toBoolean(payload.isActive)) {
    throw new appError_default(httpStatus15.CONFLICT, "Status already updated!");
  }
  const result = await prisma.sizeChartMeasurements.update({
    where: {
      id: measurementId
    },
    data: {
      isActive: toBoolean(payload.isActive)
    }
  });
  return result;
};
var SizeMeasurementServices = {
  createMeasurementRowOnDB,
  getAllMeasurementRowsFromDB,
  getSpecificMeasurementRowFromDB,
  updateSpecificMeasurementRowOnDB,
  deleteSpecificMeasurementRowFromDB,
  changeSpecificMeasurementRowStatusOnDB
};

// src/modules/sizeChartMeasurement/sizeChartMeasurement.controller.ts
import httpStatus16 from "http-status";
var createMeasurementRow = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await SizeMeasurementServices.createMeasurementRowOnDB(
      performerId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Row created Successfully!",
      statusCode: httpStatus16.CREATED,
      data: result
    });
  }
);
var getAllMeasurementRow = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const query = req.query;
    const result = await SizeMeasurementServices.getAllMeasurementRowsFromDB(
      performerId,
      query
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Rows retrieve Successfully!",
      statusCode: httpStatus16.OK,
      data: result
    });
  }
);
var getSpecificMeasurementRow = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const result = await SizeMeasurementServices.getSpecificMeasurementRowFromDB(
      performerId,
      measurementId
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Row retrieve Successfully!",
      statusCode: httpStatus16.OK,
      data: result
    });
  }
);
var updateSpecificMeasurementRow = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const payload = req.body;
    const result = await SizeMeasurementServices.updateSpecificMeasurementRowOnDB(
      performerId,
      measurementId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Row updated Successfully!",
      statusCode: httpStatus16.OK,
      data: result
    });
  }
);
var deleteSpecificMeasurementRow = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const result = await SizeMeasurementServices.deleteSpecificMeasurementRowFromDB(
      performerId,
      measurementId
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Row deleted Successfully!",
      statusCode: httpStatus16.OK,
      data: result
    });
  }
);
var changeSpecificMeasurementRowStatus = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const measurementId = req.params.id;
    const payload = req.body;
    const result = await SizeMeasurementServices.changeSpecificMeasurementRowStatusOnDB(
      performerId,
      measurementId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Measurement Row status changed Successfully!",
      statusCode: httpStatus16.OK,
      data: result
    });
  }
);
var SizeChartMeasurementController = {
  createMeasurementRow,
  getAllMeasurementRow,
  getSpecificMeasurementRow,
  updateSpecificMeasurementRow,
  deleteSpecificMeasurementRow,
  changeSpecificMeasurementRowStatus
};

// src/modules/sizeChartMeasurement/sizeChartMeasurement.validations.ts
import { z as z10 } from "zod";

// src/utils/jsonParser.ts
import { z as z9 } from "zod";
var jsonParser = (schema) => z9.preprocess((value) => {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}, schema);

// src/modules/sizeChartMeasurement/sizeChartMeasurement.validations.ts
var createSizeChartMeasurementSchema = z10.object({
  sizeChartId: z10.string("size chart id is required").uuid("Invalid size chart ID"),
  size: z10.string().min(1, "Size is required").max(20, "Size cannot exceed 20 characters"),
  measurements: jsonParser(
    z10.record(z10.string(), z10.union([z10.string(), z10.number()])).refine(
      (data) => Object.keys(data).length > 0,
      "At least one measurement is required"
    )
  ),
  sortOrder: z10.preprocess((value) => {
    if (typeof value === "string" && value.trim() !== "") {
      return Number(value);
    }
    return value;
  }, z10.number().int("Sort order must be an integer").min(-32768).max(32767))
});
var updateSizeChartMeasurementSchema = z10.object({
  size: z10.string().min(1, "Size cannot be empty").max(20, "Size cannot exceed 20 characters").optional(),
  measurements: jsonParser(
    z10.record(z10.string(), z10.union([z10.string(), z10.number()])).refine(
      (data) => Object.keys(data).length > 0,
      "At least one measurement is required"
    ).optional()
  ).optional(),
  sortOrder: z10.preprocess((value) => {
    if (typeof value === "string" && value.trim() !== "") {
      return Number(value);
    }
    return value;
  }, z10.number().int("Sort order must be an integer").min(-32768).max(32767)).optional(),
  isActive: z10.enum(["true", "false"]).transform((value) => value === "true").optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  "Please provide at least one field to update"
);
var getAllSizeChartMeasurementRowQueryValidationSchema = z10.object({
  searchTerm: z10.string().optional(),
  page: z10.coerce.number().int().positive().optional(),
  limit: z10.coerce.number().int().positive().optional(),
  sortBy: z10.enum(["size", "sortOrder"]).optional(),
  sortOrder: z10.enum(["asc", "desc"]).optional(),
  isActive: z10.enum(["true", "false"]).transform((value) => value === "true").optional()
  // createdAtFrom: z.coerce.date().optional(),
  // createdAtTo: z.coerce.date().optional(),
});
var changeSizeChartMeasurementRowStatusValidationSchema = z10.object({
  isActive: z10.enum(["true", "false"]).transform((value) => value === "true").optional()
}).refine(
  (data) => Object.keys(data).length > 0,
  "Please provide at least one field to update"
);

// src/modules/sizeChartMeasurement/sizeChartMeasurement.routes.ts
var router7 = Router7();
router7.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(createSizeChartMeasurementSchema),
  SizeChartMeasurementController.createMeasurementRow
);
router7.get(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    query: getAllSizeChartMeasurementRowQueryValidationSchema
  }),
  SizeChartMeasurementController.getAllMeasurementRow
);
router7.get(
  "/:id",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  SizeChartMeasurementController.getSpecificMeasurementRow
);
router7.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(updateSizeChartMeasurementSchema),
  SizeChartMeasurementController.updateSpecificMeasurementRow
);
router7.delete(
  "/:id/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  SizeChartMeasurementController.deleteSpecificMeasurementRow
);
router7.patch(
  "/:id/change-status",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadTextOnly(),
  validateSchema(changeSizeChartMeasurementRowStatusValidationSchema),
  SizeChartMeasurementController.deleteSpecificMeasurementRow
);
var sizeChartMeasurementRoutes = router7;

// src/modules/product/product.routes.ts
import { Router as Router8 } from "express";

// src/modules/product/product.controller.ts
import httpStatus19 from "http-status";

// src/modules/product/product.service.ts
import httpStatus18 from "http-status";
import { randomUUID as randomUUID2 } from "crypto";

// src/modules/stockManagement/legacyStockSync.ts
import { randomUUID } from "crypto";
import httpStatus17 from "http-status";
var lockDefaultWarehouse = async (tx) => {
  const warehouse = await tx.warehouses.findFirst({
    where: { isDefault: true, isDeleted: false },
    select: { id: true, updatedAt: true }
  });
  if (!warehouse) {
    throw new appError_default(
      httpStatus17.INTERNAL_SERVER_ERROR,
      "The default warehouse is missing. Apply the inventory migration."
    );
  }
  const locked = await tx.warehouses.updateMany({
    where: {
      id: warehouse.id,
      updatedAt: warehouse.updatedAt,
      isDeleted: false
    },
    data: { isDeleted: false }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus17.CONFLICT,
      "Default warehouse changed concurrently. Please retry."
    );
  }
  return warehouse.id;
};
var syncLegacyVariantInventory = async (tx, input) => {
  const defaultWarehouseId = await lockDefaultWarehouse(tx);
  const variant = await tx.productVariants.findFirst({
    where: { id: input.variantId, isDeleted: false },
    select: {
      id: true,
      stock: true,
      reservedStock: true,
      lowStockThreshold: true,
      status: true,
      updatedAt: true
    }
  });
  if (!variant) {
    throw new appError_default(httpStatus17.NOT_FOUND, "Product variant not found.");
  }
  const variantLock = await tx.productVariants.updateMany({
    where: {
      id: variant.id,
      isDeleted: false,
      updatedAt: variant.updatedAt
    },
    data: { status: variant.status }
  });
  if (variantLock.count !== 1) {
    throw new appError_default(
      httpStatus17.CONFLICT,
      "Product variant changed concurrently. Please retry."
    );
  }
  let inventories = await tx.inventories.findMany({
    where: { variantId: input.variantId, isDeleted: false },
    orderBy: [{ warehouseId: "asc" }, { id: "asc" }]
  });
  let defaultInventory = inventories.find(
    (inventory) => inventory.warehouseId === defaultWarehouseId
  );
  if (!defaultInventory) {
    defaultInventory = await tx.inventories.create({
      data: {
        variantId: input.variantId,
        warehouseId: defaultWarehouseId,
        quantityOnHand: 0,
        quantityReserved: 0,
        reOrderLevel: input.lowStockThreshold ?? variant.lowStockThreshold
      }
    });
    inventories = [...inventories, defaultInventory].sort(
      (a, b) => a.warehouseId.localeCompare(b.warehouseId)
    );
  }
  for (const inventory of inventories) {
    const locked = await tx.inventories.updateMany({
      where: {
        id: inventory.id,
        isDeleted: false,
        updatedAt: inventory.updatedAt
      },
      data: {
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved
      }
    });
    if (locked.count !== 1) {
      throw new appError_default(
        httpStatus17.CONFLICT,
        "Inventory changed concurrently. Please retry."
      );
    }
  }
  const initial = new Map(
    inventories.map((inventory) => [
      inventory.id,
      {
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved
      }
    ])
  );
  const state = new Map(
    inventories.map((inventory) => [
      inventory.id,
      {
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved
      }
    ])
  );
  const getTotal = (key) => [...state.values()].reduce((total, inventory) => total + inventory[key], 0);
  const targetStock = input.stock ?? getTotal("quantityOnHand");
  const targetReservedStock = input.reservedStock ?? getTotal("quantityReserved");
  const targetLowStockThreshold = input.lowStockThreshold ?? variant.lowStockThreshold;
  if (targetStock < 0 || targetReservedStock < 0 || targetReservedStock > targetStock) {
    throw new appError_default(httpStatus17.BAD_REQUEST, "Invalid physical or reserved stock.");
  }
  const releaseQuantity = Math.max(
    0,
    getTotal("quantityReserved") - targetReservedStock
  );
  let remaining = releaseQuantity;
  for (const inventory of inventories) {
    if (!remaining) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const amount2 = Math.min(remaining, current.quantityReserved);
    current.quantityReserved -= amount2;
    remaining -= amount2;
  }
  const physicalIncrease = Math.max(
    0,
    targetStock - getTotal("quantityOnHand")
  );
  if (physicalIncrease) {
    const current = state.get(defaultInventory.id);
    if (!current) throw new appError_default(httpStatus17.INTERNAL_SERVER_ERROR, "Inventory state is missing.");
    current.quantityOnHand += physicalIncrease;
  }
  let physicalDecrease = Math.max(
    0,
    getTotal("quantityOnHand") - targetStock
  );
  for (const inventory of inventories) {
    if (!physicalDecrease) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const available = current.quantityOnHand - current.quantityReserved;
    const amount2 = Math.min(physicalDecrease, available);
    current.quantityOnHand -= amount2;
    physicalDecrease -= amount2;
  }
  if (physicalDecrease) {
    throw new appError_default(
      httpStatus17.CONFLICT,
      "Legacy stock update cannot reduce stock below reserved quantities."
    );
  }
  let reserveIncrease = Math.max(
    0,
    targetReservedStock - getTotal("quantityReserved")
  );
  for (const inventory of inventories) {
    if (!reserveIncrease) break;
    const current = state.get(inventory.id);
    if (!current) continue;
    const available = current.quantityOnHand - current.quantityReserved;
    const amount2 = Math.min(reserveIncrease, available);
    current.quantityReserved += amount2;
    reserveIncrease -= amount2;
  }
  if (reserveIncrease) {
    throw new appError_default(
      httpStatus17.CONFLICT,
      "Legacy reserved stock exceeds physical stock."
    );
  }
  for (const inventory of inventories) {
    const current = state.get(inventory.id);
    if (!current || current.quantityReserved > current.quantityOnHand) {
      throw new appError_default(httpStatus17.CONFLICT, "Inventory stock values are inconsistent.");
    }
    await tx.inventories.update({
      where: { id: inventory.id },
      data: {
        quantityOnHand: current.quantityOnHand,
        quantityReserved: current.quantityReserved,
        ...inventory.warehouseId === defaultWarehouseId && {
          reOrderLevel: targetLowStockThreshold
        }
      }
    });
  }
  const changed = inventories.filter((inventory) => {
    const before = initial.get(inventory.id);
    const after = state.get(inventory.id);
    return before !== void 0 && after !== void 0 && (before.quantityOnHand !== after.quantityOnHand || before.quantityReserved !== after.quantityReserved);
  });
  if (changed.length) {
    const hasPhysicalChange = changed.some((inventory) => {
      const before = initial.get(inventory.id);
      const after = state.get(inventory.id);
      return before?.quantityOnHand !== after?.quantityOnHand;
    });
    const operationId = randomUUID();
    await tx.stockOperations.create({
      data: {
        id: operationId,
        type: hasPhysicalChange ? "ADJUSTMENT" : "RESERVATION",
        status: "COMPLETED",
        warehouseId: defaultWarehouseId,
        reason: "Stock synchronized through the existing product API",
        createdById: input.performedById
      }
    });
    for (const inventory of changed) {
      const before = initial.get(inventory.id);
      const after = state.get(inventory.id);
      if (!before || !after) continue;
      const physicalDelta = after.quantityOnHand - before.quantityOnHand;
      const reservedDelta = after.quantityReserved - before.quantityReserved;
      await tx.stockOperationItems.create({
        data: {
          operationId,
          inventoryId: inventory.id,
          variantId: input.variantId,
          quantity: Math.max(Math.abs(physicalDelta), Math.abs(reservedDelta)),
          ...physicalDelta !== 0 && {
            adjustmentType: physicalDelta > 0 ? "INCREASE" : "DECREASE",
            previousQuantity: before.quantityOnHand,
            adjustedQuantity: Math.abs(physicalDelta),
            resultingQuantity: after.quantityOnHand
          }
        }
      });
      if (physicalDelta !== 0) {
        await tx.stockManagements.create({
          data: {
            inventoryId: inventory.id,
            operationId,
            performedById: input.performedById,
            type: "ADJUSTMENT",
            quantity: Math.abs(physicalDelta),
            stockBefore: before.quantityOnHand,
            stockAfter: after.quantityOnHand,
            reservedBefore: before.quantityReserved,
            reservedAfter: after.quantityReserved,
            note: "Stock synchronized through the existing product API",
            reason: "Stock synchronized through the existing product API",
            referenceId: operationId,
            referenceType: "StockOperation",
            idempotencyKey: `${operationId}:${inventory.id}:physical`
          }
        });
      }
      if (reservedDelta !== 0) {
        await tx.stockManagements.create({
          data: {
            inventoryId: inventory.id,
            operationId,
            performedById: input.performedById,
            type: reservedDelta > 0 ? "RESERVED" : "RELEASED",
            quantity: Math.abs(reservedDelta),
            stockBefore: before.quantityOnHand,
            stockAfter: after.quantityOnHand,
            reservedBefore: before.quantityReserved,
            reservedAfter: after.quantityReserved,
            note: "Reserved stock synchronized through the existing product API",
            reason: "Reserved stock synchronized through the existing product API",
            referenceId: operationId,
            referenceType: "StockOperation",
            idempotencyKey: `${operationId}:${inventory.id}:reserved`
          }
        });
      }
    }
  }
  await tx.productVariants.update({
    where: { id: input.variantId },
    data: {
      stock: targetStock,
      reservedStock: targetReservedStock,
      lowStockThreshold: targetLowStockThreshold
    }
  });
};

// src/modules/product/product.service.ts
var createProductOnDB = async (performerId, payload, images) => {
  const uploadedPublicIds = [];
  try {
    const { product, gallery, variants, categories } = payload;
    const productImage = images?.image ?? [];
    const mainProductImage = productImage[0];
    const variantImages = images?.variant ?? [];
    const galleryImages = images?.gallery ?? [];
    const {
      brandId,
      sizeChartId,
      name,
      slug,
      shortDescription,
      description,
      price,
      salePrice,
      status,
      isFeatured,
      isNewArrival,
      isBestSeller,
      metaTitle,
      metaDescription,
      publishedAt
    } = payload.product;
    let variantData = [];
    let galleryData = [];
    let categoriesData = [];
    if (!performerId) {
      throw new appError_default(httpStatus18.UNAUTHORIZED, "Authentication Required!");
    }
    const performer = await prisma.users.findUnique({
      where: {
        id: performerId,
        isDeleted: false
      },
      select: {
        status: true,
        role: true
      }
    });
    if (!performer) {
      throw new appError_default(httpStatus18.NOT_FOUND, "User not found!");
    }
    if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
      throw new appError_default(
        httpStatus18.FORBIDDEN,
        "You do not have permission to create a product!"
      );
    }
    if (!name?.trim() || !shortDescription?.trim() || !Number.isFinite(price) || price <= 0) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Please provide valid information to create product!"
      );
    }
    if (salePrice !== void 0 && (!Number.isFinite(salePrice) || salePrice <= 0 || salePrice > price)) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Sale price must be greater than zero and equal to or lower than the original price!"
      );
    }
    const validSlug = slug?.trim().toLowerCase() || name.trim().toLowerCase().replace(/\s+/g, "-");
    if (!mainProductImage?.buffer?.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Main product image is required!"
      );
    }
    if (variants?.length) {
      if (variantImages.length !== variants.length) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "Variant images count does not match variants count!"
        );
      }
      if (variantImages.some((image) => !image?.buffer?.length)) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "One or more variant images are missing!"
        );
      }
    }
    if (gallery?.length) {
      if (galleryImages.length !== gallery.length) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "Gallery images count does not match gallery items count!"
        );
      }
      if (galleryImages.some((image) => !image?.buffer?.length)) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "One or more gallery images are missing!"
        );
      }
    }
    const uniqueCategoryIds = [...new Set(categories ?? [])];
    const [
      existingProduct,
      targetedBrand,
      targetedSizeChart,
      existingCategories
    ] = await Promise.all([
      prisma.products.findUnique({
        where: { slug: validSlug },
        select: { id: true }
      }),
      brandId ? prisma.brands.findUnique({
        where: { id: brandId },
        select: { id: true }
      }) : Promise.resolve(null),
      sizeChartId ? prisma.sizeCharts.findUnique({
        where: { id: sizeChartId },
        select: { id: true }
      }) : Promise.resolve(null),
      uniqueCategoryIds.length ? prisma.categories.findMany({
        where: {
          id: { in: uniqueCategoryIds },
          status: "ACTIVE",
          isDeleted: false
        },
        select: { id: true }
      }) : Promise.resolve([])
    ]);
    if (existingProduct) {
      throw new appError_default(
        httpStatus18.CONFLICT,
        "Product with this slug already exists!"
      );
    }
    if (brandId && !targetedBrand) {
      throw new appError_default(httpStatus18.NOT_FOUND, "Please assign a valid brand!");
    }
    if (sizeChartId && !targetedSizeChart) {
      throw new appError_default(
        httpStatus18.NOT_FOUND,
        "Please assign a valid size chart!"
      );
    }
    if (existingCategories.length !== uniqueCategoryIds.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more categories are invalid, inactive, or deleted!"
      );
    }
    categoriesData = existingCategories.map((category) => category.id);
    const uploadImage = async (file, folder, errorMessage) => {
      const uploadedImage = await uploadCloudinary_default(file, folder);
      if (uploadedImage.public_id) {
        uploadedPublicIds.push(uploadedImage.public_id);
      }
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new appError_default(httpStatus18.INTERNAL_SERVER_ERROR, errorMessage);
      }
      return uploadedImage;
    };
    const uploadTasks = [
      () => uploadImage(
        mainProductImage,
        "product-img",
        "Something went wrong while uploading product image!"
      ),
      ...(variants ?? []).map((_, index) => {
        const file = variantImages[index];
        if (!file) {
          throw new appError_default(
            httpStatus18.BAD_REQUEST,
            `Variant image at index ${index} is missing!`
          );
        }
        return () => uploadImage(file, "variant-img", "Variant image upload failed!");
      }),
      ...(gallery ?? []).map((_, index) => {
        const file = galleryImages[index];
        if (!file) {
          throw new appError_default(
            httpStatus18.BAD_REQUEST,
            `Gallery image at index ${index} is missing!`
          );
        }
        return () => uploadImage(file, "product-gallery", "Gallery image upload failed!");
      })
    ];
    const uploadedImages = await uploadImagesSafely(uploadTasks);
    const uploadedProductImage = uploadedImages[0];
    if (!uploadedProductImage) {
      throw new appError_default(
        httpStatus18.INTERNAL_SERVER_ERROR,
        "Product image upload failed!"
      );
    }
    variantData = (variants ?? []).map((variant, index) => {
      const uploadedImage = uploadedImages[index + 1];
      if (!uploadedImage) {
        throw new appError_default(
          httpStatus18.INTERNAL_SERVER_ERROR,
          "Variant image upload failed!"
        );
      }
      return {
        ...variant,
        image: uploadedImage.secure_url,
        imagePublicId: uploadedImage.public_id
      };
    });
    const galleryOffset = 1 + (variants?.length ?? 0);
    galleryData = (gallery ?? []).map((item, index) => {
      const uploadedImage = uploadedImages[galleryOffset + index];
      if (!uploadedImage) {
        throw new appError_default(
          httpStatus18.INTERNAL_SERVER_ERROR,
          "Gallery image upload failed!"
        );
      }
      return {
        ...item,
        url: uploadedImage.secure_url,
        imagePublicId: uploadedImage.public_id
      };
    });
    const productCreateData = {
      name: name.trim(),
      slug: validSlug,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      price,
      image: uploadedProductImage.secure_url,
      imagePublicId: uploadedProductImage.public_id,
      ...brandId !== void 0 && { brandId },
      ...sizeChartId !== void 0 && { sizeChartId },
      ...salePrice !== void 0 && { salePrice },
      ...status !== void 0 && { status },
      ...isFeatured !== void 0 && { isFeatured },
      ...isNewArrival !== void 0 && { isNewArrival },
      ...isBestSeller !== void 0 && { isBestSeller },
      ...metaTitle !== void 0 && { metaTitle },
      ...metaDescription !== void 0 && { metaDescription },
      ...publishedAt && { publishedAt }
    };
    const result = await prisma.$transaction(async (tx) => {
      const product2 = await tx.products.create({
        data: productCreateData,
        select: {
          id: true,
          name: true,
          slug: true
        }
      });
      if (categoriesData?.length) {
        await tx.categoryProducts.createMany({
          data: categoriesData.map((categoryId) => ({
            id: randomUUID2(),
            productId: product2.id,
            categoryId
          }))
        });
      }
      if (variantData.length) {
        await lockDefaultWarehouse(tx);
        await tx.productVariants.createMany({
          data: variantData.map((variant) => ({
            ...variant,
            productId: product2.id
          }))
        });
        const createdVariants = await tx.productVariants.findMany({
          where: {
            productId: product2.id,
            sku: { in: variantData.map((variant) => variant.sku) },
            isDeleted: false
          },
          select: {
            id: true,
            stock: true,
            reservedStock: true,
            lowStockThreshold: true
          }
        });
        for (const variant of createdVariants) {
          await syncLegacyVariantInventory(tx, {
            variantId: variant.id,
            stock: variant.stock,
            reservedStock: variant.reservedStock,
            lowStockThreshold: variant.lowStockThreshold,
            performedById: performerId
          });
        }
      }
      if (galleryData.length) {
        await tx.productImages.createMany({
          data: galleryData.map((gData) => ({
            ...gData,
            productId: product2.id
          }))
        });
      }
      return product2;
    });
    return result;
  } catch (error) {
    if (uploadedPublicIds.length) {
      try {
        await deleteCloudinaryAssets(uploadedPublicIds);
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }
    throw error;
  }
};
var verifyProductManager = async (performerId) => {
  if (!performerId) {
    throw new appError_default(httpStatus18.UNAUTHORIZED, "Authentication is required.");
  }
  const performer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      id: true,
      isDeleted: true,
      role: true,
      status: true
    }
  });
  if (!performer || performer.isDeleted) {
    throw new appError_default(httpStatus18.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus18.FORBIDDEN,
      "You do not have permission to manage products."
    );
  }
  return performer.id;
};
var uploadImagesInBatches = async (tasks, batchSize = 3) => {
  for (let offset = 0; offset < tasks.length; offset += batchSize) {
    await uploadImagesSafely(tasks.slice(offset, offset + batchSize));
  }
};
var updateProductOnDB = async (performerId, productId, payload, images) => {
  const uploadedPublicIds = [];
  try {
    const managerId = await verifyProductManager(performerId);
    if (!isValidProductId(productId)) {
      throw new appError_default(httpStatus18.BAD_REQUEST, "Invalid product ID.");
    }
    const productFields = payload.product ?? {};
    const hasProductFields = Object.keys(productFields).length > 0;
    const mainImage = images?.image?.[0];
    const variantImages = images?.variant ?? [];
    const galleryImages = images?.gallery ?? [];
    const variants = payload.variants;
    const gallery = payload.gallery;
    const categories = payload.categories;
    if (!hasProductFields && categories === void 0 && variants === void 0 && gallery === void 0 && !mainImage && !variantImages.length && !galleryImages.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Provide at least one product field, relationship, or replacement image."
      );
    }
    if ((images?.image?.length ?? 0) > 1) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Only one main product image can be uploaded."
      );
    }
    if (mainImage && !mainImage.buffer.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "The replacement product image is empty."
      );
    }
    if (variants === void 0 && variantImages.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Variant images require a variants array."
      );
    }
    if (gallery === void 0 && galleryImages.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Gallery images require a gallery array."
      );
    }
    if (variantImages.length && variantImages.length !== (variants?.length ?? 0)) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Variant image count must match the supplied variants."
      );
    }
    if (variantImages.some((file) => !file?.buffer?.length)) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more variant images are empty."
      );
    }
    if (galleryImages.length && galleryImages.length !== (gallery?.length ?? 0)) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Gallery image count must match the supplied gallery items."
      );
    }
    if (galleryImages.some((file) => !file?.buffer?.length)) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more gallery images are empty."
      );
    }
    if ((variants ?? []).some((variant) => !variant.id) && !variantImages.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "New variants require an image."
      );
    }
    if ((gallery ?? []).some((item) => !item.id) && !galleryImages.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "New gallery items require an image."
      );
    }
    const variantIds = (variants ?? []).map((variant) => variant.id).filter((id) => id !== void 0);
    const galleryIds = (gallery ?? []).map((item) => item.id).filter((id) => id !== void 0);
    if (new Set(variantIds).size !== variantIds.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "A variant can only appear once in the update."
      );
    }
    if (new Set(galleryIds).size !== galleryIds.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "A gallery item can only appear once in the update."
      );
    }
    const targetedProduct = await prisma.products.findFirst({
      where: { id: productId, isDeleted: false },
      select: {
        id: true,
        slug: true,
        price: true,
        salePrice: true,
        variant: {
          where: { isDeleted: false },
          select: {
            id: true,
            imagePublicId: true,
            price: true,
            salePrice: true,
            stock: true,
            reservedStock: true,
            lowStockThreshold: true
          }
        },
        gallery: {
          where: { isDeleted: false },
          select: {
            id: true,
            imagePublicId: true
          }
        }
      }
    });
    if (!targetedProduct) {
      throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
    }
    const requestedPrice = productFields.price ?? Number(targetedProduct.price);
    const requestedSalePrice = productFields.salePrice === void 0 ? targetedProduct.salePrice === null ? null : Number(targetedProduct.salePrice) : productFields.salePrice;
    if (requestedSalePrice !== null && requestedSalePrice >= requestedPrice) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "Sale price must be lower than the regular price."
      );
    }
    const existingVariantIds = new Set(
      targetedProduct.variant.map((variant) => variant.id)
    );
    const existingGalleryIds = new Set(
      targetedProduct.gallery.map((item) => item.id)
    );
    if (variantIds.some((id) => !existingVariantIds.has(id))) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more variants do not belong to this product."
      );
    }
    if (galleryIds.some((id) => !existingGalleryIds.has(id))) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more gallery items do not belong to this product."
      );
    }
    const existingVariantsById = new Map(
      targetedProduct.variant.map((variant) => [variant.id, variant])
    );
    for (const variant of variants ?? []) {
      const currentVariant = variant.id ? existingVariantsById.get(variant.id) : void 0;
      const nextPrice = variant.price ?? (currentVariant ? Number(currentVariant.price) : 0);
      const nextSalePrice = variant.salePrice === void 0 ? currentVariant?.salePrice === null || currentVariant?.salePrice === void 0 ? null : Number(currentVariant.salePrice) : variant.salePrice;
      const nextStock = variant.stock ?? currentVariant?.stock ?? 0;
      const nextReservedStock = variant.reservedStock ?? currentVariant?.reservedStock ?? 0;
      if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "Variant sale price must be lower than its regular price."
        );
      }
      if (nextReservedStock > nextStock) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "Reserved stock cannot exceed total stock."
        );
      }
    }
    const uniqueCategoryIds = [...new Set(categories ?? [])];
    const [slugConflict, targetedBrand, targetedSizeChart, existingCategories] = await Promise.all([
      productFields.slug ? prisma.products.findFirst({
        where: {
          slug: productFields.slug,
          id: { not: productId }
        },
        select: { id: true }
      }) : Promise.resolve(null),
      productFields.brandId ? prisma.brands.findUnique({
        where: { id: productFields.brandId },
        select: { id: true }
      }) : Promise.resolve(null),
      productFields.sizeChartId ? prisma.sizeCharts.findFirst({
        where: {
          id: productFields.sizeChartId,
          isDeleted: false,
          isActive: true
        },
        select: { id: true }
      }) : Promise.resolve(null),
      categories !== void 0 && uniqueCategoryIds.length ? prisma.categories.findMany({
        where: {
          id: { in: uniqueCategoryIds },
          status: "ACTIVE",
          isDeleted: false
        },
        select: { id: true }
      }) : Promise.resolve([])
    ]);
    if (slugConflict) {
      throw new appError_default(
        httpStatus18.CONFLICT,
        "A product with this slug already exists."
      );
    }
    if (productFields.brandId !== void 0 && productFields.brandId !== null && !targetedBrand) {
      throw new appError_default(httpStatus18.NOT_FOUND, "Brand not found.");
    }
    if (productFields.sizeChartId !== void 0 && productFields.sizeChartId !== null && !targetedSizeChart) {
      throw new appError_default(httpStatus18.NOT_FOUND, "Size chart not found.");
    }
    if (categories !== void 0 && existingCategories.length !== uniqueCategoryIds.length) {
      throw new appError_default(
        httpStatus18.BAD_REQUEST,
        "One or more categories are invalid, inactive, or deleted."
      );
    }
    const productUpdateData = {
      ...productFields.brandId !== void 0 && {
        brandId: productFields.brandId
      },
      ...productFields.sizeChartId !== void 0 && {
        sizeChartId: productFields.sizeChartId
      },
      ...productFields.name !== void 0 && { name: productFields.name },
      ...productFields.slug !== void 0 && { slug: productFields.slug },
      ...productFields.shortDescription !== void 0 && {
        shortDescription: productFields.shortDescription
      },
      ...productFields.description !== void 0 && {
        description: productFields.description
      },
      ...productFields.price !== void 0 && {
        price: productFields.price
      },
      ...productFields.salePrice !== void 0 && {
        salePrice: productFields.salePrice
      },
      ...productFields.status !== void 0 && {
        status: productFields.status
      },
      ...productFields.isFeatured !== void 0 && {
        isFeatured: productFields.isFeatured
      },
      ...productFields.isNewArrival !== void 0 && {
        isNewArrival: productFields.isNewArrival
      },
      ...productFields.isBestSeller !== void 0 && {
        isBestSeller: productFields.isBestSeller
      },
      ...productFields.metaTitle !== void 0 && {
        metaTitle: productFields.metaTitle
      },
      ...productFields.metaDescription !== void 0 && {
        metaDescription: productFields.metaDescription
      },
      ...productFields.publishedAt !== void 0 && {
        publishedAt: productFields.publishedAt
      }
    };
    let uploadedMainImage;
    const uploadedVariantImages = [];
    const uploadedGalleryImages = [];
    const uploadTasks = [];
    const uploadAndTrack = async (file, folder) => {
      const uploadedImage = await uploadCloudinary_default(file, folder);
      if (uploadedImage.public_id) {
        uploadedPublicIds.push(uploadedImage.public_id);
      }
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new appError_default(
          httpStatus18.INTERNAL_SERVER_ERROR,
          "Image upload failed."
        );
      }
      return uploadedImage;
    };
    if (mainImage) {
      uploadTasks.push(async () => {
        uploadedMainImage = await uploadAndTrack(mainImage, "product-img");
      });
    }
    for (let index = 0; index < variantImages.length; index += 1) {
      const file = variantImages[index];
      if (!file) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "A variant image is missing."
        );
      }
      uploadTasks.push(async () => {
        uploadedVariantImages[index] = await uploadAndTrack(
          file,
          "variant-img"
        );
      });
    }
    for (let index = 0; index < galleryImages.length; index += 1) {
      const file = galleryImages[index];
      if (!file) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "A gallery image is missing."
        );
      }
      uploadTasks.push(async () => {
        uploadedGalleryImages[index] = await uploadAndTrack(
          file,
          "product-gallery"
        );
      });
    }
    await uploadImagesInBatches(uploadTasks);
    if (uploadedMainImage) {
      productUpdateData.image = uploadedMainImage.secure_url;
      productUpdateData.imagePublicId = uploadedMainImage.public_id;
    }
    const obsoletePublicIds = [];
    const result = await prisma.$transaction(async (tx) => {
      const currentProduct = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          imagePublicId: true,
          price: true,
          salePrice: true,
          variant: {
            where: { isDeleted: false },
            select: {
              id: true,
              imagePublicId: true,
              price: true,
              salePrice: true,
              stock: true,
              reservedStock: true,
              lowStockThreshold: true
            }
          },
          gallery: {
            where: { isDeleted: false },
            select: {
              id: true,
              imagePublicId: true
            }
          }
        }
      });
      if (!currentProduct) {
        throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
      }
      if (variants !== void 0) {
        await lockDefaultWarehouse(tx);
      }
      const nextPrice = productFields.price ?? Number(currentProduct.price);
      const nextSalePrice = productFields.salePrice === void 0 ? currentProduct.salePrice === null ? null : Number(currentProduct.salePrice) : productFields.salePrice;
      if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "Sale price must be lower than the regular price."
        );
      }
      const currentVariantIds = new Set(
        currentProduct.variant.map((variant) => variant.id)
      );
      const currentGalleryIds = new Set(
        currentProduct.gallery.map((item) => item.id)
      );
      if (variantIds.some((id) => !currentVariantIds.has(id))) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "One or more variants do not belong to this product."
        );
      }
      if (galleryIds.some((id) => !currentGalleryIds.has(id))) {
        throw new appError_default(
          httpStatus18.BAD_REQUEST,
          "One or more gallery items do not belong to this product."
        );
      }
      if (uploadedMainImage) {
        obsoletePublicIds.push(currentProduct.imagePublicId);
      }
      const selectedProduct = Object.keys(productUpdateData).length ? await tx.products.update({
        where: { id: productId, isDeleted: false },
        data: productUpdateData,
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          image: true
        }
      }) : await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
          image: true
        }
      });
      if (!selectedProduct) {
        throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
      }
      if (categories !== void 0) {
        await tx.categoryProducts.deleteMany({ where: { productId } });
        if (uniqueCategoryIds.length) {
          await tx.categoryProducts.createMany({
            data: uniqueCategoryIds.map((categoryId) => ({
              id: randomUUID2(),
              productId,
              categoryId
            }))
          });
        }
      }
      if (gallery !== void 0) {
        const retainedIds = galleryIds;
        const removedWhere = {
          productId,
          isDeleted: false,
          ...retainedIds.length ? { id: { notIn: retainedIds } } : {}
        };
        const removedGallery = await tx.productImages.findMany({
          where: removedWhere,
          select: { id: true, imagePublicId: true }
        });
        obsoletePublicIds.push(
          ...removedGallery.map((item) => item.imagePublicId)
        );
        if (removedGallery.length) {
          await tx.productImages.updateMany({
            where: { id: { in: removedGallery.map((item) => item.id) } },
            data: { isDeleted: true }
          });
        }
        const currentGalleryById = new Map(
          currentProduct.gallery.map((item) => [item.id, item])
        );
        for (let index = 0; index < gallery.length; index += 1) {
          const item = gallery[index];
          if (!item) continue;
          const uploadedImage = uploadedGalleryImages[index];
          if (item.id) {
            const existing = currentGalleryById.get(item.id);
            if (!existing) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "A gallery item does not belong to this product."
              );
            }
            const data = {
              ...item.alt !== void 0 && { alt: item.alt },
              ...item.logo !== void 0 && { logo: item.logo },
              ...item.isPrimary !== void 0 && {
                isPrimary: item.isPrimary
              },
              ...item.sortOrder !== void 0 && {
                sortOrder: item.sortOrder
              },
              ...uploadedImage && {
                url: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id
              }
            };
            if (uploadedImage) {
              obsoletePublicIds.push(existing.imagePublicId);
            }
            if (Object.keys(data).length) {
              await tx.productImages.update({
                where: { id: item.id },
                data
              });
            }
          } else {
            if (!uploadedImage || item.sortOrder === void 0) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "New gallery items require an image and sort order."
              );
            }
            await tx.productImages.create({
              data: {
                productId,
                url: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
                sortOrder: item.sortOrder,
                ...item.alt !== void 0 && { alt: item.alt },
                ...item.logo !== void 0 && { logo: item.logo },
                ...item.isPrimary !== void 0 && {
                  isPrimary: item.isPrimary
                }
              }
            });
          }
        }
      }
      if (variants !== void 0) {
        const retainedIds = variantIds;
        const removedWhere = {
          productId,
          isDeleted: false,
          ...retainedIds.length ? { id: { notIn: retainedIds } } : {}
        };
        const removedVariants = await tx.productVariants.findMany({
          where: removedWhere,
          select: { id: true, imagePublicId: true }
        });
        if (removedVariants.length) {
          const removedVariantIds = removedVariants.map(
            (variant) => variant.id
          );
          for (const variantId of [...removedVariantIds].sort()) {
            await tx.$queryRaw`
              SELECT "id" FROM "ProductVariants"
              WHERE "id" = ${variantId}::uuid AND "isDeleted" = false
              FOR UPDATE
            `;
          }
          const inventories = await tx.inventories.findMany({
            where: {
              variantId: { in: removedVariantIds },
              isDeleted: false
            },
            select: {
              variantId: true,
              quantityOnHand: true,
              quantityReserved: true
            }
          });
          if (inventories.some(
            (inventory) => inventory.quantityOnHand > 0 || inventory.quantityReserved > 0
          )) {
            throw new appError_default(
              httpStatus18.CONFLICT,
              "Variants with physical or reserved stock cannot be removed."
            );
          }
          const activeOperation = await tx.stockOperationItems.findFirst({
            where: {
              variantId: { in: removedVariantIds },
              operation: {
                status: {
                  in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"]
                }
              }
            },
            select: { id: true }
          });
          if (activeOperation) {
            throw new appError_default(
              httpStatus18.CONFLICT,
              "Variants referenced by active stock operations cannot be removed."
            );
          }
        }
        obsoletePublicIds.push(
          ...removedVariants.map((variant) => variant.imagePublicId)
        );
        if (removedVariants.length) {
          await tx.productVariants.updateMany({
            where: { id: { in: removedVariants.map((variant) => variant.id) } },
            data: { isDeleted: true }
          });
        }
        const currentVariantsById = new Map(
          currentProduct.variant.map((variant) => [variant.id, variant])
        );
        for (let index = 0; index < variants.length; index += 1) {
          const variant = variants[index];
          if (!variant) continue;
          const uploadedImage = uploadedVariantImages[index];
          if (variant.id) {
            const existing = currentVariantsById.get(variant.id);
            if (!existing) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "A variant does not belong to this product."
              );
            }
            const nextVariantPrice = variant.price ?? Number(existing.price);
            const nextVariantSalePrice = variant.salePrice === void 0 ? existing.salePrice === null ? null : Number(existing.salePrice) : variant.salePrice;
            const nextVariantStock = variant.stock ?? existing.stock;
            const nextVariantReserved = variant.reservedStock ?? existing.reservedStock;
            if (nextVariantSalePrice !== null && nextVariantSalePrice >= nextVariantPrice) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "Variant sale price must be lower than its regular price."
              );
            }
            if (nextVariantReserved > nextVariantStock) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "Reserved stock cannot exceed total stock."
              );
            }
            const data = {
              ...variant.sku !== void 0 && { sku: variant.sku },
              ...variant.barcode !== void 0 && {
                barcode: variant.barcode
              },
              ...variant.color !== void 0 && { color: variant.color },
              ...variant.colorCode !== void 0 && {
                colorCode: variant.colorCode
              },
              ...variant.size !== void 0 && { size: variant.size },
              ...variant.price !== void 0 && { price: variant.price },
              ...variant.salePrice !== void 0 && {
                salePrice: variant.salePrice
              },
              ...variant.status !== void 0 && {
                status: variant.status
              },
              ...uploadedImage && {
                image: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id
              }
            };
            if (uploadedImage) {
              obsoletePublicIds.push(existing.imagePublicId);
            }
            if (Object.keys(data).length) {
              await tx.productVariants.update({
                where: { id: variant.id },
                data
              });
            }
            if (variant.stock !== void 0 || variant.reservedStock !== void 0 || variant.lowStockThreshold !== void 0) {
              await syncLegacyVariantInventory(tx, {
                variantId: variant.id,
                ...variant.stock !== void 0 && { stock: variant.stock },
                ...variant.reservedStock !== void 0 && {
                  reservedStock: variant.reservedStock
                },
                lowStockThreshold: variant.lowStockThreshold ?? existing.lowStockThreshold,
                performedById: managerId
              });
            }
          } else {
            if (!uploadedImage || variant.sku === void 0 || variant.price === void 0 || variant.stock === void 0) {
              throw new appError_default(
                httpStatus18.BAD_REQUEST,
                "New variants require an image, SKU, price, and stock."
              );
            }
            const salePrice = variant.salePrice;
            const createdVariant = await tx.productVariants.create({
              data: {
                productId,
                sku: variant.sku,
                price: variant.price,
                stock: variant.stock,
                reservedStock: variant.reservedStock ?? 0,
                lowStockThreshold: variant.lowStockThreshold ?? 10,
                status: variant.status ?? "ACTIVE",
                image: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
                ...salePrice !== void 0 && { salePrice },
                ...variant.barcode !== void 0 && {
                  barcode: variant.barcode
                },
                ...variant.color !== void 0 && { color: variant.color },
                ...variant.colorCode !== void 0 && {
                  colorCode: variant.colorCode
                },
                ...variant.size !== void 0 && { size: variant.size }
              },
              select: { id: true }
            });
            await syncLegacyVariantInventory(tx, {
              variantId: createdVariant.id,
              stock: variant.stock,
              reservedStock: variant.reservedStock ?? 0,
              lowStockThreshold: variant.lowStockThreshold ?? 10,
              performedById: managerId
            });
          }
        }
      }
      return selectedProduct;
    });
    if (obsoletePublicIds.length) {
      try {
        await deleteCloudinaryAssets(obsoletePublicIds);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up replaced product images:",
          cleanupError
        );
      }
    }
    return result;
  } catch (error) {
    if (uploadedPublicIds.length) {
      try {
        await deleteCloudinaryAssets(uploadedPublicIds);
      } catch (cleanupError) {
        console.error("Failed to clean up new product images:", cleanupError);
      }
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus18.CONFLICT,
        "A product with this slug already exists."
      );
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
    }
    throw error;
  }
};
var deleteProductFromDB = async (performerId, productId) => {
  await verifyProductManager(performerId);
  if (!isValidProductId(productId)) {
    throw new appError_default(httpStatus18.BAD_REQUEST, "Invalid product ID.");
  }
  return prisma.$transaction(async (tx) => {
    const productRows = await tx.$queryRaw`
      SELECT "id" FROM "Products"
      WHERE "id" = ${productId}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!productRows[0]) {
      const existingProduct = await tx.products.findUnique({
        where: { id: productId },
        select: { id: true }
      });
      if (!existingProduct) {
        throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
      }
      throw new appError_default(
        httpStatus18.CONFLICT,
        "Product has already been deleted."
      );
    }
    const variants = await tx.productVariants.findMany({
      where: { productId, isDeleted: false },
      select: { id: true },
      orderBy: { id: "asc" }
    });
    for (const variant of variants) {
      await tx.$queryRaw`
        SELECT "id" FROM "ProductVariants"
        WHERE "id" = ${variant.id}::uuid AND "isDeleted" = false
        FOR UPDATE
      `;
    }
    const inventory = await tx.inventories.aggregate({
      where: {
        variantId: { in: variants.map((variant) => variant.id) },
        isDeleted: false
      },
      _sum: { quantityOnHand: true, quantityReserved: true }
    });
    if ((inventory._sum.quantityOnHand ?? 0) > 0 || (inventory._sum.quantityReserved ?? 0) > 0) {
      throw new appError_default(
        httpStatus18.CONFLICT,
        "A product with physical or reserved stock cannot be deleted."
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        variantId: { in: variants.map((variant) => variant.id) },
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] }
        }
      },
      select: { id: true }
    });
    if (activeOperation) {
      throw new appError_default(
        httpStatus18.CONFLICT,
        "A product referenced by active stock operations cannot be deleted."
      );
    }
    return tx.products.update({
      where: { id: productId },
      data: { isDeleted: true },
      select: {
        id: true,
        name: true,
        slug: true,
        isDeleted: true
      }
    });
  });
};
var getALlProductsFromDB = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortableFields = [
    "name",
    "price",
    "salePrice",
    "status",
    "isFeatured",
    "isNewArrival",
    "isBestSeller",
    "publishedAt",
    "createdAt",
    "updatedAt"
  ];
  const sortBy = query.sortBy && sortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
  const orderBy = {
    [sortBy]: sortOrder
  };
  const conditions = [
    { isDeleted: false },
    { status: "ACTIVE" }
  ];
  if (query.status) conditions.push({ status: query.status });
  if (query.isFeatured !== void 0) {
    conditions.push({ isFeatured: query.isFeatured });
  }
  if (query.isNewArrival !== void 0) {
    conditions.push({ isNewArrival: query.isNewArrival });
  }
  if (query.isBestSeller !== void 0) {
    conditions.push({ isBestSeller: query.isBestSeller });
  }
  if (query.brandId) conditions.push({ brandId: query.brandId });
  if (query.sizeChartId) conditions.push({ sizeChartId: query.sizeChartId });
  if (query.categoryId) {
    conditions.push({
      categoryProducts: {
        some: {
          categoryId: query.categoryId,
          category: { isDeleted: false, status: "ACTIVE" }
        }
      }
    });
  }
  if (query.priceFrom !== void 0 || query.priceTo !== void 0) {
    conditions.push({
      price: {
        ...query.priceFrom !== void 0 && { gte: query.priceFrom },
        ...query.priceTo !== void 0 && { lte: query.priceTo }
      }
    });
  }
  if (query.publishedAtFrom || query.publishedAtTo) {
    conditions.push({
      publishedAt: {
        ...query.publishedAtFrom && { gte: query.publishedAtFrom },
        ...query.publishedAtTo && { lte: query.publishedAtTo }
      }
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    conditions.push({
      createdAt: {
        ...query.createdAtFrom && { gte: query.createdAtFrom },
        ...query.createdAtTo && { lte: query.createdAtTo }
      }
    });
  }
  if (query.searchTerm) {
    const searchTerm = query.searchTerm.trim();
    conditions.push({
      OR: [
        { name: { contains: searchTerm, mode: "insensitive" } },
        {
          shortDescription: {
            contains: searchTerm,
            mode: "insensitive"
          }
        }
      ]
    });
  }
  const where = { AND: conditions };
  const [result, total] = await Promise.all([
    prisma.products.findMany({
      where,
      select: {
        id: true,
        name: true,
        slug: true,
        shortDescription: true,
        price: true,
        salePrice: true,
        image: true,
        status: true,
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: true,
        publishedAt: true,
        createdAt: true,
        brand: {
          select: {
            id: true,
            name: true,
            slug: true,
            logo: true
          }
        },
        categoryProducts: {
          where: {
            category: { isDeleted: false, status: "ACTIVE" }
          },
          select: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true
              }
            }
          }
        }
      },
      orderBy,
      skip,
      take: limit
    }),
    prisma.products.count({ where })
  ]);
  return {
    result,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};
var isValidProductId = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
  id
);
var getSpecificProductFromDB = async (productId) => {
  if (!isValidProductId(productId)) {
    throw new appError_default(httpStatus18.BAD_REQUEST, "Invalid product ID.");
  }
  const product = await prisma.products.findFirst({
    where: {
      id: productId,
      isDeleted: false,
      status: "ACTIVE"
    },
    select: {
      id: true,
      name: true,
      slug: true,
      shortDescription: true,
      description: true,
      price: true,
      salePrice: true,
      image: true,
      status: true,
      isFeatured: true,
      isNewArrival: true,
      isBestSeller: true,
      metaTitle: true,
      metaDescription: true,
      publishedAt: true,
      createdAt: true,
      updatedAt: true,
      brand: {
        select: {
          id: true,
          name: true,
          slug: true,
          logo: true
        }
      },
      sizeChart: {
        select: {
          id: true,
          name: true,
          unit: true,
          measurements: {
            where: { isActive: true },
            select: {
              id: true,
              size: true,
              measurements: true,
              sortOrder: true
            },
            orderBy: { sortOrder: "asc" }
          }
        }
      },
      categoryProducts: {
        where: {
          category: { isDeleted: false, status: "ACTIVE" }
        },
        select: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              image: true
            }
          }
        }
      },
      variant: {
        where: { isDeleted: false, status: "ACTIVE" },
        select: {
          id: true,
          sku: true,
          barcode: true,
          color: true,
          colorCode: true,
          size: true,
          price: true,
          salePrice: true,
          stock: true,
          image: true,
          status: true
        }
      },
      gallery: {
        where: { isDeleted: false },
        select: {
          id: true,
          url: true,
          alt: true,
          logo: true,
          isPrimary: true,
          sortOrder: true
        },
        orderBy: { sortOrder: "asc" }
      }
    }
  });
  if (!product) {
    throw new appError_default(httpStatus18.NOT_FOUND, "Product not found.");
  }
  return product;
};
var ProductServices = {
  createProductOnDB,
  getALlProductsFromDB,
  getSpecificProductFromDB,
  updateProductOnDB,
  deleteProductFromDB
};

// src/modules/product/product.controller.ts
var getProductId = (req) => {
  const productId = req.params.id;
  if (typeof productId !== "string") {
    throw new appError_default(httpStatus19.BAD_REQUEST, "Invalid product ID.");
  }
  return productId;
};
var createProduct = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const image = req.files;
    const result = await ProductServices.createProductOnDB(
      performerId,
      payload,
      image
    );
    sendResponse(res, {
      success: true,
      message: "Product created successfully!",
      statusCode: httpStatus19.CREATED,
      data: result
    });
  }
);
var getAllProducts = catchAsync_default(
  async (req, res, next) => {
    const query = req.query;
    const result = await ProductServices.getALlProductsFromDB(query);
    sendResponse(res, {
      success: true,
      message: "Products retrieve successfully!",
      statusCode: httpStatus19.OK,
      data: result
    });
  }
);
var getSpecificProduct = catchAsync_default(
  async (req, res) => {
    const result = await ProductServices.getSpecificProductFromDB(
      getProductId(req)
    );
    sendResponse(res, {
      success: true,
      message: "Product retrieved successfully.",
      statusCode: httpStatus19.OK,
      data: result
    });
  }
);
var updateProduct = catchAsync_default(
  async (req, res) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const images = req.files;
    const result = await ProductServices.updateProductOnDB(
      performerId,
      getProductId(req),
      payload,
      images
    );
    sendResponse(res, {
      success: true,
      message: "Product updated successfully.",
      statusCode: httpStatus19.OK,
      data: result
    });
  }
);
var deleteProduct = catchAsync_default(
  async (req, res) => {
    const result = await ProductServices.deleteProductFromDB(
      req.user?.id,
      getProductId(req)
    );
    sendResponse(res, {
      success: true,
      message: "Product soft-deleted successfully.",
      statusCode: httpStatus19.OK,
      data: result
    });
  }
);
var ProductControllers = {
  createProduct,
  getAllProducts,
  getSpecificProduct,
  updateProduct,
  deleteProduct
};

// src/modules/product/product.validations.ts
import { z as z11 } from "zod";
var productValidationSchema = z11.object({
  brandId: z11.string().uuid("Invalid brand ID.").optional(),
  sizeChartId: z11.string().uuid("Invalid size chart ID.").optional(),
  name: z11.string().trim().min(2, "Product name must be at least 2 characters.").max(100, "Product name cannot exceed 100 characters."),
  slug: z11.string().trim().max(120).optional(),
  shortDescription: z11.string().trim().min(10, "Short Description must be at least 10 characters.").max(200, "Short Description cannot exceed 255 characters."),
  description: z11.string().trim().min(10, "Description must be at least 10 characters.").max(255, "Description cannot exceed 255 characters."),
  price: z11.coerce.number().positive(),
  salePrice: z11.coerce.number().positive().optional(),
  status: z11.enum(ProductStatus).optional(),
  isFeatured: z11.coerce.boolean().optional(),
  isNewArrival: z11.coerce.boolean().optional(),
  isBestSeller: z11.coerce.boolean().optional(),
  metaTittle: z11.string().max(150).optional(),
  metaDescription: z11.string().max(255).optional(),
  publishedAt: z11.coerce.date().optional()
}).superRefine((data, ctx) => {
  if (data.salePrice !== void 0 && data.price !== void 0) {
    if (data.salePrice >= data.price) {
      ctx.addIssue({
        code: "custom",
        path: ["salePrice"],
        message: "Sale price must be less than regular price."
      });
    }
  }
});
var productGalleryValidationSchema = z11.object({
  alt: z11.string().trim().max(150).optional(),
  logo: z11.string().optional(),
  isPrimary: z11.coerce.boolean().optional(),
  sortOrder: z11.coerce.number().int().min(0, "Sort order cannot be negative.")
});
var productVariantValidationSchema = z11.object({
  sku: z11.string().trim().min(2).max(50),
  barcode: z11.string().trim().max(50).optional(),
  color: z11.string().trim().max(30).optional(),
  colorCode: z11.string().trim().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid HEX color code.").optional(),
  size: z11.string().trim().max(20).optional(),
  price: z11.coerce.number().positive(),
  salePrice: z11.coerce.number().positive().optional(),
  stock: z11.coerce.number().int().min(0),
  reservedStock: z11.coerce.number().int().min(0).default(0),
  lowStockThreshold: z11.coerce.number().int().min(0).default(10),
  status: z11.enum(ProductVariantStatus).default(ProductVariantStatus.ACTIVE),
  alt: z11.string().trim().max(150).optional()
}).superRefine((data, ctx) => {
  if (data.salePrice !== void 0 && data.salePrice >= data.price) {
    ctx.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be less than regular price."
    });
  }
  if (data.reservedStock > data.stock) {
    ctx.addIssue({
      code: "custom",
      path: ["reservedStock"],
      message: "Reserved stock cannot exceed total stock."
    });
  }
});
var createProductValidationSchema = jsonParser(
  z11.object({
    product: jsonParser(productValidationSchema),
    gallery: jsonParser(
      z11.array(productGalleryValidationSchema).max(5, "Maximum 5 gallery images are allowed.").optional()
    ),
    variants: jsonParser(
      z11.array(productVariantValidationSchema).max(5, "Maximum 5 variants are allowed.").optional()
    ),
    categories: jsonParser(
      z11.array(z11.string().uuid("Invalid category ID.")).optional()
    )
  })
);
var getAllProductQuerySchema = z11.object({
  searchTerm: z11.string().trim().max(100).optional(),
  page: z11.coerce.number().int().min(1).max(1e6).optional().default(1),
  limit: z11.coerce.number().int().positive().max(100).optional().default(10),
  sortBy: z11.enum([
    "name",
    "price",
    "salePrice",
    "status",
    "isFeatured",
    "isNewArrival",
    "isBestSeller",
    "publishedAt",
    "createdAt",
    "updatedAt"
  ]).optional().default("createdAt"),
  sortOrder: z11.enum(["asc", "desc"]).optional().default("desc"),
  priceFrom: z11.coerce.number().nonnegative().optional(),
  priceTo: z11.coerce.number().nonnegative().optional(),
  status: z11.nativeEnum(ProductStatus).optional(),
  isFeatured: z11.enum(["true", "false"]).transform((value) => value === "true").optional(),
  isNewArrival: z11.enum(["true", "false"]).transform((value) => value === "true").optional(),
  isBestSeller: z11.enum(["true", "false"]).transform((value) => value === "true").optional(),
  brandId: z11.string().uuid().optional(),
  categoryId: z11.string().uuid().optional(),
  categorySlug: z11.string().optional(),
  sizeChartId: z11.string().uuid().optional(),
  publishedAtFrom: z11.coerce.date().optional(),
  publishedAtTo: z11.coerce.date().optional(),
  createdAtFrom: z11.coerce.date().optional(),
  createdAtTo: z11.coerce.date().optional()
}).refine(
  (data) => data.priceFrom === void 0 || data.priceTo === void 0 || data.priceFrom <= data.priceTo,
  {
    message: "priceFrom cannot be greater than priceTo",
    path: ["priceTo"]
  }
).refine(
  (data) => !data.publishedAtFrom || !data.publishedAtTo || data.publishedAtFrom <= data.publishedAtTo,
  {
    message: "publishedAtFrom cannot be greater than publishedAtTo",
    path: ["publishedAtTo"]
  }
).refine(
  (data) => !data.createdAtFrom || !data.createdAtTo || data.createdAtFrom <= data.createdAtTo,
  {
    message: "createdAtFrom cannot be greater than createdAtTo",
    path: ["createdAtTo"]
  }
);
var updateProductFieldsValidationSchema = z11.object({
  brandId: z11.string().uuid().nullable().optional(),
  sizeChartId: z11.string().uuid().nullable().optional(),
  name: z11.string().trim().min(2).max(50).optional(),
  slug: z11.string().trim().min(1).max(60).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  shortDescription: z11.string().trim().min(1).max(100).optional(),
  description: z11.string().trim().min(1).optional(),
  price: z11.number().positive().optional(),
  salePrice: z11.number().positive().nullable().optional(),
  status: z11.enum(ProductStatus).optional(),
  isFeatured: z11.boolean().optional(),
  isNewArrival: z11.boolean().optional(),
  isBestSeller: z11.boolean().optional(),
  metaTitle: z11.string().nullable().optional(),
  metaDescription: z11.string().nullable().optional(),
  publishedAt: z11.coerce.date().nullable().optional()
}).strict().superRefine((data, ctx) => {
  if (typeof data.price === "number" && typeof data.salePrice === "number" && data.salePrice >= data.price) {
    ctx.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be less than or equal to the regular price."
    });
  }
});
var updateGalleryItemValidationSchema = z11.object({
  id: z11.string().uuid().optional(),
  alt: z11.string().trim().max(150).nullable().optional(),
  logo: z11.string().nullable().optional(),
  isPrimary: z11.boolean().optional(),
  sortOrder: z11.number().int().min(0).max(32767).optional()
}).strict().superRefine((item, ctx) => {
  if (!item.id && item.sortOrder === void 0) {
    ctx.addIssue({
      code: "custom",
      path: ["sortOrder"],
      message: "Sort order is required for new gallery images."
    });
  }
});
var updateVariantItemValidationSchema = z11.object({
  id: z11.string().uuid().optional(),
  sku: z11.string().trim().min(2).max(20).optional(),
  barcode: z11.string().nullable().optional(),
  color: z11.string().trim().max(15).nullable().optional(),
  colorCode: z11.string().trim().max(10).regex(/^#[0-9A-Fa-f]{6}$/).nullable().optional(),
  size: z11.string().trim().max(5).nullable().optional(),
  price: z11.number().positive().optional(),
  salePrice: z11.number().positive().nullable().optional(),
  stock: z11.number().int().min(0).optional(),
  reservedStock: z11.number().int().min(0).optional(),
  lowStockThreshold: z11.number().int().min(0).optional(),
  status: z11.enum(ProductVariantStatus).optional()
}).strict().superRefine((variant, ctx) => {
  if (!variant.id) {
    for (const field of ["sku", "price", "stock"]) {
      if (variant[field] === void 0) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${field} is required for a new variant.`
        });
      }
    }
  }
  if (typeof variant.price === "number" && typeof variant.salePrice === "number" && variant.salePrice >= variant.price) {
    ctx.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be less than or equal to the variant price."
    });
  }
  if (typeof variant.stock === "number" && typeof variant.reservedStock === "number" && variant.reservedStock > variant.stock) {
    ctx.addIssue({
      code: "custom",
      path: ["reservedStock"],
      message: "Reserved stock cannot exceed total stock."
    });
  }
});
var updateProductValidationSchema = z11.object({
  product: jsonParser(updateProductFieldsValidationSchema).optional(),
  categories: jsonParser(z11.array(z11.string().uuid()).optional()).optional(),
  gallery: jsonParser(
    z11.array(updateGalleryItemValidationSchema).max(5).optional()
  ).optional(),
  variants: jsonParser(
    z11.array(updateVariantItemValidationSchema).max(5).optional()
  ).optional()
}).strict();
var productIdValidationSchema = z11.object({
  id: z11.string().uuid("Invalid product ID.")
}).strict();

// src/modules/product/product.routes.ts
var router8 = Router8();
router8.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleFields([
    { name: "image", maxCount: 1 },
    { name: "variant", maxCount: 5 },
    { name: "gallery", maxCount: 5 }
  ]),
  validateSchema(createProductValidationSchema),
  ProductControllers.createProduct
);
router8.get(
  "/",
  validateRequest_default({
    query: getAllProductQuerySchema
  }),
  ProductControllers.getAllProducts
);
router8.get(
  "/:id",
  validateRequest_default({
    params: productIdValidationSchema
  }),
  ProductControllers.getSpecificProduct
);
router8.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleFields([
    { name: "image", maxCount: 1 },
    { name: "variant", maxCount: 5 },
    { name: "gallery", maxCount: 5 }
  ]),
  validateRequest_default({
    params: productIdValidationSchema,
    body: updateProductValidationSchema
  }),
  ProductControllers.updateProduct
);
router8.delete(
  "/:id/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest_default({
    params: productIdValidationSchema
  }),
  ProductControllers.deleteProduct
);
var productRoutes = router8;

// src/modules/productImage/productImage.routes.ts
import { Router as Router9 } from "express";

// src/modules/productImage/productImage.controller.ts
import httpStatus21 from "http-status";

// src/modules/productImage/productImage.service.ts
import httpStatus20 from "http-status";
var publicProductImageSelect = {
  id: true,
  productId: true,
  url: true,
  alt: true,
  logo: true,
  isPrimary: true,
  sortOrder: true,
  createdAt: true,
  updatedAt: true
};
var isValidUuid = (id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
  id
);
var assertUuid = (id, label) => {
  if (!isValidUuid(id)) {
    throw new appError_default(httpStatus20.BAD_REQUEST, `Invalid ${label}.`);
  }
};
var verifyProductImageManager = async (performerId) => {
  if (!performerId) {
    throw new appError_default(httpStatus20.UNAUTHORIZED, "Authentication is required.");
  }
  const performer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      isDeleted: true,
      role: true,
      status: true
    }
  });
  if (!performer || performer.isDeleted) {
    throw new appError_default(httpStatus20.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus20.FORBIDDEN,
      "You do not have permission to manage product images."
    );
  }
};
var verifyProductExists = async (productId) => {
  const product = await prisma.products.findFirst({
    where: { id: productId, isDeleted: false },
    select: { id: true }
  });
  if (!product) {
    throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
  }
};
var isValidImageFile = (file) => {
  const buffer = file.buffer;
  if (!buffer.length) return false;
  switch (file.mimetype) {
    case "image/jpeg":
      return buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
    case "image/png":
      return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case "image/gif":
      return ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6));
    case "image/webp":
      return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
    default:
      return false;
  }
};
var validateImageFile = (file) => {
  if (!file || !isValidImageFile(file)) {
    throw new appError_default(
      httpStatus20.BAD_REQUEST,
      "A valid JPEG, PNG, GIF, or WEBP image is required."
    );
  }
  return file;
};
var createProductImageOnDB = async (performerId, productId, metadata, file) => {
  const uploadedPublicIds = [];
  try {
    await verifyProductImageManager(performerId);
    assertUuid(productId, "product ID");
    const validFile = validateImageFile(file);
    await verifyProductExists(productId);
    const uploadedImage = await uploadCloudinary_default(
      validFile,
      "product-gallery"
    );
    if (uploadedImage.public_id) {
      uploadedPublicIds.push(uploadedImage.public_id);
    }
    if (!uploadedImage.secure_url || !uploadedImage.public_id) {
      throw new appError_default(
        httpStatus20.INTERNAL_SERVER_ERROR,
        "Product image upload failed."
      );
    }
    return await prisma.$transaction(async (tx) => {
      const product = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true }
      });
      if (!product) {
        throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
      }
      return tx.productImages.create({
        data: {
          productId,
          url: uploadedImage.secure_url,
          imagePublicId: uploadedImage.public_id,
          sortOrder: metadata?.sortOrder ?? 0,
          ...metadata?.alt !== void 0 && { alt: metadata.alt },
          ...metadata?.logo !== void 0 && { logo: metadata.logo },
          ...metadata?.isPrimary !== void 0 && {
            isPrimary: metadata.isPrimary
          }
        },
        select: publicProductImageSelect
      });
    });
  } catch (error) {
    if (uploadedPublicIds.length) {
      try {
        await deleteCloudinaryAssets(uploadedPublicIds);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded product images:",
          cleanupError
        );
      }
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2003") {
      throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
    }
    throw error;
  }
};
var getAllProductImagesFromDB = async (productId, query) => {
  assertUuid(productId, "product ID");
  await verifyProductExists(productId);
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const sortBy = query.sortBy === "createdAt" || query.sortBy === "updatedAt" ? query.sortBy : "sortOrder";
  const sortOrder = query.sortOrder === "desc" ? "desc" : "asc";
  const where = {
    productId,
    isDeleted: false
  };
  const [result, total] = await Promise.all([
    prisma.productImages.findMany({
      where,
      select: publicProductImageSelect,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.productImages.count({ where })
  ]);
  return {
    result,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};
var getSpecificProductImageFromDB = async (productId, imageId) => {
  assertUuid(productId, "product ID");
  assertUuid(imageId, "product image ID");
  const [product, image] = await Promise.all([
    prisma.products.findFirst({
      where: { id: productId, isDeleted: false },
      select: { id: true }
    }),
    prisma.productImages.findFirst({
      where: {
        id: imageId,
        productId,
        isDeleted: false
      },
      select: publicProductImageSelect
    })
  ]);
  if (!product) {
    throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
  }
  if (!image) {
    throw new appError_default(httpStatus20.NOT_FOUND, "Product image not found.");
  }
  return image;
};
var updateProductImageOnDB = async (performerId, productId, imageId, payload, file) => {
  let uploadedPublicId;
  try {
    await verifyProductImageManager(performerId);
    assertUuid(productId, "product ID");
    assertUuid(imageId, "product image ID");
    if (!file && payload.alt === void 0 && payload.logo === void 0 && payload.isPrimary === void 0 && payload.sortOrder === void 0) {
      throw new appError_default(
        httpStatus20.BAD_REQUEST,
        "Provide image metadata or a replacement image."
      );
    }
    if (file && !isValidImageFile(file)) {
      throw new appError_default(
        httpStatus20.BAD_REQUEST,
        "The replacement must be a valid JPEG, PNG, GIF, or WEBP image."
      );
    }
    const [product, currentImage] = await Promise.all([
      prisma.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true }
      }),
      prisma.productImages.findFirst({
        where: {
          id: imageId,
          productId,
          isDeleted: false
        },
        select: {
          id: true,
          imagePublicId: true
        }
      })
    ]);
    if (!product) {
      throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
    }
    if (!currentImage) {
      throw new appError_default(httpStatus20.NOT_FOUND, "Product image not found.");
    }
    const data = {
      ...payload.alt !== void 0 && { alt: payload.alt },
      ...payload.logo !== void 0 && { logo: payload.logo },
      ...payload.isPrimary !== void 0 && {
        isPrimary: payload.isPrimary
      },
      ...payload.sortOrder !== void 0 && {
        sortOrder: payload.sortOrder
      }
    };
    let uploadedImage;
    if (file) {
      uploadedImage = await uploadCloudinary_default(file, "product-gallery");
      uploadedPublicId = uploadedImage.public_id;
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new appError_default(
          httpStatus20.INTERNAL_SERVER_ERROR,
          "Product image upload failed."
        );
      }
      data.url = uploadedImage.secure_url;
      data.imagePublicId = uploadedImage.public_id;
    }
    const updatedImage = await prisma.$transaction(async (tx) => {
      const currentProduct = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true }
      });
      if (!currentProduct) {
        throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
      }
      const updateResult = await tx.productImages.updateMany({
        where: {
          id: imageId,
          productId,
          isDeleted: false,
          imagePublicId: currentImage.imagePublicId
        },
        data
      });
      if (!updateResult.count) {
        const latestImage = await tx.productImages.findFirst({
          where: { id: imageId, productId, isDeleted: false },
          select: { id: true }
        });
        if (!latestImage) {
          throw new appError_default(
            httpStatus20.NOT_FOUND,
            "Product image not found."
          );
        }
        throw new appError_default(
          httpStatus20.CONFLICT,
          "Product image changed during the update. Please retry."
        );
      }
      const updated = await tx.productImages.findFirst({
        where: { id: imageId, productId, isDeleted: false },
        select: publicProductImageSelect
      });
      if (!updated) {
        throw new appError_default(httpStatus20.NOT_FOUND, "Product image not found.");
      }
      return updated;
    });
    if (uploadedImage) {
      try {
        await deleteCloudinaryAssets([currentImage.imagePublicId]);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up replaced product image:",
          cleanupError
        );
      }
    }
    return updatedImage;
  } catch (error) {
    if (uploadedPublicId) {
      try {
        await deleteCloudinaryAssets([uploadedPublicId]);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded product image:",
          cleanupError
        );
      }
    }
    throw error;
  }
};
var deleteProductImageFromDB = async (performerId, productId, imageId) => {
  await verifyProductImageManager(performerId);
  assertUuid(productId, "product ID");
  assertUuid(imageId, "product image ID");
  return prisma.$transaction(async (tx) => {
    const product = await tx.products.findFirst({
      where: { id: productId, isDeleted: false },
      select: { id: true }
    });
    if (!product) {
      throw new appError_default(httpStatus20.NOT_FOUND, "Product not found.");
    }
    const image = await tx.productImages.findFirst({
      where: { id: imageId, productId },
      select: { id: true, isDeleted: true }
    });
    if (!image) {
      throw new appError_default(httpStatus20.NOT_FOUND, "Product image not found.");
    }
    if (image.isDeleted) {
      throw new appError_default(
        httpStatus20.CONFLICT,
        "Product image has already been deleted."
      );
    }
    const updateResult = await tx.productImages.updateMany({
      where: {
        id: imageId,
        productId,
        isDeleted: false
      },
      data: { isDeleted: true }
    });
    if (!updateResult.count) {
      throw new appError_default(
        httpStatus20.CONFLICT,
        "Product image has already been deleted."
      );
    }
    return tx.productImages.findFirst({
      where: { id: imageId, productId },
      select: {
        id: true,
        productId: true,
        isDeleted: true
      }
    });
  });
};
var ProductImageServices = {
  createProductImageOnDB,
  getAllProductImagesFromDB,
  getSpecificProductImageFromDB,
  updateProductImageOnDB,
  deleteProductImageFromDB
};

// src/modules/productImage/productImage.controller.ts
var getRouteParam = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus21.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createProductImage = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const routeProductId = req.params.productId;
    const productId = typeof routeProductId === "string" ? routeProductId : payload.productId;
    if (!productId || typeof routeProductId === "string" && payload.productId !== void 0 && payload.productId !== routeProductId) {
      throw new appError_default(httpStatus21.BAD_REQUEST, "Invalid product ID.");
    }
    const result = await ProductImageServices.createProductImageOnDB(
      performerId,
      productId,
      payload.metadata,
      req.file
    );
    sendResponse(res, {
      success: true,
      message: "Product image created successfully!",
      statusCode: httpStatus21.CREATED,
      data: result
    });
  }
);
var getAllProductImages = catchAsync_default(async (req, res) => {
  const result = await ProductImageServices.getAllProductImagesFromDB(
    getRouteParam(req, "productId"),
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Product images retrieved successfully.",
    statusCode: httpStatus21.OK,
    data: result
  });
});
var getSpecificProductImage = catchAsync_default(
  async (req, res) => {
    const result = await ProductImageServices.getSpecificProductImageFromDB(
      getRouteParam(req, "productId"),
      getRouteParam(req, "imageId")
    );
    sendResponse(res, {
      success: true,
      message: "Product image retrieved successfully.",
      statusCode: httpStatus21.OK,
      data: result
    });
  }
);
var updateProductImage = catchAsync_default(async (req, res) => {
  const result = await ProductImageServices.updateProductImageOnDB(
    req.user?.id,
    getRouteParam(req, "productId"),
    getRouteParam(req, "imageId"),
    req.body,
    req.file
  );
  sendResponse(res, {
    success: true,
    message: "Product image updated successfully.",
    statusCode: httpStatus21.OK,
    data: result
  });
});
var deleteProductImage = catchAsync_default(async (req, res) => {
  const result = await ProductImageServices.deleteProductImageFromDB(
    req.user?.id,
    getRouteParam(req, "productId"),
    getRouteParam(req, "imageId")
  );
  sendResponse(res, {
    success: true,
    message: "Product image soft-deleted successfully.",
    statusCode: httpStatus21.OK,
    data: result
  });
});
var ProductImageController = {
  createProductImage,
  getAllProductImages,
  getSpecificProductImage,
  updateProductImage,
  deleteProductImage
};

// src/modules/productImage/productImage.validations.ts
import { z as z12 } from "zod";
var productIdParamsSchema = z12.object({
  productId: z12.string().uuid("Invalid product ID.")
}).strict();
var getProductImageParamsSchema = productIdParamsSchema.extend({
  imageId: z12.string().uuid("Invalid product image ID.")
});
var deleteProductImageParamsSchema = getProductImageParamsSchema;
var productImageMetadataSchema = z12.object({
  alt: z12.string().trim().max(150).nullable().optional(),
  logo: z12.string().nullable().optional(),
  isPrimary: z12.boolean().optional(),
  sortOrder: z12.number().int().min(0).max(32767).optional()
}).strict();
var createProductImageValidationSchema = z12.object({
  productId: z12.string().uuid("Invalid product ID.").optional(),
  metadata: jsonParser(productImageMetadataSchema.optional()).optional()
}).strict();
var getProductImagesQuerySchema = z12.object({
  page: z12.coerce.number().int().min(1).max(1e6).default(1),
  limit: z12.coerce.number().int().min(1).max(100).default(10),
  sortBy: z12.enum(["sortOrder", "createdAt", "updatedAt"]).default("sortOrder"),
  sortOrder: z12.enum(["asc", "desc"]).default("asc")
}).strict();
var updateProductImageValidationSchema = z12.object({
  alt: z12.string().trim().max(150).nullable().optional(),
  logo: z12.string().nullable().optional(),
  isPrimary: z12.union([z12.boolean(), z12.enum(["true", "false"])]).transform((value) => value === true || value === "true").optional(),
  sortOrder: z12.coerce.number().int().min(0).max(32767).optional()
}).strict();

// src/modules/productImage/productImage.routes.ts
var router9 = Router9();
router9.post(
  "/:productId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest_default({
    params: productIdParamsSchema.partial(),
    body: createProductImageValidationSchema
  }),
  ProductImageController.createProductImage
);
router9.get(
  "/:productId",
  validateRequest_default({
    params: productIdParamsSchema,
    query: getProductImagesQuerySchema
  }),
  ProductImageController.getAllProductImages
);
router9.get(
  "/:productId/:imageId",
  validateRequest_default({
    params: getProductImageParamsSchema
  }),
  ProductImageController.getSpecificProductImage
);
router9.patch(
  "/:productId/:imageId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest_default({
    params: getProductImageParamsSchema,
    body: updateProductImageValidationSchema
  }),
  ProductImageController.updateProductImage
);
router9.delete(
  "/:productId/:imageId",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest_default({
    params: deleteProductImageParamsSchema
  }),
  ProductImageController.deleteProductImage
);
var productImageRoutes = router9;

// src/modules/productVariant/productVariant.routes.ts
import { Router as Router10 } from "express";

// src/modules/productVariant/productVariant.controller.ts
import httpStatus23 from "http-status";

// src/modules/productVariant/productVariant.service.ts
import httpStatus22 from "http-status";

// src/modules/productVariant/productVariant.consts.ts
var MAX_PRODUCT_VARIANT_IMAGE_COUNT = 5;
var PRODUCT_VARIANT_UPLOAD_BATCH_SIZE = 3;
var MAX_PRODUCT_VARIANT_PRICE = 9999999999e-2;
var allowedProductVariantSortableFields = [
  "sku",
  "price",
  "stock",
  "status",
  "createdAt",
  "updatedAt"
];
var productVariantUuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var publicProductVariantSelect = {
  id: true,
  productId: true,
  sku: true,
  barcode: true,
  color: true,
  colorCode: true,
  size: true,
  price: true,
  salePrice: true,
  stock: true,
  reservedStock: true,
  lowStockThreshold: true,
  image: true,
  status: true,
  createdAt: true,
  updatedAt: true,
  product: {
    select: {
      id: true,
      name: true,
      slug: true,
      image: true
    }
  }
};

// src/modules/productVariant/productVariant.service.ts
var isValidUuid2 = (id) => productVariantUuidPattern.test(id);
var assertUuid2 = (id, label) => {
  if (!isValidUuid2(id)) {
    throw new appError_default(httpStatus22.BAD_REQUEST, `Invalid ${label}.`);
  }
};
var verifyVariantManager = async (performerId) => {
  if (!performerId) {
    throw new appError_default(httpStatus22.UNAUTHORIZED, "Authentication is required.");
  }
  const performer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      id: true,
      isDeleted: true,
      role: true,
      status: true
    }
  });
  if (!performer || performer.isDeleted) {
    throw new appError_default(httpStatus22.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus22.FORBIDDEN,
      "You do not have permission to manage product variants."
    );
  }
  return performer.id;
};
var isValidImageFile2 = (file) => {
  const buffer = file.buffer;
  if (!buffer.length) return false;
  switch (file.mimetype) {
    case "image/jpeg":
      return buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
    case "image/png":
      return buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    case "image/gif":
      return ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6));
    case "image/webp":
      return buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
    default:
      return false;
  }
};
var uploadImagesInBatches2 = async (tasks) => {
  const uploadedImages = [];
  for (let offset = 0; offset < tasks.length; offset += PRODUCT_VARIANT_UPLOAD_BATCH_SIZE) {
    uploadedImages.push(
      ...await uploadImagesSafely(
        tasks.slice(offset, offset + PRODUCT_VARIANT_UPLOAD_BATCH_SIZE)
      )
    );
  }
  return uploadedImages;
};
var createProductVariantOnDB = async (performerId, payload, files) => {
  const uploadedPublicIds = [];
  try {
    const managerId = await verifyVariantManager(performerId);
    assertUuid2(payload.productId, "product ID");
    if (files.length !== payload.variants.length) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "Upload exactly one image for each variant."
      );
    }
    if (files.some((file) => !isValidImageFile2(file))) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "Only valid JPEG, PNG, GIF, or WEBP variant images are allowed."
      );
    }
    const product = await prisma.products.findFirst({
      where: {
        id: payload.productId,
        status: "ACTIVE",
        isDeleted: false
      },
      select: { id: true }
    });
    if (!product) {
      throw new appError_default(
        httpStatus22.NOT_FOUND,
        "An active product with this ID was not found."
      );
    }
    const skus = payload.variants.map((variant) => variant.sku);
    if (new Set(skus).size !== skus.length) {
      throw new appError_default(
        httpStatus22.CONFLICT,
        "Variant SKUs must be unique within the request."
      );
    }
    const existingSku = await prisma.productVariants.findFirst({
      where: {
        sku: { in: skus },
        isDeleted: false
      },
      select: { sku: true }
    });
    if (existingSku) {
      throw new appError_default(
        httpStatus22.CONFLICT,
        `A variant with SKU "${existingSku.sku}" already exists.`
      );
    }
    const uploadedImages = await uploadImagesInBatches2(
      files.map((file) => async () => {
        const uploadedImage = await uploadCloudinary_default(file, "variant-img");
        if (uploadedImage.public_id) {
          uploadedPublicIds.push(uploadedImage.public_id);
        }
        if (!uploadedImage.secure_url || !uploadedImage.public_id) {
          throw new appError_default(
            httpStatus22.INTERNAL_SERVER_ERROR,
            "Variant image upload failed."
          );
        }
        return uploadedImage;
      })
    );
    const result = await prisma.$transaction(async (tx) => {
      const currentProduct = await tx.products.findFirst({
        where: {
          id: payload.productId,
          status: "ACTIVE",
          isDeleted: false
        },
        select: { id: true }
      });
      if (!currentProduct) {
        throw new appError_default(
          httpStatus22.NOT_FOUND,
          "An active product with this ID was not found."
        );
      }
      await lockDefaultWarehouse(tx);
      await tx.productVariants.createMany({
        data: payload.variants.map((variant, index) => {
          const uploadedImage = uploadedImages[index];
          if (!uploadedImage) {
            throw new appError_default(
              httpStatus22.INTERNAL_SERVER_ERROR,
              "Variant image upload failed."
            );
          }
          return {
            productId: payload.productId,
            sku: variant.sku,
            price: variant.price,
            stock: variant.stock,
            reservedStock: variant.reservedStock,
            lowStockThreshold: variant.lowStockThreshold,
            status: variant.status,
            image: uploadedImage.secure_url,
            imagePublicId: uploadedImage.public_id,
            ...variant.barcode !== void 0 && {
              barcode: variant.barcode
            },
            ...variant.color !== void 0 && { color: variant.color },
            ...variant.colorCode !== void 0 && {
              colorCode: variant.colorCode
            },
            ...variant.size !== void 0 && { size: variant.size },
            ...variant.unit_cost !== void 0 && {
              unit_cost: variant.unit_cost
            }
          };
        })
      });
      const createdVariants = await tx.productVariants.findMany({
        where: {
          productId: payload.productId,
          sku: { in: skus },
          isDeleted: false
        },
        select: publicProductVariantSelect,
        orderBy: { createdAt: "asc" }
      });
      for (const variant of createdVariants) {
        await syncLegacyVariantInventory(tx, {
          variantId: variant.id,
          stock: variant.stock,
          reservedStock: variant.reservedStock,
          lowStockThreshold: variant.lowStockThreshold,
          performedById: managerId
        });
      }
      return createdVariants;
    });
    return result;
  } catch (error) {
    if (uploadedPublicIds.length) {
      try {
        await deleteCloudinaryAssets(uploadedPublicIds);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded variant images:",
          cleanupError
        );
      }
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus22.CONFLICT,
        "A variant with one of these SKUs already exists."
      );
    }
    throw error;
  }
};
var getAllProductVariantsFromDB = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const sortBy = query.sortBy && allowedProductVariantSortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
  const conditions = [
    { isDeleted: false },
    { status: { not: "INACTIVE" } },
    { product: { isDeleted: false, status: "ACTIVE" } }
  ];
  if (query.productId) conditions.push({ productId: query.productId });
  if (query.sku) {
    conditions.push({
      sku: { contains: query.sku, mode: "insensitive" }
    });
  }
  if (query.size) {
    conditions.push({
      size: { contains: query.size, mode: "insensitive" }
    });
  }
  if (query.color) {
    conditions.push({
      color: { contains: query.color, mode: "insensitive" }
    });
  }
  if (query.priceFrom !== void 0 || query.priceTo !== void 0) {
    conditions.push({
      price: {
        ...query.priceFrom !== void 0 && { gte: query.priceFrom },
        ...query.priceTo !== void 0 && { lte: query.priceTo }
      }
    });
  }
  if (query.status && query.status !== "INACTIVE") {
    conditions.push({ status: query.status });
  }
  if (query.availability === "IN_STOCK") {
    conditions.push({
      status: { not: "OUT_OF_STOCK" },
      stock: { gt: 0 }
    });
  } else if (query.availability === "OUT_OF_STOCK") {
    conditions.push({
      OR: [{ status: "OUT_OF_STOCK" }, { stock: 0 }]
    });
  }
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { sku: { contains: query.searchTerm, mode: "insensitive" } },
        { color: { contains: query.searchTerm, mode: "insensitive" } },
        { size: { contains: query.searchTerm, mode: "insensitive" } },
        {
          product: {
            name: { contains: query.searchTerm, mode: "insensitive" }
          }
        }
      ]
    });
  }
  const where = { AND: conditions };
  const [result, total] = await Promise.all([
    prisma.productVariants.findMany({
      where,
      select: publicProductVariantSelect,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.productVariants.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};
var getSpecificProductVariantFromDB = async (variantId) => {
  assertUuid2(variantId, "product variant ID");
  const variant = await prisma.productVariants.findFirst({
    where: {
      id: variantId,
      isDeleted: false,
      status: { not: "INACTIVE" },
      product: { isDeleted: false, status: "ACTIVE" }
    },
    select: publicProductVariantSelect
  });
  if (!variant) {
    throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
  }
  return variant;
};
var updateProductVariantOnDB = async (performerId, variantId, payload, file) => {
  let uploadedPublicId;
  try {
    const managerId = await verifyVariantManager(performerId);
    assertUuid2(variantId, "product variant ID");
    if (!Object.keys(payload).length && !file) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "Provide variant fields to update or a replacement image."
      );
    }
    if (file && !isValidImageFile2(file)) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "The replacement must be a valid JPEG, PNG, GIF, or WEBP image."
      );
    }
    const currentVariant = await prisma.productVariants.findFirst({
      where: { id: variantId, isDeleted: false },
      select: {
        id: true,
        sku: true,
        price: true,
        salePrice: true,
        stock: true,
        reservedStock: true,
        lowStockThreshold: true,
        imagePublicId: true,
        product: {
          select: { isDeleted: true }
        }
      }
    });
    if (!currentVariant || currentVariant.product.isDeleted) {
      throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
    }
    const nextPrice = payload.price ?? Number(currentVariant.price);
    const nextSalePrice = payload.salePrice === void 0 ? currentVariant.salePrice === null ? null : Number(currentVariant.salePrice) : payload.salePrice;
    const nextStock = payload.stock ?? currentVariant.stock;
    const nextReservedStock = payload.reservedStock ?? currentVariant.reservedStock;
    if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "Sale price must be lower than the regular price."
      );
    }
    if (nextReservedStock > nextStock) {
      throw new appError_default(
        httpStatus22.BAD_REQUEST,
        "Reserved stock cannot exceed total stock."
      );
    }
    if (payload.sku && payload.sku !== currentVariant.sku) {
      const duplicateSku = await prisma.productVariants.findFirst({
        where: {
          sku: payload.sku,
          isDeleted: false,
          id: { not: variantId }
        },
        select: { id: true }
      });
      if (duplicateSku) {
        throw new appError_default(
          httpStatus22.CONFLICT,
          "A variant with this SKU already exists."
        );
      }
    }
    const data = {
      ...payload.sku !== void 0 && { sku: payload.sku },
      ...payload.barcode !== void 0 && { barcode: payload.barcode },
      ...payload.color !== void 0 && { color: payload.color },
      ...payload.colorCode !== void 0 && {
        colorCode: payload.colorCode
      },
      ...payload.size !== void 0 && { size: payload.size },
      ...payload.unit_cost !== void 0 && {
        unit_cost: payload.unit_cost
      },
      ...payload.price !== void 0 && { price: payload.price },
      ...payload.salePrice !== void 0 && {
        salePrice: payload.salePrice
      },
      ...payload.status !== void 0 && { status: payload.status }
    };
    let uploadedImage;
    if (file) {
      uploadedImage = await uploadCloudinary_default(file, "variant-img");
      uploadedPublicId = uploadedImage.public_id;
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new appError_default(
          httpStatus22.INTERNAL_SERVER_ERROR,
          "Variant image upload failed."
        );
      }
      data.image = uploadedImage.secure_url;
      data.imagePublicId = uploadedImage.public_id;
    }
    const updatedVariant = await prisma.$transaction(async (tx) => {
      if (payload.stock !== void 0 || payload.reservedStock !== void 0 || payload.lowStockThreshold !== void 0) {
        await syncLegacyVariantInventory(tx, {
          variantId,
          ...payload.stock !== void 0 && { stock: payload.stock },
          ...payload.reservedStock !== void 0 && {
            reservedStock: payload.reservedStock
          },
          ...payload.lowStockThreshold !== void 0 && {
            lowStockThreshold: payload.lowStockThreshold
          },
          performedById: managerId
        });
      }
      const updateResult = Object.keys(data).length ? await tx.productVariants.updateMany({
        where: {
          id: variantId,
          isDeleted: false,
          ...file && { imagePublicId: currentVariant.imagePublicId }
        },
        data
      }) : { count: 1 };
      if (!updateResult.count) {
        const stillExists = await tx.productVariants.findFirst({
          where: { id: variantId, isDeleted: false },
          select: { id: true }
        });
        if (stillExists) {
          throw new appError_default(
            httpStatus22.CONFLICT,
            "The variant changed during the update. Please retry."
          );
        }
        throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
      }
      return tx.productVariants.findFirst({
        where: { id: variantId, isDeleted: false },
        select: publicProductVariantSelect
      });
    });
    if (!updatedVariant) {
      throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
    }
    if (uploadedImage) {
      try {
        await deleteCloudinaryAssets([currentVariant.imagePublicId]);
      } catch (cleanupError) {
        console.error("Failed to delete replaced variant image:", cleanupError);
      }
    }
    return updatedVariant;
  } catch (error) {
    if (uploadedPublicId) {
      try {
        await deleteCloudinaryAssets([uploadedPublicId]);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded variant image:",
          cleanupError
        );
      }
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus22.CONFLICT,
        "A variant with this SKU already exists."
      );
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
    }
    throw error;
  }
};
var deleteProductVariantFromDB = async (performerId, variantId) => {
  await verifyVariantManager(performerId);
  assertUuid2(variantId, "product variant ID");
  const variant = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw`
      SELECT "id" FROM "ProductVariants"
      WHERE "id" = ${variantId}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) {
      throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
    }
    const currentVariant = await tx.productVariants.findUnique({
      where: { id: variantId },
      select: { id: true, sku: true }
    });
    if (!currentVariant) {
      throw new appError_default(httpStatus22.NOT_FOUND, "Product variant not found.");
    }
    const inventory = await tx.inventories.aggregate({
      where: { variantId, isDeleted: false },
      _sum: { quantityOnHand: true, quantityReserved: true }
    });
    if ((inventory._sum.quantityOnHand ?? 0) > 0 || (inventory._sum.quantityReserved ?? 0) > 0) {
      throw new appError_default(
        httpStatus22.CONFLICT,
        "A variant with physical or reserved stock cannot be deleted."
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        variantId,
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] }
        }
      },
      select: { id: true }
    });
    if (activeOperation) {
      throw new appError_default(
        httpStatus22.CONFLICT,
        "A variant referenced by an active stock operation cannot be deleted."
      );
    }
    await tx.productVariants.update({
      where: { id: variantId },
      data: { isDeleted: true }
    });
    return currentVariant;
  });
  return {
    id: variant.id,
    sku: variant.sku,
    isDeleted: true
  };
};
var ProductVariantServices = {
  createProductVariantOnDB,
  getAllProductVariantsFromDB,
  getSpecificProductVariantFromDB,
  updateProductVariantOnDB,
  deleteProductVariantFromDB
};

// src/modules/productVariant/productVariant.controller.ts
var getRouteParam2 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus23.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createProductVariant = catchAsync_default(async (req, res) => {
  const files = Array.isArray(req.files) ? req.files : [];
  const result = await ProductVariantServices.createProductVariantOnDB(
    req.user?.id,
    req.body,
    files
  );
  sendResponse(res, {
    success: true,
    message: "Product variant created successfully!",
    statusCode: httpStatus23.CREATED,
    data: result
  });
});
var getAllProductVariants = catchAsync_default(
  async (req, res) => {
    const result = await ProductVariantServices.getAllProductVariantsFromDB(
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "Product variants retrieved successfully.",
      statusCode: httpStatus23.OK,
      data: result
    });
  }
);
var getSpecificProductVariant = catchAsync_default(
  async (req, res) => {
    const result = await ProductVariantServices.getSpecificProductVariantFromDB(
      getRouteParam2(req, "id")
    );
    sendResponse(res, {
      success: true,
      message: "Product variant retrieved successfully.",
      statusCode: httpStatus23.OK,
      data: result
    });
  }
);
var updateProductVariant = catchAsync_default(async (req, res) => {
  const result = await ProductVariantServices.updateProductVariantOnDB(
    req.user?.id,
    getRouteParam2(req, "id"),
    req.body,
    req.file
  );
  sendResponse(res, {
    success: true,
    message: "Product variant updated successfully.",
    statusCode: httpStatus23.OK,
    data: result
  });
});
var deleteProductVariant = catchAsync_default(async (req, res) => {
  const result = await ProductVariantServices.deleteProductVariantFromDB(
    req.user?.id,
    getRouteParam2(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Product variant soft-deleted successfully.",
    statusCode: httpStatus23.OK,
    data: result
  });
});
var ProductVariantController = {
  createProductVariant,
  getAllProductVariants,
  getSpecificProductVariant,
  updateProductVariant,
  deleteProductVariant
};

// src/modules/productVariant/productVariant.validations.ts
import { z as z13 } from "zod";
var moneySchema = z13.preprocess(
  (value) => value === "" || value === null ? void 0 : value,
  z13.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE)
);
var nullableMoneySchema = z13.preprocess(
  (value) => value === "" ? void 0 : value,
  z13.union([
    z13.null(),
    z13.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE)
  ]).optional()
);
var requiredStockSchema = z13.preprocess(
  (value) => value === "" || value === null ? void 0 : value,
  z13.coerce.number().int().min(0)
);
var defaultStockSchema = (defaultValue) => z13.preprocess(
  (value) => value === "" || value === null ? void 0 : value,
  z13.coerce.number().int().min(0).default(defaultValue)
);
var optionalMoneyInput = z13.preprocess(
  (value) => value === "" ? void 0 : value,
  z13.union([
    z13.null(),
    z13.coerce.number().positive().max(MAX_PRODUCT_VARIANT_PRICE)
  ]).optional()
);
var optionalStockInput = z13.preprocess(
  (value) => value === "" ? void 0 : value,
  z13.coerce.number().int().min(0).optional()
);
var createVariantSchema = z13.object({
  sku: z13.string().trim().min(2).max(20),
  barcode: z13.string().nullable().optional(),
  color: z13.string().trim().max(15).nullable().optional(),
  colorCode: z13.string().trim().max(10).regex(/^#[0-9A-Fa-f]{6}$/).nullable().optional(),
  size: z13.string().trim().max(5).nullable().optional(),
  unit_cost: nullableMoneySchema,
  price: moneySchema,
  salePrice: nullableMoneySchema,
  stock: requiredStockSchema,
  reservedStock: defaultStockSchema(0),
  lowStockThreshold: defaultStockSchema(10),
  status: z13.enum(ProductVariantStatus).default("ACTIVE")
}).strict().superRefine((variant, ctx) => {
  if (variant.salePrice !== void 0 && variant.salePrice !== null && variant.salePrice >= variant.price) {
    ctx.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be lower than the regular price."
    });
  }
  if (variant.reservedStock > variant.stock) {
    ctx.addIssue({
      code: "custom",
      path: ["reservedStock"],
      message: "Reserved stock cannot exceed total stock."
    });
  }
});
var createProductVariantsValidationSchema = z13.object({
  productId: z13.string().uuid("Invalid product ID."),
  variants: jsonParser(
    z13.array(createVariantSchema).min(1).max(MAX_PRODUCT_VARIANT_IMAGE_COUNT)
  )
}).strict();
var updateProductVariantValidationSchema = z13.object({
  sku: z13.string().trim().min(2).max(20).optional(),
  barcode: z13.string().nullable().optional(),
  color: z13.string().trim().max(15).nullable().optional(),
  colorCode: z13.string().trim().max(10).regex(/^#[0-9A-Fa-f]{6}$/).nullable().optional(),
  size: z13.string().trim().max(5).nullable().optional(),
  unit_cost: optionalMoneyInput,
  price: z13.preprocess((value) => {
    if (value === "" || value === void 0) return void 0;
    return Number(value);
  }, moneySchema.optional()),
  salePrice: optionalMoneyInput,
  stock: optionalStockInput,
  reservedStock: optionalStockInput,
  lowStockThreshold: optionalStockInput,
  status: z13.enum(ProductVariantStatus).optional()
}).strict().superRefine((variant, ctx) => {
  if (typeof variant.price === "number" && typeof variant.salePrice === "number" && variant.salePrice >= variant.price) {
    ctx.addIssue({
      code: "custom",
      path: ["salePrice"],
      message: "Sale price must be lower than the regular price."
    });
  }
  if (typeof variant.stock === "number" && typeof variant.reservedStock === "number" && variant.reservedStock > variant.stock) {
    ctx.addIssue({
      code: "custom",
      path: ["reservedStock"],
      message: "Reserved stock cannot exceed total stock."
    });
  }
});
var getProductVariantsQuerySchema = z13.object({
  page: z13.coerce.number().int().min(1).max(1e6).default(1),
  limit: z13.coerce.number().int().min(1).max(100).default(10),
  sortBy: z13.enum(allowedProductVariantSortableFields).default("createdAt"),
  sortOrder: z13.enum(["asc", "desc"]).default("desc"),
  productId: z13.string().uuid().optional(),
  sku: z13.string().trim().max(20).optional(),
  size: z13.string().trim().max(5).optional(),
  color: z13.string().trim().max(15).optional(),
  priceFrom: z13.coerce.number().nonnegative().max(MAX_PRODUCT_VARIANT_PRICE).optional(),
  priceTo: z13.coerce.number().nonnegative().max(MAX_PRODUCT_VARIANT_PRICE).optional(),
  status: z13.enum(ProductVariantStatus).optional(),
  availability: z13.enum(["IN_STOCK", "OUT_OF_STOCK"]).optional(),
  searchTerm: z13.string().trim().max(100).optional()
}).strict().refine(
  (query) => query.priceFrom === void 0 || query.priceTo === void 0 || query.priceFrom <= query.priceTo,
  {
    message: "priceFrom cannot exceed priceTo.",
    path: ["priceTo"]
  }
);
var productVariantIdParamsSchema = z13.object({
  id: z13.string().uuid("Invalid product variant ID.")
}).strict();

// src/modules/productVariant/productVariant.routes.ts
var router10 = Router10();
router10.post(
  "/",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadMultipleImages("images", MAX_PRODUCT_VARIANT_IMAGE_COUNT),
  validateRequest_default({
    body: createProductVariantsValidationSchema
  }),
  ProductVariantController.createProductVariant
);
router10.get(
  "/",
  validateRequest_default({
    query: getProductVariantsQuerySchema
  }),
  ProductVariantController.getAllProductVariants
);
router10.get(
  "/:id",
  validateRequest_default({
    params: productVariantIdParamsSchema
  }),
  ProductVariantController.getSpecificProductVariant
);
router10.patch(
  "/:id/update",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  uploadSingleImage("image"),
  validateRequest_default({
    params: productVariantIdParamsSchema,
    body: updateProductVariantValidationSchema
  }),
  ProductVariantController.updateProductVariant
);
router10.delete(
  "/:id/delete",
  auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN),
  validateRequest_default({
    params: productVariantIdParamsSchema
  }),
  ProductVariantController.deleteProductVariant
);
var productVariantRoutes = router10;

// src/modules/productReview/productReview.routes.ts
import { Router as Router11 } from "express";

// src/modules/productReview/productReview.validations.ts
import { z as z14 } from "zod";

// src/modules/productReview/productReview.consts.ts
var PRODUCT_REVIEW_MIN_RATING = 1;
var PRODUCT_REVIEW_MAX_RATING = 5;
var PRODUCT_REVIEW_COMMENT_MAX_LENGTH = 100;
var PRODUCT_REVIEW_DEFAULT_PAGE = 1;
var PRODUCT_REVIEW_DEFAULT_LIMIT = 10;
var PRODUCT_REVIEW_MAX_LIMIT = 100;
var PUBLIC_PRODUCT_REVIEW_STATUS = "APPROVED";
var MODERATABLE_PRODUCT_REVIEW_STATUSES = [
  "APPROVED",
  "REJECTED"
];
var allowedProductReviewSortableFields = [
  "createdAt",
  "updatedAt",
  "rating"
];

// src/modules/productReview/productReview.validations.ts
var ratingValidationSchema = z14.coerce.number().int().min(PRODUCT_REVIEW_MIN_RATING).max(PRODUCT_REVIEW_MAX_RATING).pipe(
  z14.union([
    z14.literal(1),
    z14.literal(2),
    z14.literal(3),
    z14.literal(4),
    z14.literal(5)
  ])
);
var reviewTitleValidationSchema = z14.string().trim().min(1).max(100);
var reviewCommentValidationSchema = z14.string().trim().min(1).max(PRODUCT_REVIEW_COMMENT_MAX_LENGTH);
var createProductReviewValidationSchema = z14.object({
  productId: z14.string().uuid("Invalid product ID."),
  rating: ratingValidationSchema,
  title: reviewTitleValidationSchema.nullable().optional(),
  comment: reviewCommentValidationSchema
}).strict();
var updateProductReviewValidationSchema = z14.object({
  rating: ratingValidationSchema.optional(),
  title: reviewTitleValidationSchema.nullable().optional(),
  comment: reviewCommentValidationSchema.optional()
}).strict().refine((payload) => Object.keys(payload).length > 0, {
  message: "Provide at least one review field to update."
});
var getProductReviewsQuerySchema = z14.object({
  page: z14.coerce.number().int().min(1).max(1e6).default(1),
  limit: z14.coerce.number().int().min(1).max(PRODUCT_REVIEW_MAX_LIMIT).default(10),
  sortBy: z14.enum(allowedProductReviewSortableFields).default("createdAt"),
  sortOrder: z14.enum(["asc", "desc"]).default("desc"),
  productId: z14.string().uuid().optional(),
  userId: z14.string().uuid().optional(),
  rating: ratingValidationSchema.optional(),
  status: z14.enum(ProductReviewStatus).optional(),
  searchTerm: z14.string().trim().max(100).optional()
}).strict();
var productReviewIdParamsSchema = z14.object({
  id: z14.string().uuid("Invalid product review ID.")
}).strict();
var productReviewProductIdParamsSchema = z14.object({
  productId: z14.string().uuid("Invalid product ID.")
}).strict();
var moderateProductReviewValidationSchema = z14.object({
  status: z14.enum(MODERATABLE_PRODUCT_REVIEW_STATUSES)
}).strict();

// src/modules/productReview/productReview.controller.ts
import httpStatus25 from "http-status";

// src/modules/productReview/productReview.service.ts
import httpStatus24 from "http-status";
var createProductReviewOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus24.UNAUTHORIZED, "Authentication is required.");
  }
  const reviewer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      isDeleted: true,
      role: true,
      status: true
    }
  });
  if (!reviewer || reviewer.isDeleted) {
    throw new appError_default(httpStatus24.NOT_FOUND, "User not found.");
  }
  if (reviewer.status !== "ACTIVE" || reviewer.role !== "CUSTOMER") {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "Only active customers can create product reviews."
    );
  }
  const product = await prisma.products.findFirst({
    where: {
      id: payload.productId,
      status: "ACTIVE",
      isDeleted: false
    },
    select: { id: true }
  });
  if (!product) {
    throw new appError_default(
      httpStatus24.NOT_FOUND,
      "An active product with this ID was not found."
    );
  }
  try {
    return await prisma.productReviews.create({
      data: {
        productId: product.id,
        userId: performerId,
        rating: payload.rating,
        comment: payload.comment,
        status: "PENDING",
        isVerifiedPurchase: false,
        ...payload.title !== void 0 && { title: payload.title }
      },
      select: {
        id: true,
        productId: true,
        userId: true,
        rating: true,
        title: true,
        comment: true,
        isVerifiedPurchase: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        }
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus24.CONFLICT,
        "You have already reviewed this product."
      );
    }
    throw error;
  }
};
var getSpecificProductReviewFromDB = async (reviewId, viewerRole) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus24.BAD_REQUEST, "Invalid product review ID.");
  }
  const isModerator = viewerRole === "ADMIN" || viewerRole === "SUPER_ADMIN";
  const review = await prisma.productReviews.findFirst({
    where: {
      id: reviewId,
      ...!isModerator && { status: PUBLIC_PRODUCT_REVIEW_STATUS },
      product: {
        isDeleted: false,
        ...!isModerator && { status: "ACTIVE" }
      },
      user: { isDeleted: false }
    },
    select: {
      id: true,
      productId: true,
      userId: true,
      rating: true,
      title: true,
      comment: true,
      isVerifiedPurchase: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      user: {
        select: {
          id: true,
          name: true,
          image: true
        }
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true
        }
      }
    }
  });
  if (!review) {
    throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
  }
  return review;
};
var updateProductReviewOnDB = async (performerId, reviewId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus24.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus24.BAD_REQUEST, "Invalid product review ID.");
  }
  const [performer, review] = await Promise.all([
    prisma.users.findUnique({
      where: { id: performerId },
      select: {
        isDeleted: true,
        role: true,
        status: true
      }
    }),
    prisma.productReviews.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        userId: true,
        status: true,
        product: {
          select: { isDeleted: true }
        }
      }
    })
  ]);
  if (!performer || performer.isDeleted) {
    throw new appError_default(httpStatus24.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus24.FORBIDDEN, "Your account is not active.");
  }
  const isAdministrator = performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "You do not have permission to update product reviews."
    );
  }
  if (!review || review.product.isDeleted) {
    throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
  }
  if (!isAdministrator && review.userId !== performerId) {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "You can only update your own product reviews."
    );
  }
  const data = {
    ...payload.rating !== void 0 && { rating: payload.rating },
    ...payload.title !== void 0 && { title: payload.title },
    ...payload.comment !== void 0 && { comment: payload.comment }
  };
  try {
    return await prisma.productReviews.update({
      where: { id: reviewId },
      data,
      select: {
        id: true,
        productId: true,
        userId: true,
        rating: true,
        title: true,
        comment: true,
        isVerifiedPurchase: true,
        status: true,
        createdAt: true,
        updatedAt: true
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
    }
    throw error;
  }
};
var deleteProductReviewFromDB = async (performerId, reviewId) => {
  if (!performerId) {
    throw new appError_default(httpStatus24.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus24.BAD_REQUEST, "Invalid product review ID.");
  }
  const [performer, review] = await Promise.all([
    prisma.users.findUnique({
      where: { id: performerId },
      select: {
        isDeleted: true,
        role: true,
        status: true
      }
    }),
    prisma.productReviews.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        userId: true
      }
    })
  ]);
  if (!performer || performer.isDeleted) {
    throw new appError_default(httpStatus24.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus24.FORBIDDEN, "Your account is not active.");
  }
  const isAdministrator = performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "You do not have permission to delete product reviews."
    );
  }
  if (!review) {
    throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
  }
  if (!isAdministrator && review.userId !== performerId) {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "You can only delete your own product reviews."
    );
  }
  try {
    return await prisma.productReviews.delete({
      where: { id: reviewId },
      select: {
        id: true,
        productId: true,
        userId: true
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
    }
    throw error;
  }
};
var getAllProductReviewsFromDB = async (query, viewerRole) => {
  const page = Math.max(
    PRODUCT_REVIEW_DEFAULT_PAGE,
    Number(query.page) || PRODUCT_REVIEW_DEFAULT_PAGE
  );
  const limit = Math.min(
    PRODUCT_REVIEW_MAX_LIMIT,
    Math.max(1, Number(query.limit) || PRODUCT_REVIEW_DEFAULT_LIMIT)
  );
  const sortBy = query.sortBy && allowedProductReviewSortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortOrder = query.sortOrder === "asc" ? "asc" : "desc";
  const isModerator = viewerRole === "ADMIN" || viewerRole === "SUPER_ADMIN";
  const conditions = [
    {
      product: {
        isDeleted: false,
        ...!isModerator && { status: "ACTIVE" }
      }
    },
    { user: { isDeleted: false } },
    ...!isModerator ? [{ status: PUBLIC_PRODUCT_REVIEW_STATUS }] : query.status ? [{ status: query.status }] : []
  ];
  if (query.productId) conditions.push({ productId: query.productId });
  if (query.userId) conditions.push({ userId: query.userId });
  if (query.rating !== void 0) conditions.push({ rating: query.rating });
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { title: { contains: query.searchTerm, mode: "insensitive" } },
        { comment: { contains: query.searchTerm, mode: "insensitive" } }
      ]
    });
  }
  const where = { AND: conditions };
  const [result, total] = await Promise.all([
    prisma.productReviews.findMany({
      where,
      select: {
        id: true,
        productId: true,
        userId: true,
        rating: true,
        title: true,
        comment: true,
        isVerifiedPurchase: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        user: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            image: true
          }
        }
      },
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.productReviews.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};
var getProductReviewStatisticsFromDB = async (productId) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    productId
  )) {
    throw new appError_default(httpStatus24.BAD_REQUEST, "Invalid product ID.");
  }
  const where = {
    productId,
    status: PUBLIC_PRODUCT_REVIEW_STATUS,
    product: {
      isDeleted: false,
      status: "ACTIVE"
    },
    user: { isDeleted: false }
  };
  const [product, aggregate, ratingGroups, verifiedPurchaseReviewCount] = await Promise.all([
    prisma.products.findFirst({
      where: {
        id: productId,
        isDeleted: false,
        status: "ACTIVE"
      },
      select: { id: true }
    }),
    prisma.productReviews.aggregate({
      where,
      _avg: { rating: true },
      _count: { _all: true }
    }),
    prisma.productReviews.groupBy({
      by: ["rating"],
      where,
      _count: { _all: true }
    }),
    prisma.productReviews.count({
      where: {
        ...where,
        isVerifiedPurchase: true
      }
    })
  ]);
  if (!product) {
    throw new appError_default(
      httpStatus24.NOT_FOUND,
      "An active product with this ID was not found."
    );
  }
  const distributionByRating = new Map(
    ratingGroups.map((group) => [group.rating, group._count._all])
  );
  const ratingDistribution = [1, 2, 3, 4, 5].map((rating) => ({
    rating,
    count: distributionByRating.get(rating) ?? 0
  }));
  return {
    productId,
    averageRating: aggregate._avg.rating,
    totalReviews: aggregate._count._all,
    verifiedPurchaseReviewCount,
    ratingDistribution
  };
};
var getPendingProductReviewsFromDB = async (query) => getAllProductReviewsFromDB(
  {
    ...query,
    status: "PENDING"
  },
  "ADMIN"
);
var moderateProductReviewOnDB = async (performerId, reviewId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus24.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus24.BAD_REQUEST, "Invalid product review ID.");
  }
  const moderator = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      isDeleted: true,
      role: true,
      status: true
    }
  });
  if (!moderator || moderator.isDeleted) {
    throw new appError_default(httpStatus24.NOT_FOUND, "User not found.");
  }
  if (moderator.status !== "ACTIVE" || moderator.role !== "ADMIN" && moderator.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus24.FORBIDDEN,
      "Only active admins can moderate product reviews."
    );
  }
  const review = await prisma.productReviews.findFirst({
    where: {
      id: reviewId,
      product: { isDeleted: false }
    },
    select: { id: true }
  });
  if (!review) {
    throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
  }
  try {
    return await prisma.productReviews.update({
      where: { id: reviewId },
      data: { status: payload.status },
      select: {
        id: true,
        productId: true,
        userId: true,
        rating: true,
        title: true,
        comment: true,
        isVerifiedPurchase: true,
        status: true,
        createdAt: true,
        updatedAt: true
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus24.NOT_FOUND, "Product review not found.");
    }
    throw error;
  }
};
var ProductReviewServices = {
  createProductReviewOnDB,
  getAllProductReviewsFromDB,
  getSpecificProductReviewFromDB,
  updateProductReviewOnDB,
  deleteProductReviewFromDB,
  getProductReviewStatisticsFromDB,
  getPendingProductReviewsFromDB,
  moderateProductReviewOnDB
};

// src/modules/productReview/productReview.controller.ts
var getRouteParam3 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus25.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createProductReview = catchAsync_default(async (req, res) => {
  const result = await ProductReviewServices.createProductReviewOnDB(
    req.user?.id,
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Product review created and submitted for moderation.",
    statusCode: httpStatus25.CREATED,
    data: result
  });
});
var getAllProductReviews = catchAsync_default(async (req, res) => {
  const result = await ProductReviewServices.getAllProductReviewsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Product reviews retrieved successfully.",
    statusCode: httpStatus25.OK,
    data: result
  });
});
var getSpecificProductReview = catchAsync_default(
  async (req, res) => {
    const result = await ProductReviewServices.getSpecificProductReviewFromDB(
      getRouteParam3(req, "id")
    );
    sendResponse(res, {
      success: true,
      message: "Product review retrieved successfully.",
      statusCode: httpStatus25.OK,
      data: result
    });
  }
);
var updateProductReview = catchAsync_default(async (req, res) => {
  const result = await ProductReviewServices.updateProductReviewOnDB(
    req.user?.id,
    getRouteParam3(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Product review updated successfully.",
    statusCode: httpStatus25.OK,
    data: result
  });
});
var deleteProductReview = catchAsync_default(async (req, res) => {
  const result = await ProductReviewServices.deleteProductReviewFromDB(
    req.user?.id,
    getRouteParam3(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Product review deleted successfully.",
    statusCode: httpStatus25.OK,
    data: result
  });
});
var getProductReviewStatistics = catchAsync_default(
  async (req, res) => {
    const result = await ProductReviewServices.getProductReviewStatisticsFromDB(
      getRouteParam3(req, "productId")
    );
    sendResponse(res, {
      success: true,
      message: "Product review statistics retrieved successfully.",
      statusCode: httpStatus25.OK,
      data: result
    });
  }
);
var getPendingProductReviews = catchAsync_default(
  async (req, res) => {
    const result = await ProductReviewServices.getPendingProductReviewsFromDB(
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "Pending product reviews retrieved successfully.",
      statusCode: httpStatus25.OK,
      data: result
    });
  }
);
var moderateProductReview = catchAsync_default(
  async (req, res) => {
    const result = await ProductReviewServices.moderateProductReviewOnDB(
      req.user?.id,
      getRouteParam3(req, "id"),
      req.body
    );
    sendResponse(res, {
      success: true,
      message: "Product review moderated successfully.",
      statusCode: httpStatus25.OK,
      data: result
    });
  }
);
var ProductReviewController = {
  createProductReview,
  getAllProductReviews,
  getSpecificProductReview,
  updateProductReview,
  deleteProductReview,
  getProductReviewStatistics,
  getPendingProductReviews,
  moderateProductReview
};

// src/modules/productReview/productReview.routes.ts
var router11 = Router11();
router11.get(
  "/pending",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({
    query: getProductReviewsQuerySchema
  }),
  ProductReviewController.getPendingProductReviews
);
router11.get(
  "/stats/:productId",
  validateRequest_default({
    params: productReviewProductIdParamsSchema
  }),
  ProductReviewController.getProductReviewStatistics
);
router11.post(
  "/",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({
    body: createProductReviewValidationSchema
  }),
  ProductReviewController.createProductReview
);
router11.get(
  "/",
  validateRequest_default({
    query: getProductReviewsQuerySchema
  }),
  ProductReviewController.getAllProductReviews
);
router11.get(
  "/:id",
  validateRequest_default({
    params: productReviewIdParamsSchema
  }),
  ProductReviewController.getSpecificProductReview
);
router11.patch(
  "/:id/moderation",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: productReviewIdParamsSchema,
    body: moderateProductReviewValidationSchema
  }),
  ProductReviewController.moderateProductReview
);
router11.patch(
  "/:id/update",
  auth(),
  uploadTextOnly(),
  validateRequest_default({
    params: productReviewIdParamsSchema,
    body: updateProductReviewValidationSchema
  }),
  ProductReviewController.updateProductReview
);
router11.delete(
  "/:id/delete",
  auth(),
  validateRequest_default({
    params: productReviewIdParamsSchema
  }),
  ProductReviewController.deleteProductReview
);
var productReviewRoutes = router11;

// src/modules/cartItems/cartItems.routes.ts
import { Router as Router12 } from "express";

// src/modules/cartItems/cartItems.controller.ts
import httpStatus28 from "http-status";

// src/modules/cartItems/cartItems.service.ts
import httpStatus27 from "http-status";

// src/modules/cart/cart.service.ts
import httpStatus26 from "http-status";

// src/modules/cart/cart.consts.ts
var MAX_CART_TOTAL_AMOUNT = 9999999999e-2;
var cartUuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var cartItemSelect = {
  id: true,
  cartId: true,
  variantId: true,
  quantity: true,
  createdAt: true,
  updatedAt: true,
  variant: {
    select: {
      id: true,
      productId: true,
      sku: true,
      barcode: true,
      color: true,
      colorCode: true,
      size: true,
      price: true,
      salePrice: true,
      stock: true,
      reservedStock: true,
      status: true,
      isDeleted: true,
      image: true,
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
          status: true,
          isDeleted: true
        }
      }
    }
  }
};
var cartDetailSelect = {
  id: true,
  userId: true,
  totalAmount: true,
  createdAt: true,
  updatedAt: true,
  items: {
    select: cartItemSelect,
    orderBy: { createdAt: "desc" }
  }
};

// src/modules/cart/cart.service.ts
var requireUserId = (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus26.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var assertCartUuid = (id, label) => {
  if (!cartUuidPattern.test(id)) {
    throw new appError_default(httpStatus26.BAD_REQUEST, `Invalid ${label}.`);
  }
};
var lockCartForUser = async (tx, userId) => {
  const cart = await tx.carts.findUnique({
    where: { userId },
    select: { id: true, totalAmount: true, updatedAt: true }
  });
  if (!cart) return null;
  const locked = await tx.carts.updateMany({
    where: { id: cart.id, updatedAt: cart.updatedAt },
    data: { totalAmount: cart.totalAmount }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus26.CONFLICT,
      "Cart changed concurrently. Please retry checkout."
    );
  }
  return cart.id;
};
var calculateCartItemSubtotal = (item) => {
  const unitPrice = item.variant.salePrice ?? item.variant.price;
  return {
    unitPrice,
    subtotal: new prismaNamespace_exports.Decimal(unitPrice).mul(item.quantity)
  };
};
var recalculateCartTotal = async (tx, cartId) => {
  const cart = await tx.carts.findUnique({
    where: { id: cartId },
    select: { totalAmount: true }
  });
  if (!cart) {
    throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
  }
  const items = await tx.cartItems.findMany({
    where: { cartId },
    select: {
      quantity: true,
      variant: {
        select: {
          price: true,
          salePrice: true
        }
      }
    }
  });
  const totalAmount = items.reduce(
    (total, item) => total.plus(calculateCartItemSubtotal(item).subtotal),
    new prismaNamespace_exports.Decimal(0)
  );
  if (totalAmount.greaterThan(MAX_CART_TOTAL_AMOUNT)) {
    throw new appError_default(
      httpStatus26.BAD_REQUEST,
      "Cart total exceeds the maximum supported amount."
    );
  }
  if (!cart.totalAmount.equals(totalAmount)) {
    await tx.carts.update({
      where: { id: cartId },
      data: { totalAmount }
    });
  }
  return totalAmount;
};
var addItemSubtotals = (cart) => ({
  ...cart,
  items: cart.items.map((item) => ({
    ...item,
    ...calculateCartItemSubtotal(item)
  }))
});
var readCartByIdInTransaction = async (tx, cartId) => {
  const cart = await tx.carts.findUnique({
    where: { id: cartId },
    select: { id: true }
  });
  if (!cart) {
    throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
  }
  await recalculateCartTotal(tx, cartId);
  const result = await tx.carts.findUnique({
    where: { id: cartId },
    select: cartDetailSelect
  });
  if (!result) {
    throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
  }
  return addItemSubtotals(result);
};
var createCartOnDB = async (userId) => {
  const ownerId = requireUserId(userId);
  return prisma.$transaction(async (tx) => {
    const creation = await tx.carts.createMany({
      data: {
        userId: ownerId,
        totalAmount: new prismaNamespace_exports.Decimal(0)
      },
      skipDuplicates: true
    });
    const cart = await tx.carts.findUnique({
      where: { userId: ownerId },
      select: { id: true }
    });
    if (!cart) {
      throw new appError_default(
        httpStatus26.INTERNAL_SERVER_ERROR,
        "Cart could not be created."
      );
    }
    return {
      cart: await readCartByIdInTransaction(tx, cart.id),
      created: creation.count > 0
    };
  });
};
var getMyCartFromDB = async (userId) => {
  const ownerId = requireUserId(userId);
  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.findUnique({
      where: { userId: ownerId },
      select: { id: true }
    });
    if (!cart) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
    }
    return readCartByIdInTransaction(tx, cart.id);
  });
};
var getCartByIdFromDB = async (userId, cartId) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");
  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.findFirst({
      where: { id: cartId, userId: ownerId },
      select: { id: true }
    });
    if (!cart) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
    }
    return readCartByIdInTransaction(tx, cart.id);
  });
};
var deleteCartFromDB = async (userId, cartId) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");
  const deleted = await prisma.carts.deleteMany({
    where: { id: cartId, userId: ownerId }
  });
  if (!deleted.count) {
    throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
  }
  return { id: cartId, deleted: true };
};
var clearCartItemsFromDB = async (userId, cartId) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");
  return prisma.$transaction(async (tx) => {
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (!lockedCartId || lockedCartId.toLowerCase() !== cartId.toLowerCase()) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart not found.");
    }
    await tx.cartItems.deleteMany({ where: { cartId: lockedCartId } });
    return readCartByIdInTransaction(tx, lockedCartId);
  });
};
var CartServices = {
  createCartOnDB,
  getMyCartFromDB,
  getCartByIdFromDB,
  deleteCartFromDB,
  clearCartItemsFromDB
};

// src/modules/cartItems/cartItems.service.ts
var requireUserId2 = (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus27.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var addItemSubtotal = (item) => ({
  ...item,
  ...calculateCartItemSubtotal(item)
});
var verifyAvailableStock = async (tx, variantId, quantity2) => {
  const variant = await tx.productVariants.findFirst({
    where: {
      id: variantId,
      status: "ACTIVE",
      isDeleted: false,
      product: {
        status: "ACTIVE",
        isDeleted: false
      }
    },
    select: {
      stock: true,
      reservedStock: true
    }
  });
  if (!variant) {
    throw new appError_default(
      httpStatus27.NOT_FOUND,
      "An active product variant for an active product was not found."
    );
  }
  const availableStock = Math.max(0, variant.stock - variant.reservedStock);
  if (quantity2 > availableStock) {
    throw new appError_default(
      httpStatus27.CONFLICT,
      `Only ${availableStock} item(s) are currently available.`
    );
  }
};
var createCartItemOnDB = async (userId, payload) => {
  const ownerId = requireUserId2(userId);
  assertCartUuid(payload.variantId, "product variant ID");
  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.upsert({
      where: { userId: ownerId },
      update: {},
      create: {
        userId: ownerId,
        totalAmount: new prismaNamespace_exports.Decimal(0)
      },
      select: { id: true }
    });
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== cart.id) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart not found.");
    }
    const existing = await tx.cartItems.findFirst({
      where: { cartId: cart.id, variantId: payload.variantId },
      select: { id: true, quantity: true }
    });
    const nextQuantity = (existing?.quantity ?? 0) + payload.quantity;
    await verifyAvailableStock(tx, payload.variantId, nextQuantity);
    if (existing) {
      await tx.cartItems.update({
        where: { id: existing.id },
        data: { quantity: nextQuantity }
      });
    } else {
      await tx.cartItems.create({
        data: {
          cartId: cart.id,
          variantId: payload.variantId,
          quantity: nextQuantity
        }
      });
    }
    const cartTotal = await recalculateCartTotal(tx, cart.id);
    const item = await tx.cartItems.findFirst({
      where: { cartId: cart.id, variantId: payload.variantId },
      select: cartItemSelect
    });
    if (!item) {
      throw new appError_default(
        httpStatus27.INTERNAL_SERVER_ERROR,
        "Cart item could not be retrieved after it was saved."
      );
    }
    return {
      item: addItemSubtotal(item),
      cartTotal,
      created: !existing
    };
  });
};
var getCartItemsFromDB = async (userId, query) => {
  const ownerId = requireUserId2(userId);
  if (query.variantId) {
    assertCartUuid(query.variantId, "product variant ID");
  }
  const cart = await prisma.carts.findUnique({
    where: { userId: ownerId },
    select: { id: true }
  });
  if (!cart) {
    return {
      result: [],
      meta: { page: query.page, limit: query.limit, total: 0 }
    };
  }
  const where = {
    cartId: cart.id,
    ...query.variantId && { variantId: query.variantId }
  };
  const [items, total] = await Promise.all([
    prisma.cartItems.findMany({
      where,
      select: cartItemSelect,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.cartItems.count({ where })
  ]);
  return {
    result: items.map(addItemSubtotal),
    meta: { page: query.page, limit: query.limit, total }
  };
};
var getCartItemFromDB = async (userId, itemId) => {
  const ownerId = requireUserId2(userId);
  assertCartUuid(itemId, "cart item ID");
  const item = await prisma.cartItems.findFirst({
    where: {
      id: itemId,
      cart: { userId: ownerId }
    },
    select: cartItemSelect
  });
  if (!item) {
    throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
  }
  return addItemSubtotal(item);
};
var updateCartItemOnDB = async (userId, itemId, payload) => {
  const ownerId = requireUserId2(userId);
  assertCartUuid(itemId, "cart item ID");
  return prisma.$transaction(async (tx) => {
    const initialItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cart: { userId: ownerId }
      },
      select: {
        id: true,
        cartId: true,
        variantId: true,
        quantity: true
      }
    });
    if (!initialItem) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== initialItem.cartId) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const currentItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cartId: lockedCartId,
        cart: { userId: ownerId }
      },
      select: {
        id: true,
        cartId: true,
        variantId: true,
        quantity: true
      }
    });
    if (!currentItem) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    if (payload.quantity > currentItem.quantity) {
      await verifyAvailableStock(tx, currentItem.variantId, payload.quantity);
    }
    const updated = await tx.cartItems.updateMany({
      where: { id: itemId, cartId: currentItem.cartId },
      data: { quantity: payload.quantity }
    });
    if (!updated.count) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const cartTotal = await recalculateCartTotal(tx, currentItem.cartId);
    const item = await tx.cartItems.findFirst({
      where: { id: itemId, cartId: currentItem.cartId },
      select: cartItemSelect
    });
    if (!item) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    return {
      item: addItemSubtotal(item),
      cartTotal
    };
  });
};
var deleteCartItemFromDB = async (userId, itemId) => {
  const ownerId = requireUserId2(userId);
  assertCartUuid(itemId, "cart item ID");
  return prisma.$transaction(async (tx) => {
    const initialItem = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cart: { userId: ownerId }
      },
      select: { id: true, cartId: true }
    });
    if (!initialItem) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const lockedCartId = await lockCartForUser(tx, ownerId);
    if (lockedCartId !== initialItem.cartId) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const item = await tx.cartItems.findFirst({
      where: { id: itemId, cartId: lockedCartId },
      select: { id: true, cartId: true }
    });
    if (!item) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const deleted = await tx.cartItems.deleteMany({
      where: { id: item.id, cartId: item.cartId }
    });
    if (!deleted.count) {
      throw new appError_default(httpStatus27.NOT_FOUND, "Cart item not found.");
    }
    const cartTotal = await recalculateCartTotal(tx, item.cartId);
    return { id: item.id, deleted: true, cartTotal };
  });
};
var CartItemServices = {
  createCartItemOnDB,
  getCartItemsFromDB,
  getCartItemFromDB,
  updateCartItemOnDB,
  deleteCartItemFromDB
};

// src/modules/cartItems/cartItems.controller.ts
var getRouteParam4 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus28.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createCartItem = catchAsync_default(async (req, res) => {
  const result = await CartItemServices.createCartItemOnDB(
    req.user?.id,
    req.body
  );
  sendResponse(res, {
    success: true,
    message: result.created ? "Cart item added successfully." : "Cart item quantity updated successfully.",
    statusCode: result.created ? httpStatus28.CREATED : httpStatus28.OK,
    data: result
  });
});
var getCartItems = catchAsync_default(async (req, res) => {
  const result = await CartItemServices.getCartItemsFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Cart items retrieved successfully.",
    statusCode: httpStatus28.OK,
    data: result.result,
    meta: result.meta
  });
});
var getCartItem = catchAsync_default(async (req, res) => {
  const result = await CartItemServices.getCartItemFromDB(
    req.user?.id,
    getRouteParam4(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Cart item retrieved successfully.",
    statusCode: httpStatus28.OK,
    data: result
  });
});
var updateCartItem = catchAsync_default(async (req, res) => {
  const result = await CartItemServices.updateCartItemOnDB(
    req.user?.id,
    getRouteParam4(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Cart item updated successfully.",
    statusCode: httpStatus28.OK,
    data: result
  });
});
var deleteCartItem = catchAsync_default(async (req, res) => {
  const result = await CartItemServices.deleteCartItemFromDB(
    req.user?.id,
    getRouteParam4(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Cart item deleted successfully.",
    statusCode: httpStatus28.OK,
    data: result
  });
});
var CartItemController = {
  createCartItem,
  getCartItems,
  getCartItem,
  updateCartItem,
  deleteCartItem
};

// src/modules/cartItems/cartItems.validations.ts
import { z as z15 } from "zod";
var quantitySchema = z15.coerce.number().int("Quantity must be a whole number.").min(1, "Quantity must be at least 1.").max(2147483647, "Quantity is too large.");
var addCartItemValidationSchema = z15.object({
  variantId: z15.string().uuid("Invalid product variant ID."),
  quantity: quantitySchema
}).strict();
var updateCartItemValidationSchema = z15.object({
  quantity: quantitySchema
}).strict();
var cartItemIdParamsSchema = z15.object({
  id: z15.string().uuid("Invalid cart item ID.")
}).strict();
var getCartItemsQuerySchema = z15.object({
  page: z15.coerce.number().int().min(1).max(1e6).default(1),
  limit: z15.coerce.number().int().min(1).max(100).default(10),
  variantId: z15.string().uuid("Invalid product variant ID.").optional()
}).strict();

// src/modules/cartItems/cartItems.routes.ts
var router12 = Router12();
router12.post(
  "/",
  auth(),
  uploadTextOnly(),
  validateRequest_default({ body: addCartItemValidationSchema }),
  CartItemController.createCartItem
);
router12.get(
  "/",
  auth(),
  validateRequest_default({ query: getCartItemsQuerySchema }),
  CartItemController.getCartItems
);
router12.get(
  "/:id",
  auth(),
  validateRequest_default({ params: cartItemIdParamsSchema }),
  CartItemController.getCartItem
);
router12.patch(
  "/:id/update",
  auth(),
  uploadTextOnly(),
  validateRequest_default({
    params: cartItemIdParamsSchema,
    body: updateCartItemValidationSchema
  }),
  CartItemController.updateCartItem
);
router12.delete(
  "/:id/delete",
  auth(),
  validateRequest_default({ params: cartItemIdParamsSchema }),
  CartItemController.deleteCartItem
);
var cartItemRoutes = router12;

// src/modules/inventory/inventory.routes.ts
import { Router as Router13 } from "express";

// src/modules/inventory/inventory.controller.ts
import httpStatus30 from "http-status";

// src/modules/inventory/inventory.service.ts
import httpStatus29 from "http-status";

// src/modules/inventory/inventory.consts.ts
var inventorySortableFields = [
  "createdAt",
  "updatedAt",
  "quantityOnHand",
  "quantityReserved",
  "reOrderLevel"
];
var warehouseSortableFields = ["name", "code", "createdAt"];

// src/modules/inventory/inventory.service.ts
var inventoryInclude = {
  variant: {
    select: {
      id: true,
      sku: true,
      product: { select: { id: true, name: true, slug: true } }
    }
  },
  warehouse: { select: { id: true, name: true, code: true } }
};
var withAvailableQuantity = (inventory) => ({
  ...inventory,
  availableQuantity: inventory.quantityOnHand - inventory.quantityReserved
});
var dateFilter = (from, to) => from !== void 0 || to !== void 0 ? {
  createdAt: {
    ...from !== void 0 && { gte: new Date(from) },
    ...to !== void 0 && { lte: new Date(to) }
  }
} : {};
var getDefaultWarehouse = async (tx) => {
  const warehouse = await tx.warehouses.findFirst({
    where: { isDefault: true, isDeleted: false },
    select: { id: true }
  });
  if (!warehouse) {
    throw new appError_default(
      httpStatus29.INTERNAL_SERVER_ERROR,
      "The default warehouse is missing. Apply the inventory migration."
    );
  }
  return warehouse;
};
var createInventoryOnDB = async (payload) => {
  try {
    const inventory = await prisma.$transaction(async (tx) => {
      const warehouse = payload.warehouseId ? await tx.warehouses.findFirst({
        where: { id: payload.warehouseId, isDeleted: false },
        select: { id: true }
      }) : await getDefaultWarehouse(tx);
      if (!warehouse) throw new appError_default(httpStatus29.NOT_FOUND, "Warehouse not found.");
      const warehouseRows = await tx.$queryRaw`
        SELECT "id" FROM "Warehouses"
        WHERE "id" = ${warehouse.id}::uuid AND "isDeleted" = false
        FOR SHARE
      `;
      if (!warehouseRows[0]) {
        throw new appError_default(httpStatus29.NOT_FOUND, "Warehouse not found.");
      }
      const variantRows = await tx.$queryRaw`
        SELECT v."id", v."productId", v."lowStockThreshold"
        FROM "ProductVariants" v
        JOIN "Products" p ON p."id" = v."productId"
        WHERE v."id" = ${payload.variantId}::uuid
          AND v."isDeleted" = false AND p."isDeleted" = false
        FOR UPDATE OF v
      `;
      const variant = variantRows[0];
      if (!variant) {
        throw new appError_default(httpStatus29.NOT_FOUND, "Product variant not found.");
      }
      return tx.inventories.create({
        data: {
          variantId: variant.id,
          warehouseId: warehouse.id,
          quantityOnHand: 0,
          quantityReserved: 0,
          reOrderLevel: payload.reOrderLevel ?? variant.lowStockThreshold
        },
        include: inventoryInclude
      });
    });
    return withAvailableQuantity(inventory);
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus29.CONFLICT,
        "Inventory already exists for this variant and warehouse."
      );
    }
    throw error;
  }
};
var getAllInventoryFromDB = async (query, state) => {
  const page = query.page;
  const limit = query.limit;
  const sortBy = inventorySortableFields.includes(query.sortBy) ? query.sortBy : "createdAt";
  const sortColumns = {
    createdAt: prismaNamespace_exports.raw('i."createdAt"'),
    updatedAt: prismaNamespace_exports.raw('i."updatedAt"'),
    quantityOnHand: prismaNamespace_exports.raw('i."quantityOnHand"'),
    quantityReserved: prismaNamespace_exports.raw('i."quantityReserved"'),
    reOrderLevel: prismaNamespace_exports.raw('i."reOrderLevel"')
  };
  const computedStockFilter = state !== void 0 || query.lowStock !== void 0;
  if (computedStockFilter) {
    const clauses = [
      prismaNamespace_exports.sql`i."isDeleted" = false`,
      prismaNamespace_exports.sql`v."isDeleted" = false`,
      prismaNamespace_exports.sql`p."isDeleted" = false`,
      prismaNamespace_exports.sql`w."isDeleted" = false`
    ];
    if (query.productId) clauses.push(prismaNamespace_exports.sql`v."productId" = ${query.productId}::uuid`);
    if (query.variantId) clauses.push(prismaNamespace_exports.sql`i."variantId" = ${query.variantId}::uuid`);
    if (query.warehouseId) clauses.push(prismaNamespace_exports.sql`i."warehouseId" = ${query.warehouseId}::uuid`);
    if (query.createdAtFrom) {
      clauses.push(prismaNamespace_exports.sql`i."createdAt" >= ${new Date(query.createdAtFrom)}`);
    }
    if (query.createdAtTo) {
      clauses.push(prismaNamespace_exports.sql`i."createdAt" <= ${new Date(query.createdAtTo)}`);
    }
    if (query.searchTerm) {
      const search = `%${query.searchTerm}%`;
      clauses.push(prismaNamespace_exports.sql`(
        v."sku" ILIKE ${search} OR p."name" ILIKE ${search} OR w."name" ILIKE ${search}
      )`);
    }
    if (state === "out") {
      clauses.push(prismaNamespace_exports.sql`(i."quantityOnHand" - i."quantityReserved") <= 0`);
    } else if (state === "low" || query.lowStock === true) {
      clauses.push(prismaNamespace_exports.sql`(i."quantityOnHand" - i."quantityReserved") > 0`);
      clauses.push(
        prismaNamespace_exports.sql`(i."quantityOnHand" - i."quantityReserved") <= i."reOrderLevel"`
      );
    } else {
      clauses.push(
        prismaNamespace_exports.sql`(i."quantityOnHand" - i."quantityReserved") > i."reOrderLevel"`
      );
    }
    const whereSql = prismaNamespace_exports.join(clauses, " AND ");
    const fromSql = prismaNamespace_exports.sql`
      FROM "Inventories" i
      JOIN "ProductVariants" v ON v."id" = i."variantId"
      JOIN "Products" p ON p."id" = v."productId"
      JOIN "Warehouses" w ON w."id" = i."warehouseId"
    `;
    const countResult = await prisma.$queryRaw(prismaNamespace_exports.sql`
      SELECT COUNT(*)::bigint AS "total" ${fromSql} WHERE ${whereSql}
    `);
    const total2 = Number(countResult[0]?.total ?? 0n);
    const idRows = await prisma.$queryRaw(prismaNamespace_exports.sql`
      SELECT i."id" ${fromSql}
      WHERE ${whereSql}
      ORDER BY ${sortColumns[sortBy]} ${prismaNamespace_exports.raw(query.sortOrder.toUpperCase())}
      LIMIT ${limit} OFFSET ${(page - 1) * limit}
    `);
    const ids = idRows.map((row) => row.id);
    const rows2 = ids.length ? await prisma.inventories.findMany({
      where: { id: { in: ids } },
      include: inventoryInclude
    }) : [];
    const rowsById = new Map(rows2.map((row) => [row.id, row]));
    const result2 = ids.map((id) => rowsById.get(id)).filter((row) => row !== void 0).map(withAvailableQuantity);
    return {
      result: result2,
      meta: { total: total2, page, limit, totalPages: Math.ceil(total2 / limit) }
    };
  }
  const conditions = [
    { isDeleted: false },
    {
      variant: {
        isDeleted: false,
        product: { isDeleted: false }
      }
    },
    { warehouse: { isDeleted: false } },
    dateFilter(query.createdAtFrom, query.createdAtTo)
  ];
  if (query.productId) {
    conditions.push({ variant: { productId: query.productId } });
  }
  if (query.variantId) conditions.push({ variantId: query.variantId });
  if (query.warehouseId) conditions.push({ warehouseId: query.warehouseId });
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { variant: { sku: { contains: query.searchTerm, mode: "insensitive" } } },
        {
          variant: {
            product: {
              name: { contains: query.searchTerm, mode: "insensitive" }
            }
          }
        },
        { warehouse: { name: { contains: query.searchTerm, mode: "insensitive" } } }
      ]
    });
  }
  const where = { AND: conditions };
  const [rows, total] = await Promise.all([
    prisma.inventories.findMany({
      where,
      include: inventoryInclude,
      orderBy: { [sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.inventories.count({ where })
  ]);
  const result = rows.map(withAvailableQuantity);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};
var getInventoryByIdFromDB = async (id) => {
  const inventory = await prisma.inventories.findFirst({
    where: { id, isDeleted: false },
    include: inventoryInclude
  });
  if (!inventory) throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
  return withAvailableQuantity(inventory);
};
var getInventoryByRelation = async (key, value, query) => {
  const exists = key === "productId" ? await prisma.products.findFirst({
    where: { id: value, isDeleted: false },
    select: { id: true }
  }) : await prisma.productVariants.findFirst({
    where: { id: value, isDeleted: false },
    select: { id: true }
  });
  if (!exists) throw new appError_default(httpStatus29.NOT_FOUND, `${key} not found.`);
  return getAllInventoryFromDB({
    ...query,
    ...key === "productId" ? { productId: value } : { variantId: value }
  });
};
var updateInventoryOnDB = async (id, payload) => {
  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.inventories.updateMany(
      {
        where: { id, isDeleted: false },
        data: {
          ...payload.reOrderLevel !== void 0 && {
            reOrderLevel: payload.reOrderLevel
          }
        }
      }
    );
    if (!result.count) throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
    const inventory = await tx.inventories.findUnique({
      where: { id },
      include: inventoryInclude
    });
    if (!inventory) throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
    const warehouse = await tx.warehouses.findUnique({
      where: { id: inventory.warehouseId },
      select: { isDefault: true }
    });
    if (warehouse?.isDefault) {
      await tx.productVariants.update({
        where: { id: inventory.variantId },
        data: { lowStockThreshold: inventory.reOrderLevel }
      });
    }
    return inventory;
  });
  return withAvailableQuantity(updated);
};
var deleteInventoryFromDB = async (id) => {
  await prisma.$transaction(async (tx) => {
    const reference = await tx.inventories.findFirst({
      where: { id, isDeleted: false },
      select: { variantId: true }
    });
    if (!reference) throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
    await tx.$queryRaw`
      SELECT "id" FROM "ProductVariants"
      WHERE "id" = ${reference.variantId}::uuid
      FOR UPDATE
    `;
    const rows = await tx.$queryRaw`
      SELECT "id" FROM "Inventories"
      WHERE "id" = ${id}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
    const inventory = await tx.inventories.findUnique({ where: { id } });
    if (!inventory || inventory.isDeleted) {
      throw new appError_default(httpStatus29.NOT_FOUND, "Inventory not found.");
    }
    if (inventory.quantityOnHand !== 0 || inventory.quantityReserved !== 0) {
      throw new appError_default(
        httpStatus29.CONFLICT,
        "Inventory with physical or reserved stock cannot be deleted."
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        OR: [{ inventoryId: id }, { destinationInventoryId: id }],
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] }
        }
      },
      select: { id: true }
    });
    if (activeOperation) {
      throw new appError_default(
        httpStatus29.CONFLICT,
        "Inventory referenced by an active stock operation cannot be deleted."
      );
    }
    await tx.inventories.update({ where: { id }, data: { isDeleted: true } });
  });
  return { id, isDeleted: true };
};
var getInventorySummaryFromDB = async () => {
  const rows = await prisma.inventories.findMany({
    where: {
      isDeleted: false,
      variant: { isDeleted: false, product: { isDeleted: false } },
      warehouse: { isDeleted: false }
    },
    select: {
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true
    }
  });
  return rows.reduce(
    (summary, row) => {
      const availableQuantity = row.quantityOnHand - row.quantityReserved;
      summary.totalPhysicalQuantity += row.quantityOnHand;
      summary.totalReservedQuantity += row.quantityReserved;
      summary.totalAvailableQuantity += availableQuantity;
      summary.inventoryCount += 1;
      if (availableQuantity <= 0) summary.outOfStockCount += 1;
      else if (availableQuantity <= row.reOrderLevel) summary.lowStockCount += 1;
      return summary;
    },
    {
      inventoryCount: 0,
      totalPhysicalQuantity: 0,
      totalReservedQuantity: 0,
      totalAvailableQuantity: 0,
      lowStockCount: 0,
      outOfStockCount: 0
    }
  );
};
var getInventoryStateList = async (state, query) => {
  return getAllInventoryFromDB(query, state);
};
var createWarehouseOnDB = async (payload) => {
  try {
    return await prisma.warehouses.create({ data: payload });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(httpStatus29.CONFLICT, "Warehouse name or code already exists.");
    }
    throw error;
  }
};
var getAllWarehousesFromDB = async (query) => {
  const page = query.page;
  const limit = query.limit;
  const sortBy = warehouseSortableFields.includes(query.sortBy) ? query.sortBy : "name";
  const where = {
    isDeleted: false,
    ...query.searchTerm && {
      OR: [
        { name: { contains: query.searchTerm, mode: "insensitive" } },
        { code: { contains: query.searchTerm, mode: "insensitive" } }
      ]
    },
    ...dateFilter(query.createdAtFrom, query.createdAtTo)
  };
  const [result, total] = await Promise.all([
    prisma.warehouses.findMany({
      where,
      orderBy: { [sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        _count: {
          select: { inventories: { where: { isDeleted: false } } }
        }
      }
    }),
    prisma.warehouses.count({ where })
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};
var updateWarehouseOnDB = async (id, payload) => {
  try {
    return await prisma.warehouses.update({
      where: { id, isDeleted: false },
      data: {
        ...payload.name !== void 0 && { name: payload.name },
        ...payload.code !== void 0 && { code: payload.code }
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && (error.code === "P2025" || error.code === "P2002")) {
      throw new appError_default(
        error.code === "P2025" ? httpStatus29.NOT_FOUND : httpStatus29.CONFLICT,
        error.code === "P2025" ? "Warehouse not found." : "Warehouse name or code already exists."
      );
    }
    throw error;
  }
};
var deleteWarehouseFromDB = async (id) => {
  await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw`
      SELECT "id" FROM "Warehouses"
      WHERE "id" = ${id}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) throw new appError_default(httpStatus29.NOT_FOUND, "Warehouse not found.");
    const warehouse = await tx.warehouses.findUnique({
      where: { id },
      select: { id: true, isDefault: true }
    });
    if (!warehouse) throw new appError_default(httpStatus29.NOT_FOUND, "Warehouse not found.");
    if (warehouse.isDefault) {
      throw new appError_default(httpStatus29.CONFLICT, "The default warehouse cannot be deleted.");
    }
    const [inventoryCount, sourceCount, destinationCount] = await Promise.all([
      tx.inventories.count({ where: { warehouseId: id, isDeleted: false } }),
      tx.stockOperations.count({
        where: {
          warehouseId: id,
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] }
        }
      }),
      tx.stockOperations.count({
        where: {
          destinationWarehouseId: id,
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] }
        }
      })
    ]);
    if (inventoryCount || sourceCount || destinationCount) {
      throw new appError_default(
        httpStatus29.CONFLICT,
        "A warehouse referenced by inventory or active operations cannot be deleted."
      );
    }
    await tx.warehouses.update({ where: { id }, data: { isDeleted: true } });
  });
  return { id, isDeleted: true };
};
var InventoryServices = {
  createInventoryOnDB,
  getAllInventoryFromDB,
  getInventoryByIdFromDB,
  getInventoryByRelation,
  updateInventoryOnDB,
  deleteInventoryFromDB,
  getInventorySummaryFromDB,
  getInventoryStateList,
  createWarehouseOnDB,
  getAllWarehousesFromDB,
  updateWarehouseOnDB,
  deleteWarehouseFromDB
};

// src/modules/inventory/inventory.controller.ts
var routeId = (req, key) => {
  const value = req.params[key];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus30.BAD_REQUEST, `Invalid ${key}.`);
  }
  return value;
};
var createInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.createInventoryOnDB(
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Inventory created successfully.",
    statusCode: httpStatus30.CREATED,
    data: result
  });
});
var getAllInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getAllInventoryFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Inventory records retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var getInventoryById = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getInventoryByIdFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Inventory record retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var getProductInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getInventoryByRelation(
    "productId",
    routeId(req, "productId"),
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Product inventory retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var getVariantInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getInventoryByRelation(
    "variantId",
    routeId(req, "variantId"),
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Variant inventory retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var getInventorySummary = catchAsync_default(async (_req, res) => {
  const result = await InventoryServices.getInventorySummaryFromDB();
  sendResponse(res, {
    success: true,
    message: "Inventory summary retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var getLowStock = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getInventoryStateList(
    "low",
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Low-stock inventory retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var getOutOfStock = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getInventoryStateList(
    "out",
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Out-of-stock inventory retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var updateInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.updateInventoryOnDB(
    routeId(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Inventory settings updated successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var deleteInventory = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.deleteInventoryFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Inventory soft-deleted successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var createWarehouse = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.createWarehouseOnDB(
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Warehouse created successfully.",
    statusCode: httpStatus30.CREATED,
    data: result
  });
});
var getAllWarehouses = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.getAllWarehousesFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Warehouses retrieved successfully.",
    statusCode: httpStatus30.OK,
    data: result.result,
    meta: result.meta
  });
});
var updateWarehouse = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.updateWarehouseOnDB(
    routeId(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Warehouse updated successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var deleteWarehouse = catchAsync_default(async (req, res) => {
  const result = await InventoryServices.deleteWarehouseFromDB(routeId(req, "id"));
  sendResponse(res, {
    success: true,
    message: "Warehouse soft-deleted successfully.",
    statusCode: httpStatus30.OK,
    data: result
  });
});
var InventoryController = {
  createInventory,
  getAllInventory,
  getInventoryById,
  getProductInventory,
  getVariantInventory,
  getInventorySummary,
  getLowStock,
  getOutOfStock,
  updateInventory,
  deleteInventory,
  createWarehouse,
  getAllWarehouses,
  updateWarehouse,
  deleteWarehouse
};

// src/modules/inventory/inventory.validations.ts
import { z as z16 } from "zod";
var uuid = z16.string().uuid();
var dateQuery = z16.string().datetime({ offset: true });
var dateRange = (shape) => z16.object(shape).strict().refine(
  (query) => {
    const from = query["createdAtFrom"];
    const to = query["createdAtTo"];
    return typeof from !== "string" || typeof to !== "string" || new Date(from).getTime() <= new Date(to).getTime();
  },
  {
    message: "createdAtFrom cannot exceed createdAtTo.",
    path: ["createdAtTo"]
  }
);
var inventoryIdParamsSchema = z16.object({ id: uuid }).strict();
var productIdParamsSchema2 = z16.object({ productId: uuid }).strict();
var variantIdParamsSchema = z16.object({ variantId: uuid }).strict();
var warehouseIdParamsSchema = z16.object({ id: uuid }).strict();
var createInventorySchema = z16.object({
  variantId: uuid,
  warehouseId: uuid.optional(),
  reOrderLevel: z16.coerce.number().int().min(0).max(1e6).optional()
}).strict();
var updateInventorySchema = z16.object({
  reOrderLevel: z16.coerce.number().int().min(0).max(1e6).optional()
}).strict().refine((value) => Object.keys(value).length > 0, {
  message: "Provide at least one field to update."
});
var inventoryQueryShape = {
  page: z16.coerce.number().int().min(1).max(1e6).default(1),
  limit: z16.coerce.number().int().min(1).max(100).default(10),
  sortBy: z16.enum(inventorySortableFields).default("createdAt"),
  sortOrder: z16.enum(["asc", "desc"]).default("desc"),
  searchTerm: z16.string().trim().max(100).optional(),
  productId: uuid.optional(),
  variantId: uuid.optional(),
  warehouseId: uuid.optional(),
  lowStock: z16.preprocess((value) => {
    if (value === "true" || value === true) return true;
    if (value === "false" || value === false) return false;
    return value;
  }, z16.boolean().optional()),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional()
};
var inventoryQuerySchema = dateRange(inventoryQueryShape);
var warehouseQueryShape = {
  page: z16.coerce.number().int().min(1).max(1e6).default(1),
  limit: z16.coerce.number().int().min(1).max(100).default(10),
  sortBy: z16.enum(warehouseSortableFields).default("name"),
  sortOrder: z16.enum(["asc", "desc"]).default("asc"),
  searchTerm: z16.string().trim().max(100).optional(),
  createdAtFrom: dateQuery.optional(),
  createdAtTo: dateQuery.optional()
};
var warehouseQuerySchema = dateRange(warehouseQueryShape);
var createWarehouseSchema = z16.object({
  name: z16.string().trim().min(2).max(100),
  code: z16.string().trim().min(2).max(30).regex(/^[A-Za-z0-9_-]+$/)
}).strict();
var updateWarehouseSchema = z16.object({
  name: z16.string().trim().min(2).max(100).optional(),
  code: z16.string().trim().min(2).max(30).regex(/^[A-Za-z0-9_-]+$/).optional()
}).strict().refine((value) => Object.keys(value).length > 0, {
  message: "Provide at least one field to update."
});

// src/modules/inventory/inventory.routes.ts
var router13 = Router13();
var adminOnly = auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN);
router13.post(
  "/warehouses",
  adminOnly,
  uploadTextOnly(),
  validateRequest_default({ body: createWarehouseSchema }),
  InventoryController.createWarehouse
);
router13.get(
  "/warehouses",
  adminOnly,
  validateRequest_default({ query: warehouseQuerySchema }),
  InventoryController.getAllWarehouses
);
router13.patch(
  "/warehouses/:id",
  adminOnly,
  uploadTextOnly(),
  validateRequest_default({
    params: warehouseIdParamsSchema,
    body: updateWarehouseSchema
  }),
  InventoryController.updateWarehouse
);
router13.delete(
  "/warehouses/:id",
  adminOnly,
  validateRequest_default({ params: warehouseIdParamsSchema }),
  InventoryController.deleteWarehouse
);
router13.get("/summary", adminOnly, InventoryController.getInventorySummary);
router13.get(
  "/low-stock",
  adminOnly,
  validateRequest_default({ query: inventoryQuerySchema }),
  InventoryController.getLowStock
);
router13.get(
  "/out-of-stock",
  adminOnly,
  validateRequest_default({ query: inventoryQuerySchema }),
  InventoryController.getOutOfStock
);
router13.get(
  "/product/:productId",
  adminOnly,
  validateRequest_default({
    params: productIdParamsSchema2,
    query: inventoryQuerySchema
  }),
  InventoryController.getProductInventory
);
router13.get(
  "/variant/:variantId",
  adminOnly,
  validateRequest_default({
    params: variantIdParamsSchema,
    query: inventoryQuerySchema
  }),
  InventoryController.getVariantInventory
);
router13.post(
  "/",
  adminOnly,
  uploadTextOnly(),
  validateRequest_default({ body: createInventorySchema }),
  InventoryController.createInventory
);
router13.get(
  "/",
  adminOnly,
  validateRequest_default({ query: inventoryQuerySchema }),
  InventoryController.getAllInventory
);
router13.get(
  "/:id",
  adminOnly,
  validateRequest_default({ params: inventoryIdParamsSchema }),
  InventoryController.getInventoryById
);
router13.patch(
  "/:id",
  adminOnly,
  uploadTextOnly(),
  validateRequest_default({
    params: inventoryIdParamsSchema,
    body: updateInventorySchema
  }),
  InventoryController.updateInventory
);
router13.delete(
  "/:id",
  adminOnly,
  validateRequest_default({ params: inventoryIdParamsSchema }),
  InventoryController.deleteInventory
);
var inventoryRoutes = router13;

// src/modules/stockManagement/stockManagement.routes.ts
import { Router as Router14 } from "express";

// src/modules/stockManagement/stockManagement.controller.ts
import httpStatus32 from "http-status";

// src/modules/stockManagement/stockManagement.service.ts
import httpStatus31 from "http-status";

// src/modules/stockManagement/stockManagement.consts.ts
var STOCK_TRANSACTION_MAX_WAIT_MS = 1e4;
var STOCK_TRANSACTION_TIMEOUT_MS = 15e3;
var STOCK_OUT_REASONS = [
  "ORDER_FULFILLMENT",
  "DAMAGED",
  "LOST",
  "EXPIRED",
  "INTERNAL_USE",
  "OTHER"
];
var STOCK_MOVEMENT_TYPES = [
  "PURCHASE",
  "SALE",
  "RETURN",
  "RESTOCK",
  "ADJUSTMENT",
  "RESERVED",
  "RELEASED",
  "STOCK_IN",
  "STOCK_OUT",
  "TRANSFER_IN",
  "TRANSFER_OUT",
  "RESERVATION",
  "RESERVATION_RELEASE",
  "ORDER_DEDUCTION"
];
var stockOperationSortableFields = [
  "createdAt",
  "updatedAt",
  "status",
  "type"
];

// src/modules/stockManagement/stockManagement.service.ts
var operationInclude = {
  warehouse: { select: { id: true, name: true, code: true } },
  destinationWarehouse: { select: { id: true, name: true, code: true } },
  createdBy: { select: { id: true, name: true, email: true } },
  items: {
    include: {
      inventory: { include: { warehouse: true } },
      destinationInventory: { include: { warehouse: true } },
      variant: {
        select: {
          id: true,
          sku: true,
          product: { select: { id: true, name: true, slug: true } }
        }
      }
    }
  }
};
var movementInclude = {
  inventory: {
    include: {
      warehouse: { select: { id: true, name: true, code: true } },
      variant: {
        select: {
          id: true,
          sku: true,
          product: { select: { id: true, name: true, slug: true } }
        }
      }
    }
  },
  performedBy: { select: { id: true, name: true, email: true } }
};
var ensureManager = async (tx, userId) => {
  if (!userId)
    throw new appError_default(httpStatus31.UNAUTHORIZED, "Authentication is required.");
  const user = await tx.users.findFirst({
    where: { id: userId, isDeleted: false, status: "ACTIVE" },
    select: { id: true, role: true }
  });
  if (!user)
    throw new appError_default(httpStatus31.UNAUTHORIZED, "Active user not found.");
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus31.FORBIDDEN, "You cannot manage stock.");
  }
  return user.id;
};
var verifyOrderItems = async (tx, orderId, items) => {
  const existingOrder = await tx.orders.findUnique({
    where: { id: orderId },
    select: {
      id: true,
      status: true,
      updatedAt: true,
      items: { select: { variantId: true, quantity: true } }
    }
  });
  if (!existingOrder)
    throw new appError_default(httpStatus31.NOT_FOUND, "Order not found.");
  const lockedOrder = await tx.orders.updateMany({
    where: { id: orderId, updatedAt: existingOrder.updatedAt },
    data: { status: existingOrder.status }
  });
  if (lockedOrder.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Order changed concurrently. Please retry."
    );
  }
  if (existingOrder.status === "CANCELLED" || existingOrder.status === "FAILED") {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Stock cannot be processed for a cancelled or failed order."
    );
  }
  const orderQuantities = /* @__PURE__ */ new Map();
  const requestedQuantities = /* @__PURE__ */ new Map();
  for (const item of existingOrder.items) {
    orderQuantities.set(
      item.variantId,
      (orderQuantities.get(item.variantId) ?? 0) + item.quantity
    );
  }
  for (const item of items) {
    requestedQuantities.set(
      item.variantId,
      (requestedQuantities.get(item.variantId) ?? 0) + item.quantity
    );
  }
  if (orderQuantities.size !== requestedQuantities.size || [...orderQuantities].some(
    ([variantId, quantity2]) => requestedQuantities.get(variantId) !== quantity2
  )) {
    throw new appError_default(
      httpStatus31.BAD_REQUEST,
      "Stock item variants and quantities must match the order."
    );
  }
};
var lockOrderForOperation = async (tx, operationId) => {
  const operationRef = await tx.stockOperations.findUnique({
    where: { id: operationId },
    select: { orderId: true }
  });
  if (operationRef?.orderId) {
    const order = await tx.orders.findUnique({
      where: { id: operationRef.orderId },
      select: { id: true, status: true, updatedAt: true }
    });
    if (!order) throw new appError_default(httpStatus31.NOT_FOUND, "Order not found.");
    const locked = await tx.orders.updateMany({
      where: { id: order.id, updatedAt: order.updatedAt },
      data: { status: order.status }
    });
    if (locked.count !== 1) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Order changed concurrently. Please retry."
      );
    }
  }
};
var getWarehouseId = async (tx, requestedId) => {
  const warehouse = await tx.warehouses.findFirst({
    where: {
      isDeleted: false,
      ...requestedId ? { id: requestedId } : { isDefault: true }
    },
    select: { id: true, updatedAt: true }
  });
  if (!warehouse) {
    throw new appError_default(
      requestedId ? httpStatus31.NOT_FOUND : httpStatus31.INTERNAL_SERVER_ERROR,
      requestedId ? "Warehouse not found." : "The default warehouse is missing. Apply the inventory migration."
    );
  }
  const locked = await tx.warehouses.updateMany({
    where: {
      id: warehouse.id,
      updatedAt: warehouse.updatedAt,
      isDeleted: false
    },
    data: { isDeleted: false }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Warehouse changed concurrently. Please retry."
    );
  }
  return warehouse.id;
};
var lockVariant = async (tx, variantId) => {
  const row = await tx.productVariants.findFirst({
    where: { id: variantId, isDeleted: false },
    select: { id: true, productId: true, status: true, updatedAt: true }
  });
  if (!row)
    throw new appError_default(httpStatus31.NOT_FOUND, "Product variant not found.");
  const locked = await tx.productVariants.updateMany({
    where: {
      id: row.id,
      isDeleted: false,
      updatedAt: row.updatedAt
    },
    data: { status: row.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Product variant changed concurrently. Please retry."
    );
  }
  const product = await tx.products.findFirst({
    where: { id: row.productId, isDeleted: false },
    select: { id: true }
  });
  if (!product) throw new appError_default(httpStatus31.NOT_FOUND, "Product not found.");
};
var ensureInventory = async (tx, variantId, warehouseId, reorderLevel) => {
  const warehouse = await tx.warehouses.findFirst({
    where: { id: warehouseId, isDeleted: false },
    select: { id: true }
  });
  if (!warehouse)
    throw new appError_default(httpStatus31.NOT_FOUND, "Warehouse not found.");
  const variant = await tx.productVariants.findFirst({
    where: { id: variantId, isDeleted: false },
    select: { lowStockThreshold: true }
  });
  if (!variant)
    throw new appError_default(httpStatus31.NOT_FOUND, "Product variant not found.");
  const existing = await tx.inventories.findUnique({
    where: { variantId_warehouseId: { variantId, warehouseId } },
    select: { id: true, isDeleted: true }
  });
  if (existing?.isDeleted) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory for this variant and warehouse was deleted."
    );
  }
  if (!existing) {
    await tx.inventories.create({
      data: {
        variantId,
        warehouseId,
        quantityOnHand: 0,
        quantityReserved: 0,
        reOrderLevel: reorderLevel ?? variant.lowStockThreshold
      }
    });
  }
  const inventory = await tx.inventories.findUnique({
    where: { variantId_warehouseId: { variantId, warehouseId } },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true
    }
  });
  if (!inventory || inventory.isDeleted) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory could not be initialized."
    );
  }
  return inventory;
};
var lockInventory = async (tx, inventoryId) => {
  const existing = await tx.inventories.findFirst({
    where: { id: inventoryId, isDeleted: false },
    select: { id: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus31.NOT_FOUND, "Inventory not found.");
  }
  const locked = await tx.inventories.updateMany({
    where: {
      id: inventoryId,
      isDeleted: false,
      updatedAt: existing.updatedAt
    },
    data: { isDeleted: false }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory changed concurrently. Please retry."
    );
  }
  const row = await tx.inventories.findUnique({ where: { id: inventoryId } });
  if (!row || row.isDeleted)
    throw new appError_default(httpStatus31.NOT_FOUND, "Inventory not found.");
  return row;
};
var lockOperation = async (tx, operationId) => {
  const existing = await tx.stockOperations.findFirst({
    where: { id: operationId, isDeleted: false },
    select: { id: true, status: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus31.NOT_FOUND, "Stock operation not found.");
  }
  const locked = await tx.stockOperations.updateMany({
    where: {
      id: operationId,
      isDeleted: false,
      updatedAt: existing.updatedAt
    },
    data: { status: existing.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Stock operation changed concurrently. Please retry."
    );
  }
  const operation = await tx.stockOperations.findUnique({
    where: { id: operationId },
    include: { items: { orderBy: { variantId: "asc" } } }
  });
  if (!operation || operation.isDeleted) {
    throw new appError_default(httpStatus31.NOT_FOUND, "Stock operation not found.");
  }
  return operation;
};
var syncVariantMirror = async (tx, variantId) => {
  const aggregate = await tx.inventories.aggregate({
    where: { variantId, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true }
  });
  await tx.productVariants.update({
    where: { id: variantId },
    data: {
      stock: aggregate._sum.quantityOnHand ?? 0,
      reservedStock: aggregate._sum.quantityReserved ?? 0
    }
  });
};
var applyInventoryChange = async (tx, input) => {
  const inventory = await lockInventory(tx, input.inventoryId);
  const previousQuantity = inventory.quantityOnHand;
  const previousReserved = inventory.quantityReserved;
  let newQuantity = previousQuantity;
  let newReserved = previousReserved;
  switch (input.mode) {
    case "increase":
      newQuantity += input.quantity;
      break;
    case "decrease":
      if (previousQuantity - previousReserved < input.quantity) {
        throw new appError_default(
          httpStatus31.CONFLICT,
          `Insufficient available stock. Available: ${previousQuantity - previousReserved}.`
        );
      }
      newQuantity -= input.quantity;
      break;
    case "reserve":
      if (previousQuantity - previousReserved < input.quantity) {
        throw new appError_default(
          httpStatus31.CONFLICT,
          `Insufficient available stock. Available: ${previousQuantity - previousReserved}.`
        );
      }
      newReserved += input.quantity;
      break;
    case "release":
      if (previousReserved < input.quantity) {
        throw new appError_default(
          httpStatus31.CONFLICT,
          "Reserved quantity is inconsistent."
        );
      }
      newReserved -= input.quantity;
      break;
    case "deductReserved":
      if (previousReserved < input.quantity || previousQuantity < input.quantity) {
        throw new appError_default(
          httpStatus31.CONFLICT,
          "Reserved quantity is inconsistent."
        );
      }
      newQuantity -= input.quantity;
      newReserved -= input.quantity;
      break;
  }
  if (newQuantity < 0 || newReserved < 0 || newReserved > newQuantity) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Stock operation would violate inventory constraints."
    );
  }
  const inventoryUpdate = await tx.inventories.updateMany({
    where: {
      id: inventory.id,
      isDeleted: false,
      quantityOnHand: previousQuantity,
      quantityReserved: previousReserved
    },
    data: {
      quantityOnHand: newQuantity,
      quantityReserved: newReserved
    }
  });
  if (inventoryUpdate.count !== 1) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory changed concurrently. Please retry the order."
    );
  }
  await tx.stockManagements.create({
    data: {
      inventoryId: inventory.id,
      operationId: input.operationId,
      ...input.orderId && { orderId: input.orderId },
      ...input.performedById && { performedById: input.performedById },
      type: input.movementType,
      quantity: input.quantity,
      stockBefore: previousQuantity,
      stockAfter: newQuantity,
      reservedBefore: previousReserved,
      reservedAfter: newReserved,
      note: input.reason.slice(0, 255),
      reason: input.reason.slice(0, 255),
      referenceId: input.operationId,
      referenceType: "StockOperation",
      idempotencyKey: `${input.operationId}:${input.idempotencySuffix}`
    }
  });
  await syncVariantMirror(tx, inventory.variantId);
  return {
    previousQuantity,
    resultingQuantity: newQuantity,
    previousReserved,
    resultingReserved: newReserved,
    inventory
  };
};
var createOperation = async (tx, input) => tx.stockOperations.create({
  data: {
    type: input.type,
    status: input.status,
    warehouseId: input.warehouseId,
    ...input.destinationWarehouseId && {
      destinationWarehouseId: input.destinationWarehouseId
    },
    ...input.orderId && { orderId: input.orderId },
    ...input.supplier !== void 0 && { supplier: input.supplier },
    ...input.reference !== void 0 && { reference: input.reference },
    ...input.reason !== void 0 && { reason: input.reason },
    ...input.note !== void 0 && { note: input.note },
    ...input.idempotencyKey && { idempotencyKey: input.idempotencyKey },
    ...input.createdById && { createdById: input.createdById }
  }
});
var createReservationInTransaction = async (tx, input) => {
  if (input.orderId) {
    await verifyOrderItems(tx, input.orderId, input.items);
    const orderOperations = await tx.stockOperations.findMany({
      where: {
        orderId: input.orderId,
        type: { in: ["RESERVATION", "STOCK_OUT"] }
      },
      select: { id: true, type: true, status: true }
    });
    const existing = orderOperations.find(
      (operation2) => operation2.type === "RESERVATION"
    );
    if (existing) {
      if (existing.status === "RESERVED") return existing.id;
      throw new appError_default(
        httpStatus31.CONFLICT,
        "This order already has a processed reservation."
      );
    }
    const completedStockOut = orderOperations.find(
      (operation2) => operation2.type === "STOCK_OUT" && operation2.status === "COMPLETED"
    );
    if (completedStockOut) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "This order already has a completed stock-out operation."
      );
    }
  }
  const warehouseId = await getWarehouseId(tx, input.warehouseId);
  const operation = await createOperation(tx, {
    type: "RESERVATION",
    status: "RESERVED",
    warehouseId,
    ...input.orderId && { orderId: input.orderId },
    idempotencyKey: input.idempotencyKey,
    reason: "Order stock reservation",
    ...input.note !== void 0 && { note: input.note },
    ...input.createdById && { createdById: input.createdById }
  });
  const sortedItems = [...input.items].sort(
    (a, b) => a.variantId.localeCompare(b.variantId)
  );
  const variantIds = sortedItems.map((item) => item.variantId);
  const variantLocks = await tx.productVariants.updateMany({
    where: { id: { in: variantIds }, isDeleted: false },
    data: { updatedAt: /* @__PURE__ */ new Date() }
  });
  if (variantLocks.count !== variantIds.length) {
    throw new appError_default(
      httpStatus31.NOT_FOUND,
      "One or more product variants were not found."
    );
  }
  const variants = await tx.productVariants.findMany({
    where: { id: { in: variantIds }, isDeleted: false },
    select: {
      id: true,
      lowStockThreshold: true,
      product: { select: { isDeleted: true } }
    }
  });
  if (variants.length !== variantIds.length || variants.some((variant) => variant.product.isDeleted)) {
    throw new appError_default(
      httpStatus31.NOT_FOUND,
      "One or more products or variants were not found."
    );
  }
  const inventoryRows = await tx.inventories.findMany({
    where: { variantId: { in: variantIds }, warehouseId },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true
    }
  });
  if (inventoryRows.some((inventory) => inventory.isDeleted)) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory for a requested variant and warehouse was deleted."
    );
  }
  const inventoryByVariant = new Map(
    inventoryRows.map((inventory) => [inventory.variantId, inventory])
  );
  const variantById = new Map(variants.map((variant) => [variant.id, variant]));
  const missingVariants = variantIds.filter(
    (variantId) => !inventoryByVariant.has(variantId)
  );
  if (missingVariants.length) {
    await tx.inventories.createMany({
      data: missingVariants.map((variantId) => {
        const variant = variantById.get(variantId);
        if (!variant) {
          throw new appError_default(
            httpStatus31.NOT_FOUND,
            "Product variant was not found."
          );
        }
        return {
          variantId,
          warehouseId,
          quantityOnHand: 0,
          quantityReserved: 0,
          reOrderLevel: variant.lowStockThreshold
        };
      }),
      skipDuplicates: true
    });
  }
  const inventories = await tx.inventories.findMany({
    where: {
      variantId: { in: variantIds },
      warehouseId,
      isDeleted: false
    },
    select: {
      id: true,
      variantId: true,
      warehouseId: true,
      quantityOnHand: true,
      quantityReserved: true,
      reOrderLevel: true,
      isDeleted: true
    }
  });
  if (inventories.length !== variantIds.length) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Inventory could not be initialized for every variant."
    );
  }
  const inventoryByVariantId = new Map(
    inventories.map((inventory) => [inventory.variantId, inventory])
  );
  const reservationRows = sortedItems.map((item) => {
    const inventory = inventoryByVariantId.get(item.variantId);
    if (!inventory) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Inventory could not be initialized for a product variant."
      );
    }
    if (inventory.quantityOnHand - inventory.quantityReserved < item.quantity) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        `Insufficient available stock. Available: ${inventory.quantityOnHand - inventory.quantityReserved}.`
      );
    }
    return { item, inventory };
  });
  await tx.stockOperationItems.createMany({
    data: reservationRows.map(({ item, inventory }) => ({
      operationId: operation.id,
      inventoryId: inventory.id,
      variantId: item.variantId,
      quantity: item.quantity
    }))
  });
  for (const { item, inventory } of reservationRows) {
    const updated = await tx.inventories.updateMany({
      where: {
        id: inventory.id,
        isDeleted: false,
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: inventory.quantityReserved
      },
      data: { quantityReserved: { increment: item.quantity } }
    });
    if (updated.count !== 1) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Inventory changed concurrently. Please retry the order."
      );
    }
  }
  await tx.stockManagements.createMany({
    data: reservationRows.map(({ item, inventory }) => ({
      inventoryId: inventory.id,
      operationId: operation.id,
      ...input.orderId && { orderId: input.orderId },
      ...input.createdById && { performedById: input.createdById },
      type: "RESERVATION",
      quantity: item.quantity,
      stockBefore: inventory.quantityOnHand,
      stockAfter: inventory.quantityOnHand,
      reservedBefore: inventory.quantityReserved,
      reservedAfter: inventory.quantityReserved + item.quantity,
      note: "Order stock reservation",
      reason: "Order stock reservation",
      referenceId: operation.id,
      referenceType: "StockOperation",
      idempotencyKey: `${operation.id}:${item.variantId}:reservation`
    }))
  });
  const inventoryTotals = await tx.inventories.groupBy({
    by: ["variantId"],
    where: { variantId: { in: variantIds }, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true }
  });
  for (const total of inventoryTotals) {
    await tx.productVariants.update({
      where: { id: total.variantId },
      data: {
        stock: total._sum.quantityOnHand ?? 0,
        reservedStock: total._sum.quantityReserved ?? 0
      }
    });
  }
  return operation.id;
};
var reserveOrderStockInTransaction = async (tx, input) => createReservationInTransaction(tx, {
  orderId: input.orderId,
  ...input.performedById && { createdById: input.performedById },
  items: input.items,
  idempotencyKey: `order-reservation:${input.orderId}`
});
var getOperationById = async (id, expectedType) => {
  const operation = await prisma.stockOperations.findFirst({
    where: {
      id,
      isDeleted: false,
      ...expectedType && { type: expectedType }
    },
    include: operationInclude
  });
  if (!operation)
    throw new appError_default(httpStatus31.NOT_FOUND, "Stock operation not found.");
  return operation;
};
var listOperations = async (type, query) => {
  const page = query.page;
  const limit = query.limit;
  const where = {
    type,
    isDeleted: false,
    ...query.status && { status: query.status },
    ...query.warehouseId && { warehouseId: query.warehouseId },
    ...query.variantId && { items: { some: { variantId: query.variantId } } },
    ...query.searchTerm && {
      OR: [
        { supplier: { contains: query.searchTerm, mode: "insensitive" } },
        { reference: { contains: query.searchTerm, mode: "insensitive" } },
        { reason: { contains: query.searchTerm, mode: "insensitive" } },
        {
          items: {
            some: {
              variant: {
                sku: { contains: query.searchTerm, mode: "insensitive" }
              }
            }
          }
        },
        {
          items: {
            some: {
              variant: {
                product: {
                  name: { contains: query.searchTerm, mode: "insensitive" }
                }
              }
            }
          }
        }
      ]
    },
    ...query.createdAtFrom || query.createdAtTo ? {
      createdAt: {
        ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
        ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
      }
    } : {}
  };
  const [result, total] = await Promise.all([
    prisma.stockOperations.findMany({
      where,
      include: operationInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.stockOperations.count({ where })
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};
var duplicateOperation = async (idempotencyKey) => {
  if (!idempotencyKey) return null;
  return prisma.stockOperations.findFirst({
    where: { idempotencyKey },
    include: operationInclude
  });
};
var createStockInOnDB = async (userId, payload) => {
  const idempotencyKey = payload.idempotencyKey ?? (payload.reference ? `stock-in:${payload.reference}` : void 0);
  if (idempotencyKey) {
    const existing = await duplicateOperation(idempotencyKey);
    if (existing) {
      if (existing.type === "STOCK_IN") return existing;
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Idempotency key was used by another operation."
      );
    }
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      const operation = await createOperation(tx, {
        type: "STOCK_IN",
        status: "COMPLETED",
        warehouseId,
        ...payload.supplier !== void 0 && { supplier: payload.supplier },
        ...payload.reference !== void 0 && {
          reference: payload.reference
        },
        reason: "Stock received",
        ...payload.note !== void 0 && { note: payload.note },
        ...idempotencyKey && { idempotencyKey },
        createdById
      });
      for (const item of [...payload.items].sort(
        (a, b) => a.variantId.localeCompare(b.variantId)
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity,
            ...item.unitCost !== void 0 && { unitCost: item.unitCost }
          }
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          ...operation.orderId && { orderId: operation.orderId },
          quantity: item.quantity,
          movementType: "STOCK_IN",
          reason: payload.note ?? "Stock received",
          idempotencySuffix: `${item.variantId}:in`,
          mode: "increase"
        });
      }
      return operation.id;
    });
    return getOperationById(result, "STOCK_IN");
  } catch (error) {
    if (idempotencyKey && error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      const duplicate = await duplicateOperation(idempotencyKey);
      if (duplicate?.type === "STOCK_IN") return duplicate;
    }
    throw error;
  }
};
var createStockOutOnDB = async (userId, payload) => {
  const existingForOrder = payload.orderId ? await prisma.stockOperations.findFirst({
    where: { type: "STOCK_OUT", orderId: payload.orderId },
    include: operationInclude
  }) : null;
  if (existingForOrder) return existingForOrder;
  const idempotencyKey = payload.idempotencyKey ?? (payload.orderId ? `order-stock-out:${payload.orderId}` : void 0);
  const existing = await duplicateOperation(idempotencyKey);
  if (existing) {
    if (existing.type === "STOCK_OUT") return existing;
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Idempotency key was used by another operation."
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      if (payload.orderId) {
        await verifyOrderItems(tx, payload.orderId, payload.items);
        const orderReservation = await tx.stockOperations.findFirst({
          where: {
            orderId: payload.orderId,
            type: "RESERVATION",
            status: { in: ["RESERVED", "COMPLETED"] }
          },
          select: { id: true, status: true }
        });
        if (orderReservation?.status === "COMPLETED") {
          throw new appError_default(
            httpStatus31.CONFLICT,
            "This order was already deducted through its confirmed reservation."
          );
        }
        if (orderReservation?.status === "RESERVED") {
          throw new appError_default(
            httpStatus31.CONFLICT,
            "Confirm or release this order's reservation before creating a stock-out."
          );
        }
      }
      const operation = await createOperation(tx, {
        type: "STOCK_OUT",
        status: "COMPLETED",
        warehouseId,
        reason: payload.reason,
        ...payload.reference !== void 0 && {
          reference: payload.reference
        },
        ...payload.orderId !== void 0 && { orderId: payload.orderId },
        ...idempotencyKey && { idempotencyKey },
        ...payload.note !== void 0 && { note: payload.note },
        createdById
      });
      for (const item of [...payload.items].sort(
        (a, b) => a.variantId.localeCompare(b.variantId)
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity
          }
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          ...operation.orderId && { orderId: operation.orderId },
          quantity: item.quantity,
          movementType: payload.reason === "ORDER_FULFILLMENT" ? "ORDER_DEDUCTION" : "STOCK_OUT",
          reason: payload.reason,
          idempotencySuffix: `${item.variantId}:out`,
          mode: "decrease"
        });
      }
      return operation.id;
    });
    return getOperationById(result, "STOCK_OUT");
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      const duplicate = (idempotencyKey ? await duplicateOperation(idempotencyKey) : null) ?? (payload.orderId ? await prisma.stockOperations.findFirst({
        where: { type: "STOCK_OUT", orderId: payload.orderId },
        include: operationInclude
      }) : null);
      if (duplicate?.type === "STOCK_OUT") return duplicate;
    }
    throw error;
  }
};
var createAdjustmentOnDB = async (userId, payload) => {
  const existing = await duplicateOperation(payload.idempotencyKey);
  if (existing) {
    if (existing.type === "ADJUSTMENT") return existing;
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Idempotency key was used by another operation."
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const warehouseId = await getWarehouseId(tx, payload.warehouseId);
      const operation = await createOperation(tx, {
        type: "ADJUSTMENT",
        status: "COMPLETED",
        warehouseId,
        reason: payload.reason,
        ...payload.note !== void 0 && { note: payload.note },
        ...payload.idempotencyKey && {
          idempotencyKey: payload.idempotencyKey
        },
        createdById
      });
      for (const item of [...payload.items].sort(
        (a, b) => a.variantId.localeCompare(b.variantId)
      )) {
        await lockVariant(tx, item.variantId);
        const inventory = await ensureInventory(
          tx,
          item.variantId,
          warehouseId
        );
        const current = await lockInventory(tx, inventory.id);
        const resultingQuantity = item.adjustmentType === "INCREASE" ? current.quantityOnHand + item.quantity : item.adjustmentType === "DECREASE" ? current.quantityOnHand - item.quantity : item.quantity;
        if (resultingQuantity < current.quantityReserved) {
          throw new appError_default(
            httpStatus31.CONFLICT,
            "Adjustment cannot reduce stock below reserved quantity."
          );
        }
        if (resultingQuantity < 0) {
          throw new appError_default(
            httpStatus31.CONFLICT,
            "Adjustment cannot result in negative stock."
          );
        }
        const delta = resultingQuantity - current.quantityOnHand;
        if (delta === 0) {
          throw new appError_default(
            httpStatus31.BAD_REQUEST,
            "Adjustment must change physical stock."
          );
        }
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: inventory.id,
            variantId: item.variantId,
            quantity: item.quantity,
            adjustmentType: item.adjustmentType,
            previousQuantity: current.quantityOnHand,
            adjustedQuantity: item.quantity,
            resultingQuantity
          }
        });
        await applyInventoryChange(tx, {
          inventoryId: inventory.id,
          performedById: createdById,
          operationId: operation.id,
          quantity: Math.abs(delta),
          movementType: "ADJUSTMENT",
          reason: payload.reason,
          idempotencySuffix: `${item.variantId}:adjustment`,
          mode: delta > 0 ? "increase" : "decrease"
        });
      }
      return operation.id;
    });
    return getOperationById(result, "ADJUSTMENT");
  } catch (error) {
    if (payload.idempotencyKey && error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      const duplicate = await duplicateOperation(payload.idempotencyKey);
      if (duplicate?.type === "ADJUSTMENT") return duplicate;
    }
    throw error;
  }
};
var createTransferOnDB = async (userId, payload) => {
  const existing = await duplicateOperation(payload.idempotencyKey);
  if (existing) {
    if (existing.type === "TRANSFER") return existing;
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Idempotency key was used by another operation."
    );
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      const sourceWarehouseId = await getWarehouseId(
        tx,
        payload.sourceWarehouseId
      );
      const destinationWarehouseId = await getWarehouseId(
        tx,
        payload.destinationWarehouseId
      );
      if (sourceWarehouseId === destinationWarehouseId) {
        throw new appError_default(
          httpStatus31.BAD_REQUEST,
          "Source and destination warehouses must differ."
        );
      }
      const operation = await createOperation(tx, {
        type: "TRANSFER",
        status: "PENDING",
        warehouseId: sourceWarehouseId,
        destinationWarehouseId,
        reason: payload.reason,
        ...payload.reference !== void 0 && {
          reference: payload.reference
        },
        ...payload.note !== void 0 && { note: payload.note },
        ...payload.idempotencyKey && {
          idempotencyKey: payload.idempotencyKey
        },
        createdById
      });
      for (const item of [...payload.items].sort(
        (a, b) => a.variantId.localeCompare(b.variantId)
      )) {
        await lockVariant(tx, item.variantId);
        const source = await ensureInventory(
          tx,
          item.variantId,
          sourceWarehouseId
        );
        const available = source.quantityOnHand - source.quantityReserved;
        if (available < item.quantity) {
          throw new appError_default(
            httpStatus31.CONFLICT,
            `Insufficient source stock for variant ${item.variantId}.`
          );
        }
        const destination = await ensureInventory(
          tx,
          item.variantId,
          destinationWarehouseId,
          source.reOrderLevel
        );
        await tx.stockOperationItems.create({
          data: {
            operationId: operation.id,
            inventoryId: source.id,
            destinationInventoryId: destination.id,
            variantId: item.variantId,
            quantity: item.quantity
          }
        });
      }
      return operation.id;
    });
    return getOperationById(result, "TRANSFER");
  } catch (error) {
    if (payload.idempotencyKey && error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      const duplicate = await duplicateOperation(payload.idempotencyKey);
      if (duplicate?.type === "TRANSFER") return duplicate;
    }
    throw error;
  }
};
var changeTransferStatus = async (userId, id, payload) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    const operation = await lockOperation(tx, id);
    if (operation.type !== "TRANSFER") {
      throw new appError_default(
        httpStatus31.BAD_REQUEST,
        "This record is not a stock transfer."
      );
    }
    const currentStatus = operation.status;
    if (currentStatus === payload.status) return;
    const isAllowed = currentStatus === "PENDING" && ["APPROVED", "CANCELLED"].includes(payload.status) || currentStatus === "APPROVED" && ["IN_TRANSIT", "CANCELLED"].includes(payload.status) || currentStatus === "IN_TRANSIT" && ["COMPLETED", "CANCELLED"].includes(payload.status);
    if (!isAllowed) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        `Cannot change transfer status from ${currentStatus} to ${payload.status}.`
      );
    }
    if (payload.status === "IN_TRANSIT" || payload.status === "CANCELLED" && currentStatus === "IN_TRANSIT") {
      for (const item of operation.items) {
        await lockVariant(tx, item.variantId);
        await applyInventoryChange(tx, {
          inventoryId: item.inventoryId,
          performedById,
          operationId: operation.id,
          ...operation.orderId && { orderId: operation.orderId },
          quantity: item.quantity,
          movementType: payload.status === "IN_TRANSIT" ? "TRANSFER_OUT" : "TRANSFER_IN",
          reason: payload.status === "IN_TRANSIT" ? operation.reason ?? "Transfer dispatched" : "Transfer cancelled; source stock restored",
          idempotencySuffix: `${item.variantId}:transfer:${payload.status}`,
          mode: payload.status === "IN_TRANSIT" ? "decrease" : "increase"
        });
      }
    }
    if (payload.status === "COMPLETED") {
      for (const item of operation.items) {
        await lockVariant(tx, item.variantId);
        if (!item.destinationInventoryId) {
          throw new appError_default(
            httpStatus31.INTERNAL_SERVER_ERROR,
            "Transfer destination inventory is missing."
          );
        }
        await applyInventoryChange(tx, {
          inventoryId: item.destinationInventoryId,
          performedById,
          operationId: operation.id,
          quantity: item.quantity,
          movementType: "TRANSFER_IN",
          reason: operation.reason ?? "Transfer completed",
          idempotencySuffix: `${item.variantId}:transfer:completed`,
          mode: "increase"
        });
      }
    }
    await tx.stockOperations.update({
      where: { id: operation.id },
      data: { status: payload.status }
    });
  });
  return getOperationById(id, "TRANSFER");
};
var createReservationOnDB = async (userId, payload) => {
  const idempotencyKey = payload.idempotencyKey ?? (payload.orderId ? `order-reservation:${payload.orderId}` : void 0);
  if (!idempotencyKey) {
    throw new appError_default(httpStatus31.BAD_REQUEST, "Idempotency key is required.");
  }
  const existingForOrder = payload.orderId ? await prisma.stockOperations.findFirst({
    where: {
      type: "RESERVATION",
      orderId: payload.orderId
    },
    include: operationInclude
  }) : null;
  if (existingForOrder) return existingForOrder;
  const existing = await duplicateOperation(idempotencyKey);
  if (existing) {
    if (existing.type !== "RESERVATION") {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Idempotency key was used by another operation."
      );
    }
    return existing;
  }
  try {
    const result = await prisma.$transaction(async (tx) => {
      const createdById = await ensureManager(tx, userId);
      return createReservationInTransaction(tx, {
        createdById,
        items: payload.items,
        idempotencyKey,
        ...payload.orderId && { orderId: payload.orderId },
        ...payload.warehouseId && { warehouseId: payload.warehouseId },
        ...payload.note !== void 0 && { note: payload.note }
      });
    }, {
      maxWait: STOCK_TRANSACTION_MAX_WAIT_MS,
      timeout: STOCK_TRANSACTION_TIMEOUT_MS
    });
    return getOperationById(result, "RESERVATION");
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      const duplicate = await duplicateOperation(idempotencyKey) ?? (payload.orderId ? await prisma.stockOperations.findFirst({
        where: {
          type: "RESERVATION",
          orderId: payload.orderId
        },
        include: operationInclude
      }) : null);
      if (duplicate?.type === "RESERVATION") return duplicate;
    }
    throw error;
  }
};
var transitionReservationInTransaction = async (tx, id, performedById, transition) => {
  await lockOrderForOperation(tx, id);
  const operation = await lockOperation(tx, id);
  if (operation.type !== "RESERVATION") {
    throw new appError_default(
      httpStatus31.BAD_REQUEST,
      "This record is not a reservation."
    );
  }
  if (operation.status === transition) return;
  if (operation.status !== "RESERVED") {
    throw new appError_default(
      httpStatus31.CONFLICT,
      `Cannot ${transition === "RELEASED" ? "release" : "confirm"} a ${operation.status.toLowerCase()} reservation.`
    );
  }
  const variantIds = [
    ...new Set(operation.items.map((item) => item.variantId))
  ].sort();
  const variantLocks = await tx.productVariants.updateMany({
    where: { id: { in: variantIds }, isDeleted: false },
    data: { updatedAt: /* @__PURE__ */ new Date() }
  });
  if (variantLocks.count !== variantIds.length) {
    throw new appError_default(
      httpStatus31.NOT_FOUND,
      "One or more product variants were not found."
    );
  }
  const variants = await tx.productVariants.findMany({
    where: { id: { in: variantIds }, isDeleted: false },
    select: {
      id: true,
      product: { select: { isDeleted: true } }
    }
  });
  if (variants.length !== variantIds.length || variants.some((variant) => variant.product.isDeleted)) {
    throw new appError_default(
      httpStatus31.NOT_FOUND,
      "One or more products or variants were not found."
    );
  }
  const inventoryIds = [
    ...new Set(operation.items.map((item) => item.inventoryId))
  ];
  const inventories = await tx.inventories.findMany({
    where: { id: { in: inventoryIds }, isDeleted: false },
    select: {
      id: true,
      variantId: true,
      quantityOnHand: true,
      quantityReserved: true
    }
  });
  if (inventories.length !== inventoryIds.length) {
    throw new appError_default(
      httpStatus31.NOT_FOUND,
      "One or more reservation inventories were not found."
    );
  }
  const inventoryById = new Map(
    inventories.map((inventory) => [inventory.id, inventory])
  );
  const movements = [];
  for (const item of operation.items) {
    const inventory = inventoryById.get(item.inventoryId);
    if (!inventory) {
      throw new appError_default(
        httpStatus31.NOT_FOUND,
        "Reservation inventory was not found."
      );
    }
    if (inventory.variantId !== item.variantId || inventory.quantityReserved < item.quantity || transition === "COMPLETED" && inventory.quantityOnHand < item.quantity) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Reserved inventory is inconsistent."
      );
    }
    const updated = transition === "RELEASED" ? await tx.inventories.updateMany({
      where: {
        id: inventory.id,
        isDeleted: false,
        quantityOnHand: inventory.quantityOnHand,
        quantityReserved: {
          equals: inventory.quantityReserved,
          gte: item.quantity
        }
      },
      data: { quantityReserved: { decrement: item.quantity } }
    }) : await tx.inventories.updateMany({
      where: {
        id: inventory.id,
        isDeleted: false,
        quantityOnHand: {
          equals: inventory.quantityOnHand,
          gte: item.quantity
        },
        quantityReserved: {
          equals: inventory.quantityReserved,
          gte: item.quantity
        }
      },
      data: {
        quantityOnHand: { decrement: item.quantity },
        quantityReserved: { decrement: item.quantity }
      }
    });
    if (updated.count !== 1) {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Inventory changed concurrently. Please retry the order transition."
      );
    }
    const newQuantity = transition === "COMPLETED" ? inventory.quantityOnHand - item.quantity : inventory.quantityOnHand;
    const newReserved = inventory.quantityReserved - item.quantity;
    movements.push({
      inventoryId: inventory.id,
      operationId: operation.id,
      ...operation.orderId && { orderId: operation.orderId },
      performedById,
      type: transition === "RELEASED" ? "RESERVATION_RELEASE" : "ORDER_DEDUCTION",
      quantity: item.quantity,
      stockBefore: inventory.quantityOnHand,
      stockAfter: newQuantity,
      reservedBefore: inventory.quantityReserved,
      reservedAfter: newReserved,
      note: transition === "RELEASED" ? "Reservation released" : "Order confirmed for fulfillment",
      reason: transition === "RELEASED" ? "Reservation released" : "Order confirmed for fulfillment",
      referenceId: operation.id,
      referenceType: "StockOperation",
      idempotencyKey: `${operation.id}:${item.variantId}:reservation:${transition.toLowerCase()}`
    });
  }
  if (movements.length) {
    await tx.stockManagements.createMany({ data: movements });
  }
  const inventoryTotals = await tx.inventories.groupBy({
    by: ["variantId"],
    where: { variantId: { in: variantIds }, isDeleted: false },
    _sum: { quantityOnHand: true, quantityReserved: true }
  });
  for (const total of inventoryTotals) {
    await tx.productVariants.update({
      where: { id: total.variantId },
      data: {
        stock: total._sum.quantityOnHand ?? 0,
        reservedStock: total._sum.quantityReserved ?? 0
      }
    });
  }
  await tx.stockOperations.update({
    where: { id: operation.id },
    data: { status: transition }
  });
};
var transitionOrderReservationInTransaction = async (tx, input) => {
  const operation = await tx.stockOperations.findFirst({
    where: { orderId: input.orderId, type: "RESERVATION" },
    select: { id: true }
  });
  if (!operation) {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "The order does not have a stock reservation."
    );
  }
  await transitionReservationInTransaction(
    tx,
    operation.id,
    input.performedById,
    input.transition
  );
};
var transitionReservation = async (userId, id, transition) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    await transitionReservationInTransaction(tx, id, performedById, transition);
  }, {
    maxWait: STOCK_TRANSACTION_MAX_WAIT_MS,
    timeout: STOCK_TRANSACTION_TIMEOUT_MS
  });
  return getOperationById(id, "RESERVATION");
};
var updateOperationMetadata = async (userId, id, expectedType, payload) => {
  await prisma.$transaction(async (tx) => {
    await ensureManager(tx, userId);
    const operation = await lockOperation(tx, id);
    if (operation.type !== expectedType) {
      throw new appError_default(httpStatus31.NOT_FOUND, "Stock operation not found.");
    }
    if (payload.reason === null && expectedType !== "STOCK_IN") {
      throw new appError_default(
        httpStatus31.BAD_REQUEST,
        `${expectedType === "STOCK_OUT" ? "Stock-out" : expectedType.toLowerCase()} reason is required.`
      );
    }
    if (operation.status === "CANCELLED" || operation.status === "RELEASED") {
      throw new appError_default(
        httpStatus31.CONFLICT,
        "A cancelled operation cannot be edited."
      );
    }
    await tx.stockOperations.update({
      where: { id },
      data: {
        ...payload.supplier !== void 0 && { supplier: payload.supplier },
        ...payload.reference !== void 0 && {
          reference: payload.reference
        },
        ...payload.reason !== void 0 && { reason: payload.reason },
        ...payload.note !== void 0 && { note: payload.note }
      }
    });
  });
  return getOperationById(id, expectedType);
};
var reverseProcessedOperation = async (tx, operation, performedById) => {
  if (operation.status !== "COMPLETED") {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "Only completed stock operations can be reversed."
    );
  }
  if (operation.type === "STOCK_IN" || operation.type === "STOCK_OUT") {
    for (const item of operation.items) {
      await lockVariant(tx, item.variantId);
      await applyInventoryChange(tx, {
        inventoryId: item.inventoryId,
        performedById,
        operationId: operation.id,
        ...operation.orderId && { orderId: operation.orderId },
        quantity: item.quantity,
        movementType: operation.type === "STOCK_IN" ? "STOCK_OUT" : "STOCK_IN",
        reason: `Reversal of ${operation.type.toLowerCase()} ${operation.id}`,
        idempotencySuffix: `${item.variantId}:reversal`,
        mode: operation.type === "STOCK_IN" ? "decrease" : "increase"
      });
    }
  } else if (operation.type === "ADJUSTMENT") {
    for (const item of operation.items) {
      await lockVariant(tx, item.variantId);
      if (item.previousQuantity === null || item.resultingQuantity === null) {
        throw new appError_default(
          httpStatus31.CONFLICT,
          "Adjustment audit data is incomplete."
        );
      }
      const signedDelta = item.resultingQuantity - item.previousQuantity;
      if (signedDelta === 0) continue;
      await applyInventoryChange(tx, {
        inventoryId: item.inventoryId,
        performedById,
        operationId: operation.id,
        quantity: Math.abs(signedDelta),
        movementType: "ADJUSTMENT",
        reason: `Reversal of adjustment ${operation.id}`,
        idempotencySuffix: `${item.variantId}:reversal`,
        mode: signedDelta > 0 ? "decrease" : "increase"
      });
    }
  } else {
    throw new appError_default(
      httpStatus31.CONFLICT,
      "This operation must be reversed using its dedicated action."
    );
  }
  await tx.stockOperations.update({
    where: { id: operation.id },
    data: { status: "CANCELLED" }
  });
};
var cancelOperation = async (userId, id, expectedType) => {
  await prisma.$transaction(async (tx) => {
    const performedById = await ensureManager(tx, userId);
    await lockOrderForOperation(tx, id);
    const operation = await lockOperation(tx, id);
    if (operation.type !== expectedType) {
      throw new appError_default(httpStatus31.NOT_FOUND, "Stock operation not found.");
    }
    if (operation.status === "CANCELLED") return;
    if (operation.type === "TRANSFER") {
      if (operation.status === "IN_TRANSIT") {
        for (const item of operation.items) {
          await lockVariant(tx, item.variantId);
          await applyInventoryChange(tx, {
            inventoryId: item.inventoryId,
            performedById,
            operationId: operation.id,
            ...operation.orderId && { orderId: operation.orderId },
            quantity: item.quantity,
            movementType: "TRANSFER_IN",
            reason: "Transfer cancelled; source stock restored",
            idempotencySuffix: `${item.variantId}:transfer:cancelled`,
            mode: "increase"
          });
        }
      } else if (operation.status !== "PENDING" && operation.status !== "APPROVED") {
        throw new appError_default(
          httpStatus31.CONFLICT,
          "Completed transfers cannot be deleted."
        );
      }
      await tx.stockOperations.update({
        where: { id },
        data: { status: "CANCELLED" }
      });
      return;
    }
    if (operation.type === "RESERVATION") {
      if (operation.status === "RESERVED") {
        for (const item of operation.items) {
          await lockVariant(tx, item.variantId);
          await applyInventoryChange(tx, {
            inventoryId: item.inventoryId,
            performedById,
            operationId: operation.id,
            ...operation.orderId && { orderId: operation.orderId },
            quantity: item.quantity,
            movementType: "RESERVATION_RELEASE",
            reason: "Reservation released by deletion request",
            idempotencySuffix: `${item.variantId}:reservation:delete`,
            mode: "release"
          });
        }
        await tx.stockOperations.update({
          where: { id },
          data: { status: "RELEASED" }
        });
        return;
      }
      throw new appError_default(
        httpStatus31.CONFLICT,
        "Processed reservations cannot be deleted."
      );
    }
    await reverseProcessedOperation(tx, operation, performedById);
  });
  return getOperationById(id, expectedType);
};
var listMovements = async (query, productId) => {
  const page = query.page;
  const limit = query.limit;
  const conditions = [];
  if (query.movementType) {
    conditions.push({ type: query.movementType });
  }
  if (query.variantId)
    conditions.push({ inventory: { variantId: query.variantId } });
  if (query.warehouseId)
    conditions.push({ inventory: { warehouseId: query.warehouseId } });
  const movementProductId = productId ?? query.productId;
  if (movementProductId) {
    conditions.push({
      inventory: {
        variant: { productId: movementProductId }
      }
    });
  }
  if (query.searchTerm) {
    conditions.push({
      OR: [
        { note: { contains: query.searchTerm, mode: "insensitive" } },
        { reason: { contains: query.searchTerm, mode: "insensitive" } },
        { referenceId: { contains: query.searchTerm, mode: "insensitive" } },
        {
          inventory: {
            variant: {
              sku: { contains: query.searchTerm, mode: "insensitive" }
            }
          }
        }
      ]
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    conditions.push({
      createdAt: {
        ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
        ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
      }
    });
  }
  const where = {
    isDeleted: false,
    AND: conditions
  };
  const [result, total] = await Promise.all([
    prisma.stockManagements.findMany({
      where,
      include: movementInclude,
      orderBy: { createdAt: query.sortOrder },
      skip: (page - 1) * limit,
      take: limit
    }),
    prisma.stockManagements.count({ where })
  ]);
  return {
    result,
    meta: { total, page, limit, totalPages: Math.ceil(total / limit) }
  };
};
var getMovementById = async (id) => {
  const movement = await prisma.stockManagements.findFirst({
    where: { id, isDeleted: false },
    include: movementInclude
  });
  if (!movement)
    throw new appError_default(httpStatus31.NOT_FOUND, "Stock movement not found.");
  return movement;
};
var getReservation = (id) => getOperationById(id, "RESERVATION");
var listStockIn = (query) => listOperations("STOCK_IN", query);
var getStockIn = (id) => getOperationById(id, "STOCK_IN");
var updateStockIn = (userId, id, payload) => updateOperationMetadata(userId, id, "STOCK_IN", payload);
var deleteStockIn = (userId, id) => cancelOperation(userId, id, "STOCK_IN");
var listStockOut = (query) => listOperations("STOCK_OUT", query);
var getStockOut = (id) => getOperationById(id, "STOCK_OUT");
var updateStockOut = (userId, id, payload) => updateOperationMetadata(userId, id, "STOCK_OUT", payload);
var deleteStockOut = (userId, id) => cancelOperation(userId, id, "STOCK_OUT");
var listAdjustments = (query) => listOperations("ADJUSTMENT", query);
var getAdjustment = (id) => getOperationById(id, "ADJUSTMENT");
var updateAdjustment = (userId, id, payload) => updateOperationMetadata(userId, id, "ADJUSTMENT", payload);
var deleteAdjustment = (userId, id) => cancelOperation(userId, id, "ADJUSTMENT");
var listTransfers = (query) => listOperations("TRANSFER", query);
var getTransfer = (id) => getOperationById(id, "TRANSFER");
var updateTransfer = (userId, id, payload) => updateOperationMetadata(userId, id, "TRANSFER", payload);
var deleteTransfer = (userId, id) => cancelOperation(userId, id, "TRANSFER");
var listReservations = (query) => listOperations("RESERVATION", query);
var releaseReservation = (userId, id) => transitionReservation(userId, id, "RELEASED");
var confirmReservation = (userId, id) => transitionReservation(userId, id, "COMPLETED");
var deleteReservation = (userId, id) => cancelOperation(userId, id, "RESERVATION");
var StockManagementServices = {
  createStockInOnDB,
  listStockIn,
  getStockIn,
  updateStockIn,
  deleteStockIn,
  createStockOutOnDB,
  listStockOut,
  getStockOut,
  updateStockOut,
  deleteStockOut,
  createAdjustmentOnDB,
  listAdjustments,
  getAdjustment,
  updateAdjustment,
  deleteAdjustment,
  createTransferOnDB,
  listTransfers,
  getTransfer,
  updateTransfer,
  changeTransferStatus,
  deleteTransfer,
  createReservationOnDB,
  listReservations,
  getReservation,
  releaseReservation,
  confirmReservation,
  deleteReservation,
  listMovements,
  getMovementById
};

// src/modules/stockManagement/stockManagement.controller.ts
var routeId2 = (req, key = "id") => {
  const value = req.params[key];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus32.BAD_REQUEST, `Invalid ${key}.`);
  }
  return value;
};
var sendCreated = (res, message, data) => sendResponse(res, {
  success: true,
  message,
  statusCode: httpStatus32.CREATED,
  data
});
var sendListed = (res, message, result) => sendResponse(res, {
  success: true,
  message,
  statusCode: httpStatus32.OK,
  data: result.result,
  meta: result.meta
});
var createStockIn = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.createStockInOnDB(
    req.user?.id,
    req.body
  );
  sendCreated(res, "Stock-in transaction completed.", result);
});
var listStockIn2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock-in records retrieved.",
    await StockManagementServices.listStockIn(
      req.query
    )
  )
);
var getStockIn2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getStockIn(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock-in record retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var updateStockIn2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.updateStockIn(
    req.user?.id,
    routeId2(req),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Stock-in record updated.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var deleteStockIn2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.deleteStockIn(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock-in transaction reversed and cancelled.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var createStockOut = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.createStockOutOnDB(
    req.user?.id,
    req.body
  );
  sendCreated(res, "Stock-out transaction completed.", result);
});
var listStockOut2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock-out records retrieved.",
    await StockManagementServices.listStockOut(
      req.query
    )
  )
);
var getStockOut2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getStockOut(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock-out record retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var updateStockOut2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.updateStockOut(
    req.user?.id,
    routeId2(req),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Stock-out record updated.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var deleteStockOut2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.deleteStockOut(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock-out transaction reversed and cancelled.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var createAdjustment = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.createAdjustmentOnDB(
    req.user?.id,
    req.body
  );
  sendCreated(res, "Stock adjustment applied.", result);
});
var listAdjustments2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock adjustments retrieved.",
    await StockManagementServices.listAdjustments(
      req.query
    )
  )
);
var getAdjustment2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getAdjustment(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock adjustment retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var updateAdjustment2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.updateAdjustment(
    req.user?.id,
    routeId2(req),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Stock adjustment metadata updated.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var deleteAdjustment2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.deleteAdjustment(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock adjustment reversed and cancelled.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var createTransfer = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.createTransferOnDB(
    req.user?.id,
    req.body
  );
  sendCreated(res, "Stock transfer created in pending status.", result);
});
var listTransfers2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock transfers retrieved.",
    await StockManagementServices.listTransfers(
      req.query
    )
  )
);
var getTransfer2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getTransfer(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock transfer retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var updateTransfer2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.updateTransfer(
    req.user?.id,
    routeId2(req),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer metadata updated.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var changeTransferStatus2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.changeTransferStatus(
    req.user?.id,
    routeId2(req),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer status updated.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var deleteTransfer2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.deleteTransfer(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock transfer cancelled.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var createReservation = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.createReservationOnDB(
    req.user?.id,
    req.body
  );
  sendCreated(res, "Stock reservation processed.", result);
});
var listReservations2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock reservations retrieved.",
    await StockManagementServices.listReservations(
      req.query
    )
  )
);
var getReservation2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getReservation(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock reservation retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var releaseReservation2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.releaseReservation(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock reservation released.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var confirmReservation2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.confirmReservation(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Reserved stock deducted for fulfillment.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var deleteReservation2 = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.deleteReservation(
    req.user?.id,
    routeId2(req)
  );
  sendResponse(res, {
    success: true,
    message: "Stock reservation released.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var listMovements2 = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Stock movements retrieved.",
    await StockManagementServices.listMovements(
      req.query
    )
  )
);
var getMovement = catchAsync_default(async (req, res) => {
  const result = await StockManagementServices.getMovementById(routeId2(req));
  sendResponse(res, {
    success: true,
    message: "Stock movement retrieved.",
    statusCode: httpStatus32.OK,
    data: result
  });
});
var listProductMovements = catchAsync_default(
  async (req, res) => sendListed(
    res,
    "Product stock movements retrieved.",
    await StockManagementServices.listMovements(
      req.query,
      routeId2(req, "productId")
    )
  )
);
var StockManagementController = {
  createStockIn,
  listStockIn: listStockIn2,
  getStockIn: getStockIn2,
  updateStockIn: updateStockIn2,
  deleteStockIn: deleteStockIn2,
  createStockOut,
  listStockOut: listStockOut2,
  getStockOut: getStockOut2,
  updateStockOut: updateStockOut2,
  deleteStockOut: deleteStockOut2,
  createAdjustment,
  listAdjustments: listAdjustments2,
  getAdjustment: getAdjustment2,
  updateAdjustment: updateAdjustment2,
  deleteAdjustment: deleteAdjustment2,
  createTransfer,
  listTransfers: listTransfers2,
  getTransfer: getTransfer2,
  updateTransfer: updateTransfer2,
  changeTransferStatus: changeTransferStatus2,
  deleteTransfer: deleteTransfer2,
  createReservation,
  listReservations: listReservations2,
  getReservation: getReservation2,
  releaseReservation: releaseReservation2,
  confirmReservation: confirmReservation2,
  deleteReservation: deleteReservation2,
  listMovements: listMovements2,
  getMovement,
  listProductMovements
};

// src/modules/stockManagement/stockManagement.validations.ts
import { z as z17 } from "zod";
var uuid2 = z17.string().uuid();
var dateQuery2 = z17.string().datetime({ offset: true });
var quantity = z17.coerce.number().int().positive().max(1e6);
var noteSchema = z17.string().trim().max(500).optional();
var dateRange2 = (shape) => z17.object(shape).strict().refine(
  (query) => {
    const from = query["createdAtFrom"];
    const to = query["createdAtTo"];
    return typeof from !== "string" || typeof to !== "string" || new Date(from).getTime() <= new Date(to).getTime();
  },
  {
    message: "createdAtFrom cannot exceed createdAtTo.",
    path: ["createdAtTo"]
  }
);
var itemsSchema = jsonParser(
  z17.array(
    z17.object({
      variantId: uuid2,
      quantity
    }).strict()
  ).min(1).max(100).refine(
    (items) => new Set(items.map((item) => item.variantId)).size === items.length,
    "A variant can only appear once in an operation."
  )
);
var stockInItemsSchema = z17.array(
  z17.object({
    variantId: uuid2,
    quantity,
    unitCost: z17.coerce.number().nonnegative().max(9999999999e-2).optional()
  }).strict()
).min(1).max(100).refine(
  (items) => new Set(items.map((item) => item.variantId)).size === items.length,
  "A variant can only appear once in an operation."
);
var operationIdParamsSchema = z17.object({ id: uuid2 }).strict();
var productMovementParamsSchema = z17.object({ productId: uuid2 }).strict();
var createStockInSchema = z17.object({
  warehouseId: uuid2.optional(),
  supplier: z17.string().trim().max(150).optional(),
  reference: z17.string().trim().max(100).optional(),
  idempotencyKey: z17.string().trim().min(1).max(100).optional(),
  note: noteSchema,
  items: jsonParser(stockInItemsSchema)
}).strict();
var createStockOutSchema = z17.object({
  warehouseId: uuid2.optional(),
  reason: z17.enum(STOCK_OUT_REASONS),
  reference: z17.string().trim().max(100).optional(),
  orderId: uuid2.optional(),
  idempotencyKey: z17.string().trim().min(1).max(100).optional(),
  note: noteSchema,
  items: jsonParser(itemsSchema)
}).strict().superRefine((data, ctx) => {
  if (data.reason === "ORDER_FULFILLMENT" && !data.orderId) {
    ctx.addIssue({
      code: "custom",
      path: ["orderId"],
      message: "orderId is required for order fulfillment."
    });
  }
});
var createAdjustmentSchema = z17.object({
  warehouseId: uuid2.optional(),
  reason: z17.string().trim().min(1).max(255),
  idempotencyKey: z17.string().trim().min(1).max(100).optional(),
  note: noteSchema,
  items: jsonParser(
    z17.array(
      z17.object({
        variantId: uuid2,
        adjustmentType: z17.enum(["INCREASE", "DECREASE", "CORRECTION"]),
        quantity: z17.coerce.number().int().min(0).max(1e6)
      }).strict()
    ).min(1).max(100).refine(
      (items) => new Set(items.map((item) => item.variantId)).size === items.length,
      "A variant can only appear once in an operation."
    )
  )
}).strict().superRefine((data, ctx) => {
  data.items.forEach((item, index) => {
    if (item.adjustmentType !== "CORRECTION" && item.quantity === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["items", index, "quantity"],
        message: "Increase and decrease quantities must be positive."
      });
    }
  });
});
var createTransferSchema = z17.object({
  sourceWarehouseId: uuid2,
  destinationWarehouseId: uuid2,
  reason: z17.string().trim().min(1).max(255),
  reference: z17.string().trim().max(100).optional(),
  idempotencyKey: z17.string().trim().min(1).max(100).optional(),
  note: noteSchema,
  items: itemsSchema
}).strict().refine((data) => data.sourceWarehouseId !== data.destinationWarehouseId, {
  message: "Source and destination warehouses must differ.",
  path: ["destinationWarehouseId"]
});
var createReservationSchema = z17.object({
  warehouseId: uuid2.optional(),
  orderId: uuid2.optional(),
  idempotencyKey: z17.string().trim().min(1).max(100).optional(),
  note: noteSchema,
  items: jsonParser(itemsSchema)
}).strict().refine(
  (data) => data.orderId !== void 0 || data.idempotencyKey !== void 0,
  "Provide orderId or idempotencyKey for safe retry handling."
);
var updateOperationSchema = z17.object({
  supplier: z17.string().trim().max(150).nullable().optional(),
  reference: z17.string().trim().max(100).nullable().optional(),
  reason: z17.string().trim().min(1).max(255).nullable().optional(),
  note: z17.string().trim().max(500).nullable().optional()
}).strict().refine((data) => Object.keys(data).length > 0, {
  message: "Provide at least one field to update."
});
var updateStockOutSchema = z17.object({
  supplier: z17.string().trim().max(150).nullable().optional(),
  reference: z17.string().trim().max(100).nullable().optional(),
  reason: z17.enum(STOCK_OUT_REASONS).optional(),
  note: z17.string().trim().max(500).nullable().optional()
}).strict().refine((data) => Object.keys(data).length > 0, {
  message: "Provide at least one field to update."
});
var transferStatusSchema = z17.object({
  status: z17.enum(["APPROVED", "IN_TRANSIT", "COMPLETED", "CANCELLED"])
}).strict();
var stockOperationQuerySchema = dateRange2({
  page: z17.coerce.number().int().min(1).max(1e6).default(1),
  limit: z17.coerce.number().int().min(1).max(100).default(10),
  sortBy: z17.enum(stockOperationSortableFields).default("createdAt"),
  sortOrder: z17.enum(["asc", "desc"]).default("desc"),
  searchTerm: z17.string().trim().max(100).optional(),
  status: z17.enum([
    "PENDING",
    "APPROVED",
    "IN_TRANSIT",
    "COMPLETED",
    "CANCELLED",
    "RESERVED",
    "RELEASED"
  ]).optional(),
  warehouseId: uuid2.optional(),
  variantId: uuid2.optional(),
  createdAtFrom: dateQuery2.optional(),
  createdAtTo: dateQuery2.optional()
});
var stockMovementQuerySchema = dateRange2({
  page: z17.coerce.number().int().min(1).max(1e6).default(1),
  limit: z17.coerce.number().int().min(1).max(100).default(10),
  sortBy: z17.enum(["createdAt"]).default("createdAt"),
  sortOrder: z17.enum(["asc", "desc"]).default("desc"),
  searchTerm: z17.string().trim().max(100).optional(),
  movementType: z17.enum(STOCK_MOVEMENT_TYPES).optional(),
  productId: uuid2.optional(),
  variantId: uuid2.optional(),
  warehouseId: uuid2.optional(),
  createdAtFrom: dateQuery2.optional(),
  createdAtTo: dateQuery2.optional()
});

// src/modules/stockManagement/stockManagement.routes.ts
var router14 = Router14();
var adminOnly2 = auth(UserRoles.SUPER_ADMIN, UserRoles.ADMIN);
router14.post(
  "/in",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createStockInSchema }),
  StockManagementController.createStockIn
);
router14.get(
  "/in",
  adminOnly2,
  validateRequest_default({ query: stockOperationQuerySchema }),
  StockManagementController.listStockIn
);
router14.get(
  "/in/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getStockIn
);
router14.patch(
  "/in/:id/update",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: operationIdParamsSchema,
    body: updateOperationSchema
  }),
  StockManagementController.updateStockIn
);
router14.delete(
  "/in/:id/delete",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.deleteStockIn
);
router14.post(
  "/out",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createStockOutSchema }),
  StockManagementController.createStockOut
);
router14.get(
  "/out",
  adminOnly2,
  validateRequest_default({ query: stockOperationQuerySchema }),
  StockManagementController.listStockOut
);
router14.get(
  "/out/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getStockOut
);
router14.patch(
  "/out/:id/update",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: operationIdParamsSchema,
    body: updateStockOutSchema
  }),
  StockManagementController.updateStockOut
);
router14.delete(
  "/out/:id/delete",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.deleteStockOut
);
router14.post(
  "/adjustments",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createAdjustmentSchema }),
  StockManagementController.createAdjustment
);
router14.get(
  "/adjustments",
  adminOnly2,
  validateRequest_default({ query: stockOperationQuerySchema }),
  StockManagementController.listAdjustments
);
router14.get(
  "/adjustments/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getAdjustment
);
router14.patch(
  "/adjustments/:id/update",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: operationIdParamsSchema,
    body: updateOperationSchema
  }),
  StockManagementController.updateAdjustment
);
router14.delete(
  "/adjustments/:id/delete",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.deleteAdjustment
);
router14.post(
  "/transfers",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createTransferSchema }),
  StockManagementController.createTransfer
);
router14.get(
  "/transfers",
  adminOnly2,
  validateRequest_default({ query: stockOperationQuerySchema }),
  StockManagementController.listTransfers
);
router14.get(
  "/transfers/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getTransfer
);
router14.patch(
  "/transfers/:id/status",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: operationIdParamsSchema,
    body: transferStatusSchema
  }),
  StockManagementController.changeTransferStatus
);
router14.patch(
  "/transfers/:id/update",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: operationIdParamsSchema,
    body: updateOperationSchema
  }),
  StockManagementController.updateTransfer
);
router14.delete(
  "/transfers/:id/delete",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.deleteTransfer
);
router14.post(
  "/reservations",
  adminOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createReservationSchema }),
  StockManagementController.createReservation
);
router14.get(
  "/reservations",
  adminOnly2,
  validateRequest_default({ query: stockOperationQuerySchema }),
  StockManagementController.listReservations
);
router14.get(
  "/reservations/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getReservation
);
router14.patch(
  "/reservations/:id/release",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.releaseReservation
);
router14.patch(
  "/reservations/:id/confirm",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.confirmReservation
);
router14.delete(
  "/reservations/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.deleteReservation
);
router14.get(
  "/product/:productId/movements",
  adminOnly2,
  validateRequest_default({
    params: productMovementParamsSchema,
    query: stockMovementQuerySchema
  }),
  StockManagementController.listProductMovements
);
router14.get(
  "/movements",
  adminOnly2,
  validateRequest_default({ query: stockMovementQuerySchema }),
  StockManagementController.listMovements
);
router14.get(
  "/movements/:id",
  adminOnly2,
  validateRequest_default({ params: operationIdParamsSchema }),
  StockManagementController.getMovement
);
var stockManagementRoutes = router14;

// src/modules/cart/cart.routes.ts
import { Router as Router15 } from "express";

// src/modules/cart/cart.controller.ts
import httpStatus33 from "http-status";
var getRouteParam5 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus33.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createCart = catchAsync_default(async (req, res) => {
  const result = await CartServices.createCartOnDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: result.created ? "Cart created successfully." : "Cart retrieved successfully.",
    statusCode: result.created ? httpStatus33.CREATED : httpStatus33.OK,
    data: result.cart
  });
});
var getMyCart = catchAsync_default(async (req, res) => {
  const result = await CartServices.getMyCartFromDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: "Cart retrieved successfully.",
    statusCode: httpStatus33.OK,
    data: result
  });
});
var getCartById = catchAsync_default(async (req, res) => {
  const result = await CartServices.getCartByIdFromDB(
    req.user?.id,
    getRouteParam5(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Cart retrieved successfully.",
    statusCode: httpStatus33.OK,
    data: result
  });
});
var deleteCart = catchAsync_default(async (req, res) => {
  const result = await CartServices.deleteCartFromDB(
    req.user?.id,
    getRouteParam5(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Cart deleted successfully.",
    statusCode: httpStatus33.OK,
    data: result
  });
});
var clearCartItems = catchAsync_default(async (req, res) => {
  const result = await CartServices.clearCartItemsFromDB(
    req.user?.id,
    getRouteParam5(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Cart items cleared successfully.",
    statusCode: httpStatus33.OK,
    data: result
  });
});
var CartController = {
  createCart,
  getMyCart,
  getCartById,
  deleteCart,
  clearCartItems
};

// src/modules/cart/cart.validations.ts
import { z as z18 } from "zod";
var cartIdParamsSchema = z18.object({
  id: z18.string().uuid("Invalid cart ID.")
}).strict();

// src/modules/cart/cart.routes.ts
var router15 = Router15();
router15.post("/", auth(), CartController.createCart);
router15.get("/", auth(), CartController.getMyCart);
router15.get(
  "/:id",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.getCartById
);
router15.delete(
  "/:id/items",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.clearCartItems
);
router15.delete(
  "/:id",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.deleteCart
);
var cartRoutes = router15;

// src/modules/order/order.routes.ts
import { Router as Router16 } from "express";

// src/modules/order/order.controller.ts
import httpStatus36 from "http-status";

// src/modules/order/order.service.ts
import { randomBytes } from "crypto";
import httpStatus35 from "http-status";

// src/modules/coupon/coupon.rules.ts
import httpStatus34 from "http-status";
var calculateCouponDiscount = async (db, coupon, userId, subtotal) => {
  const now = /* @__PURE__ */ new Date();
  if (coupon.isDeleted || coupon.status !== "ACTIVE" || coupon.startsAt && coupon.startsAt > now || coupon.expiresAt && coupon.expiresAt < now) {
    throw new appError_default(
      httpStatus34.BAD_REQUEST,
      "This coupon is not currently available."
    );
  }
  if (coupon.minOrderAmount && subtotal.lessThan(coupon.minOrderAmount)) {
    throw new appError_default(
      httpStatus34.BAD_REQUEST,
      "The order does not meet this coupon's minimum amount."
    );
  }
  const recordedUsageCount = await db.couponUsages.count({
    where: { couponId: coupon.id }
  });
  const currentUsageCount = Math.max(
    coupon.usedCount ?? 0,
    recordedUsageCount
  );
  if (coupon.usageLimit !== null && currentUsageCount >= coupon.usageLimit) {
    throw new appError_default(
      httpStatus34.CONFLICT,
      "This coupon has reached its limit."
    );
  }
  if (!userId && coupon.usagePerUser !== null) {
    throw new appError_default(
      httpStatus34.BAD_REQUEST,
      "This coupon requires a customer account."
    );
  }
  if (userId && coupon.usagePerUser !== null) {
    const usedByCustomer = await db.couponUsages.count({
      where: { couponId: coupon.id, userId }
    });
    if (usedByCustomer >= coupon.usagePerUser) {
      throw new appError_default(
        httpStatus34.CONFLICT,
        "You have already reached this coupon's usage limit."
      );
    }
  }
  if (!userId && coupon.firstOrderOnly) {
    throw new appError_default(
      httpStatus34.BAD_REQUEST,
      "This coupon requires a customer account."
    );
  }
  if (userId && coupon.firstOrderOnly) {
    const previousOrder = await db.orders.findFirst({
      where: {
        userId,
        status: { notIn: ["CANCELLED", "FAILED"] }
      },
      select: { id: true }
    });
    if (previousOrder) {
      throw new appError_default(
        httpStatus34.BAD_REQUEST,
        "This coupon is only valid for a customer's first order."
      );
    }
  }
  let discount = coupon.type === "PERCENTAGE" ? subtotal.mul(coupon.value).div(100) : new prismaNamespace_exports.Decimal(coupon.value);
  if (coupon.maxDiscount && discount.greaterThan(coupon.maxDiscount)) {
    discount = new prismaNamespace_exports.Decimal(coupon.maxDiscount);
  }
  if (discount.greaterThan(subtotal)) {
    discount = subtotal;
  }
  return {
    discountAmount: discount.toDecimalPlaces(2),
    currentUsageCount
  };
};

// src/modules/order/order.consts.ts
var ORDER_DEFAULT_PAGE = 1;
var ORDER_DEFAULT_LIMIT = 10;
var ORDER_MAX_LIMIT = 100;
var ORDER_MAX_TOTAL = 9999999999e-2;
var ORDER_TRANSACTION_MAX_WAIT_MS = 1e4;
var ORDER_TRANSACTION_TIMEOUT_MS = 15e3;
var ORDER_SORTABLE_FIELDS = [
  "createdAt",
  "updatedAt",
  "orderNumber",
  "status",
  "totalAmount"
];
var ORDER_STATUS_TRANSITIONS = {
  PENDING: ["CONFIRMED", "CANCELLED", "FAILED"],
  CONFIRMED: ["PROCESSING", "CANCELLED", "FAILED"],
  PROCESSING: ["READY_TO_SHIP"],
  READY_TO_SHIP: ["SHIPPED"],
  SHIPPED: ["OUT_FOR_DELIVERY"],
  OUT_FOR_DELIVERY: ["DELIVERED"],
  DELIVERED: ["RETURNED"],
  RETURNED: [],
  CANCELLED: [],
  FAILED: []
};

// src/modules/order/order.service.ts
var orderDetailInclude = {
  items: { orderBy: { createdAt: "asc" } },
  shippingAddress: true,
  payment: {
    select: {
      id: true,
      method: true,
      status: true,
      amount: true,
      currency: true,
      createdAt: true
    }
  },
  shipping: {
    select: {
      id: true,
      courierName: true,
      courierService: true,
      trackingNumber: true,
      status: true,
      estimatedDelivery: true,
      shippingAt: true,
      deliveredAt: true,
      trackingUrl: true,
      deliveryNote: true
    }
  },
  refunds: {
    select: {
      id: true,
      refundNumber: true,
      amount: true,
      currency: true,
      status: true,
      processedAt: true,
      completedAt: true
    }
  },
  couponUsages: {
    select: { id: true, couponCode: true, discountAmount: true, usedAt: true }
  },
  stockOperations: {
    where: { type: "RESERVATION" },
    select: { id: true, status: true, createdAt: true }
  }
};
var requireUserId3 = (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus35.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var getActiveCustomer = async (tx, userId) => {
  const user = await tx.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, name: true, email: true, phone: true, role: true }
  });
  if (!user) {
    throw new appError_default(httpStatus35.UNAUTHORIZED, "Active user not found.");
  }
  if (user.role !== "CUSTOMER") {
    throw new appError_default(
      httpStatus35.FORBIDDEN,
      "Only customer accounts can place orders."
    );
  }
  return user;
};
var ensureOrderManager = async (tx, userId) => {
  const id = requireUserId3(userId);
  const user = await tx.users.findFirst({
    where: { id, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!user) {
    throw new appError_default(httpStatus35.UNAUTHORIZED, "Active user not found.");
  }
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus35.FORBIDDEN, "You cannot manage orders.");
  }
  return user.id;
};
var getActiveActor = async (userId) => {
  const id = requireUserId3(userId);
  const actor = await prisma.users.findFirst({
    where: { id, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!actor) {
    throw new appError_default(httpStatus35.UNAUTHORIZED, "Active user not found.");
  }
  return actor;
};
var lockOrder = async (tx, id) => {
  const existing = await tx.orders.findUnique({
    where: { id },
    select: { id: true, status: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  }
  const locked = await tx.orders.updateMany({
    where: { id, updatedAt: existing.updatedAt },
    data: { status: existing.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus35.CONFLICT,
      "Order changed concurrently. Please retry."
    );
  }
  const order = await tx.orders.findUnique({ where: { id } });
  if (!order) {
    throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  }
  return order;
};
var getOrderById = async (id) => {
  const order = await prisma.orders.findUnique({
    where: { id },
    include: orderDetailInclude
  });
  if (!order) {
    throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  }
  return order;
};
var getOrderByNumber = async (orderNumber) => {
  const order = await prisma.orders.findFirst({
    where: { orderNumber },
    include: orderDetailInclude
  });
  if (!order) {
    throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  }
  return order;
};
var makeAddressSnapshot = async (tx, userId, payload) => {
  if (!userId && payload.addressId) {
    throw new appError_default(
      httpStatus35.BAD_REQUEST,
      "Guest checkout requires an inline shipping address."
    );
  }
  if (payload.addressId) {
    const ownerId = requireUserId3(userId);
    const address = await tx.addresses.findFirst({
      where: { id: payload.addressId, userId: ownerId },
      select: {
        name: true,
        phone: true,
        addressLine: true,
        city: true,
        district: true,
        postalCode: true,
        country: true,
        landmark: true,
        deliveryInstructions: true
      }
    });
    if (!address) {
      throw new appError_default(
        httpStatus35.NOT_FOUND,
        "Saved address was not found for this customer."
      );
    }
    return {
      ...address,
      postalCode: address.postalCode ?? "",
      landmark: address.landmark ?? "",
      deliveryInstructions: address.deliveryInstructions ?? null
    };
  }
  if (!payload.shippingAddress) {
    throw new appError_default(
      httpStatus35.BAD_REQUEST,
      "A delivery address is required."
    );
  }
  return {
    ...payload.shippingAddress,
    deliveryInstructions: payload.shippingAddress.deliveryInstructions ?? null
  };
};
var lockAndGetCoupon = async (tx, code) => {
  const existing = await tx.coupons.findFirst({
    where: {
      code: { equals: code, mode: "insensitive" },
      isDeleted: false
    }
  });
  if (!existing) {
    throw new appError_default(httpStatus35.BAD_REQUEST, "Coupon code is not valid.");
  }
  const locked = await tx.coupons.updateMany({
    where: { id: existing.id, updatedAt: existing.updatedAt },
    data: { usedCount: existing.usedCount }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus35.CONFLICT,
      "Coupon changed concurrently. Please retry."
    );
  }
  const coupon = await tx.coupons.findUnique({
    where: { id: existing.id }
  });
  if (!coupon) {
    throw new appError_default(httpStatus35.BAD_REQUEST, "Coupon code is not valid.");
  }
  return coupon;
};
var calculateCouponDiscount2 = async (tx, userId, subtotal, code) => {
  if (!code) {
    return {
      coupon: null,
      discount: new prismaNamespace_exports.Decimal(0),
      nextUsedCount: null
    };
  }
  const coupon = await lockAndGetCoupon(tx, code);
  const { discountAmount, currentUsageCount } = await calculateCouponDiscount(
    tx,
    coupon,
    userId,
    subtotal
  );
  return {
    coupon,
    discount: discountAmount,
    nextUsedCount: currentUsageCount + 1
  };
};
var allocateItemDiscounts = (subtotals, discount, subtotal) => {
  if (subtotal.isZero()) {
    return subtotals.map(() => new prismaNamespace_exports.Decimal(0));
  }
  let remaining = discount;
  return subtotals.map((lineSubtotal, index) => {
    const allocated = index === subtotals.length - 1 ? remaining : discount.mul(lineSubtotal).div(subtotal).toDecimalPlaces(2);
    const lineDiscount = allocated.greaterThan(remaining) ? remaining : allocated;
    remaining = remaining.minus(lineDiscount);
    return lineDiscount;
  });
};
var generateOrderNumber = async (tx) => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const orderNumber = `O${randomBytes(7).toString("hex").toUpperCase()}`;
    const existing = await tx.orders.findFirst({
      where: { orderNumber },
      select: { id: true }
    });
    if (!existing) return orderNumber;
  }
  throw new appError_default(
    httpStatus35.INTERNAL_SERVER_ERROR,
    "A unique order number could not be generated."
  );
};
var releaseCouponUsage = async (tx, orderId) => {
  const usage = await tx.couponUsages.findUnique({
    where: { orderId },
    select: { id: true, couponId: true }
  });
  if (!usage) return;
  const existingCoupon = await tx.coupons.findUnique({
    where: { id: usage.couponId },
    select: { id: true, usedCount: true }
  });
  if (!existingCoupon) {
    await tx.couponUsages.delete({ where: { id: usage.id } });
    return;
  }
  const locked = await tx.coupons.updateMany({
    where: { id: existingCoupon.id },
    data: { usedCount: existingCoupon.usedCount }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus35.CONFLICT,
      "Coupon changed concurrently. Please retry."
    );
  }
  const coupon = await tx.coupons.findUnique({
    where: { id: existingCoupon.id },
    select: { id: true, usedCount: true }
  });
  const actualUsageCount = await tx.couponUsages.count({
    where: { couponId: usage.couponId }
  });
  await tx.couponUsages.delete({ where: { id: usage.id } });
  if (coupon) {
    await tx.coupons.update({
      where: { id: coupon.id },
      data: {
        usedCount: Math.max(
          0,
          Math.max(coupon.usedCount ?? 0, actualUsageCount) - 1
        )
      }
    });
  }
};
var applyStatusTransition = async (tx, order, performerId, nextStatus) => {
  if (order.status === nextStatus) return order;
  if (!ORDER_STATUS_TRANSITIONS[order.status].includes(nextStatus)) {
    throw new appError_default(
      httpStatus35.CONFLICT,
      `Order cannot transition from ${order.status} to ${nextStatus}.`
    );
  }
  const payment = await tx.payments.findUnique({
    where: { orderId: order.id },
    select: { method: true, status: true }
  });
  if ((nextStatus === "CANCELLED" || nextStatus === "FAILED") && (payment?.status === "PAID" || payment?.status === "PARTIALLY_REFUNDED")) {
    throw new appError_default(
      httpStatus35.CONFLICT,
      "A paid order cannot be cancelled or failed until a full refund is completed."
    );
  }
  if (nextStatus === "PROCESSING") {
    if (payment && payment.method !== "CASH_ON" && payment.status !== "PAID") {
      throw new appError_default(
        httpStatus35.CONFLICT,
        "Online payment must be verified before processing the order."
      );
    }
    await transitionOrderReservationInTransaction(tx, {
      orderId: order.id,
      performedById: performerId,
      transition: "COMPLETED"
    });
  } else if (nextStatus === "CANCELLED" || nextStatus === "FAILED") {
    await releaseCouponUsage(tx, order.id);
    await transitionOrderReservationInTransaction(tx, {
      orderId: order.id,
      performedById: performerId,
      transition: "RELEASED"
    });
  }
  const updated = await tx.orders.update({
    where: { id: order.id },
    data: {
      status: nextStatus,
      ...nextStatus === "CANCELLED" && { cancelledAt: /* @__PURE__ */ new Date() }
    }
  });
  if ((nextStatus === "CANCELLED" || nextStatus === "FAILED") && payment && (payment.status === "PENDING" || payment.status === "PROCESSING")) {
    await tx.payments.update({
      where: { orderId: order.id },
      data: { status: nextStatus === "CANCELLED" ? "CANCELLED" : "FAILED" }
    });
  } else if (nextStatus === "DELIVERED" && payment?.method === "CASH_ON" && payment.status !== "PAID") {
    await tx.payments.update({
      where: { orderId: order.id },
      data: { status: "PAID" }
    });
  }
  if (nextStatus === "CONFIRMED" || nextStatus === "SHIPPED" || nextStatus === "OUT_FOR_DELIVERY" || nextStatus === "DELIVERED" || nextStatus === "CANCELLED" || nextStatus === "FAILED" || nextStatus === "RETURNED" || nextStatus === "READY_TO_SHIP") {
    const shippingStatus = nextStatus === "SHIPPED" ? "IN_TRANSIT" : nextStatus === "OUT_FOR_DELIVERY" ? "OUT_FOR_DELIVERY" : nextStatus === "DELIVERED" ? "DELIVERED" : nextStatus === "CANCELLED" || nextStatus === "FAILED" ? "FAILED" : nextStatus === "RETURNED" ? "RETURNED" : "CONFIRMED";
    await tx.shippings.updateMany({
      where: { orderId: order.id },
      data: {
        status: shippingStatus,
        ...nextStatus === "SHIPPED" && { shippingAt: /* @__PURE__ */ new Date() },
        ...nextStatus === "DELIVERED" && { deliveredAt: /* @__PURE__ */ new Date() }
      }
    });
  }
  return updated;
};
var placeGuestOrderOnDB = async (payload) => {
  return prisma.$transaction(
    async (tx) => {
      const checkoutVariantSelect = {
        id: true,
        sku: true,
        color: true,
        size: true,
        price: true,
        salePrice: true,
        image: true,
        status: true,
        isDeleted: true,
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            shortDescription: true,
            image: true,
            status: true,
            isDeleted: true,
            categoryProducts: {
              select: { category: { select: { name: true } } }
            }
          }
        }
      };
      if (!payload.items?.length) {
        throw new appError_default(httpStatus35.BAD_REQUEST, "Items are required.");
      }
      const variants = await tx.productVariants.findMany({
        where: { id: { in: payload.items.map((item) => item.variantId) } },
        select: checkoutVariantSelect
      });
      const variantsById = new Map(variants.map((v) => [v.id, v]));
      const checkoutItems = payload.items.map((item) => {
        const variant = variantsById.get(item.variantId);
        if (!variant)
          throw new appError_default(
            httpStatus35.NOT_FOUND,
            `Variant ${item.variantId} not found.`
          );
        return { variantId: item.variantId, quantity: item.quantity, variant };
      });
      for (const item of checkoutItems) {
        if (item.variant.status !== "ACTIVE" || item.variant.isDeleted || item.variant.product.status !== "ACTIVE" || item.variant.product.isDeleted) {
          throw new appError_default(
            httpStatus35.CONFLICT,
            `Product ${item.variant.sku} not available.`
          );
        }
      }
      const subtotalByItem = checkoutItems.map(
        (item) => new prismaNamespace_exports.Decimal(item.variant.salePrice ?? item.variant.price).mul(
          item.quantity
        )
      );
      const subtotal = subtotalByItem.reduce(
        (a, b) => a.plus(b),
        new prismaNamespace_exports.Decimal(0)
      );
      const { coupon, discount, nextUsedCount } = await calculateCouponDiscount2(
        tx,
        void 0,
        subtotal,
        payload.couponCode
      );
      const itemDiscounts = allocateItemDiscounts(
        subtotalByItem,
        discount,
        subtotal
      );
      const totalAmount = subtotal.minus(discount).toDecimalPlaces(2);
      const address = await makeAddressSnapshot(tx, void 0, payload);
      const orderNumber = await generateOrderNumber(tx);
      const order = await tx.orders.create({
        data: {
          orderNumber,
          customerName: payload.customerName,
          customerEmail: payload.customerEmail,
          customerPhone: payload.customerPhone,
          status: "PENDING",
          subtotal,
          discountAmount: discount,
          shippingCost: new prismaNamespace_exports.Decimal(0),
          taxAmount: new prismaNamespace_exports.Decimal(0),
          totalAmount,
          ...payload.customerNote !== void 0 && payload.customerNote !== null && {
            customerNote: payload.customerNote
          }
        }
      });
      await tx.orderAddresses.create({
        data: { orderId: order.id, ...address }
      });
      await tx.shippings.create({
        data: { orderId: order.id, status: "PENDING" }
      });
      await tx.payments.create({
        data: {
          orderId: order.id,
          method: payload.paymentMethod,
          status: "PENDING",
          amount: totalAmount,
          currency: "BDT",
          gatewayInfo: {}
        }
      });
      await tx.orderItems.createMany({
        data: checkoutItems.map((item, index) => {
          const itemDiscount = itemDiscounts[index] ?? new prismaNamespace_exports.Decimal(0);
          return {
            orderId: order.id,
            variantId: item.variant.id,
            description: item.variant.product.shortDescription,
            categories: item.variant.product.categoryProducts.map((c) => c.category.name).join(", "),
            productName: item.variant.product.name,
            productSlug: item.variant.product.slug,
            productImage: item.variant.image || item.variant.product.image,
            sku: item.variant.sku,
            variantName: [item.variant.color, item.variant.size].filter(Boolean).join(" / "),
            quantity: item.quantity,
            unitPrice: new prismaNamespace_exports.Decimal(
              item.variant.salePrice ?? item.variant.price
            ),
            discountAmount: itemDiscount,
            totalPrice: subtotalByItem[index].minus(itemDiscount)
          };
        })
      });
      if (coupon) {
        await tx.couponUsages.create({
          data: {
            couponId: coupon.id,
            orderId: order.id,
            usedAt: /* @__PURE__ */ new Date(),
            couponCode: coupon.code,
            discountAmount: discount
          }
        });
        await tx.coupons.update({
          where: { id: coupon.id },
          data: { usedCount: nextUsedCount ?? 1 }
        });
      }
      await reserveOrderStockInTransaction(tx, {
        orderId: order.id,
        items: checkoutItems.map((i) => ({
          variantId: i.variantId,
          quantity: i.quantity
        }))
      });
      return getOrderByIdInTransaction(tx, order.id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS
    }
  );
};
var placeOrderOnDB = async (userId, payload) => {
  const ownerId = requireUserId3(userId);
  return prisma.$transaction(
    async (tx) => {
      const user = await getActiveCustomer(tx, ownerId);
      const cartId = await lockCartForUser(tx, ownerId);
      if (payload.source === "CART" && !cartId) {
        throw new appError_default(httpStatus35.NOT_FOUND, "Cart not found.");
      }
      const checkoutVariantSelect = {
        id: true,
        sku: true,
        color: true,
        size: true,
        price: true,
        salePrice: true,
        image: true,
        status: true,
        isDeleted: true,
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            shortDescription: true,
            image: true,
            status: true,
            isDeleted: true,
            categoryProducts: {
              select: { category: { select: { name: true } } }
            }
          }
        }
      };
      let checkoutItems;
      if (payload.source === "CART") {
        if (!cartId) {
          throw new appError_default(httpStatus35.NOT_FOUND, "Cart not found.");
        }
        checkoutItems = await tx.cartItems.findMany({
          where: { cartId },
          orderBy: { variantId: "asc" },
          select: {
            variantId: true,
            quantity: true,
            variant: { select: checkoutVariantSelect }
          }
        });
      } else {
        if (!payload.items?.length) {
          throw new appError_default(
            httpStatus35.BAD_REQUEST,
            "At least one checkout item is required."
          );
        }
        const variants = await tx.productVariants.findMany({
          where: { id: { in: payload.items.map((item) => item.variantId) } },
          select: checkoutVariantSelect
        });
        const variantsById = new Map(
          variants.map((variant) => [variant.id, variant])
        );
        checkoutItems = payload.items.map((item) => {
          const variant = variantsById.get(item.variantId);
          if (!variant) {
            throw new appError_default(
              httpStatus35.NOT_FOUND,
              `Product variant ${item.variantId} was not found.`
            );
          }
          return {
            variantId: item.variantId,
            quantity: item.quantity,
            variant
          };
        });
      }
      if (!checkoutItems.length) {
        throw new appError_default(httpStatus35.CONFLICT, "Your cart is empty.");
      }
      for (const item of checkoutItems) {
        if (item.variant.status !== "ACTIVE" || item.variant.isDeleted || item.variant.product.status !== "ACTIVE" || item.variant.product.isDeleted) {
          throw new appError_default(
            httpStatus35.CONFLICT,
            `Product variant ${item.variant.sku} is no longer available.`
          );
        }
        if (item.quantity <= 0) {
          throw new appError_default(
            httpStatus35.CONFLICT,
            `Cart quantity for ${item.variant.sku} is invalid.`
          );
        }
        if (new prismaNamespace_exports.Decimal(
          item.variant.salePrice ?? item.variant.price
        ).isNegative()) {
          throw new appError_default(
            httpStatus35.CONFLICT,
            `Product variant ${item.variant.sku} has an invalid price.`
          );
        }
      }
      const subtotalByItem = checkoutItems.map(
        (item) => new prismaNamespace_exports.Decimal(item.variant.salePrice ?? item.variant.price).mul(
          item.quantity
        )
      );
      const subtotal = subtotalByItem.reduce(
        (total, line) => total.plus(line),
        new prismaNamespace_exports.Decimal(0)
      );
      if (subtotal.lessThan(0) || subtotal.greaterThan(ORDER_MAX_TOTAL)) {
        throw new appError_default(
          httpStatus35.BAD_REQUEST,
          "Order subtotal exceeds the supported amount."
        );
      }
      const { coupon, discount, nextUsedCount } = await calculateCouponDiscount2(
        tx,
        ownerId,
        subtotal,
        payload.couponCode
      );
      const itemDiscounts = allocateItemDiscounts(
        subtotalByItem,
        discount,
        subtotal
      );
      const shippingCost = new prismaNamespace_exports.Decimal(0);
      const taxAmount = new prismaNamespace_exports.Decimal(0);
      const totalAmount = subtotal.minus(discount).plus(shippingCost).plus(taxAmount).toDecimalPlaces(2);
      if (totalAmount.greaterThan(ORDER_MAX_TOTAL)) {
        throw new appError_default(
          httpStatus35.BAD_REQUEST,
          "Order total exceeds the supported amount."
        );
      }
      const address = await makeAddressSnapshot(tx, ownerId, payload);
      const orderNumber = await generateOrderNumber(tx);
      const order = await tx.orders.create({
        data: {
          orderNumber,
          userId: user.id,
          customerName: user.name,
          customerEmail: user.email,
          customerPhone: user.phone?.trim() || address.phone,
          status: "PENDING",
          subtotal,
          discountAmount: discount,
          shippingCost,
          taxAmount,
          totalAmount,
          ...payload.customerNote !== void 0 && {
            customerNote: payload.customerNote
          }
        }
      });
      await tx.orderAddresses.create({
        data: { orderId: order.id, ...address }
      });
      await tx.shippings.create({
        data: { orderId: order.id, status: "PENDING" }
      });
      await tx.payments.create({
        data: {
          orderId: order.id,
          method: payload.paymentMethod,
          status: "PENDING",
          amount: totalAmount,
          currency: "BDT",
          gatewayInfo: {}
        }
      });
      await tx.orderItems.createMany({
        data: checkoutItems.map((item, index) => {
          const variant = item.variant;
          const product = variant.product;
          const variantName = [variant.color, variant.size].filter(Boolean).join(" / ") || variant.sku;
          const categories = product.categoryProducts.map(({ category }) => category.name).join(", ");
          const itemDiscount = itemDiscounts[index] ?? new prismaNamespace_exports.Decimal(0);
          return {
            orderId: order.id,
            variantId: variant.id,
            description: product.shortDescription,
            categories,
            productName: product.name,
            productSlug: product.slug,
            productImage: variant.image || product.image,
            sku: variant.sku,
            variantName: variantName.slice(0, 100),
            quantity: item.quantity,
            unitPrice: new prismaNamespace_exports.Decimal(variant.salePrice ?? variant.price),
            discountAmount: itemDiscount,
            totalPrice: subtotalByItem[index].minus(itemDiscount)
          };
        })
      });
      if (coupon) {
        await tx.couponUsages.create({
          data: {
            couponId: coupon.id,
            userId: ownerId,
            orderId: order.id,
            usedAt: /* @__PURE__ */ new Date(),
            couponCode: coupon.code,
            discountAmount: discount
          }
        });
        await tx.coupons.update({
          where: { id: coupon.id },
          data: { usedCount: nextUsedCount ?? 1 }
        });
      }
      await reserveOrderStockInTransaction(tx, {
        orderId: order.id,
        performedById: ownerId,
        items: checkoutItems.map(({ variantId, quantity: quantity2 }) => ({
          variantId,
          quantity: quantity2
        }))
      });
      if (payload.source === "CART" && cartId) {
        await tx.cartItems.deleteMany({ where: { cartId } });
        await tx.carts.update({
          where: { id: cartId },
          data: { totalAmount: new prismaNamespace_exports.Decimal(0) }
        });
      } else if (payload.source === "CHECKOUT" && cartId) {
        const purchasedQuantities = new Map(
          checkoutItems.map((item) => [item.variantId, item.quantity])
        );
        const selectedCartItems = await tx.cartItems.findMany({
          where: {
            cartId,
            variantId: { in: checkoutItems.map((item) => item.variantId) }
          },
          select: { id: true, variantId: true, quantity: true }
        });
        const cartItemIdsToDelete = [];
        const cartItemUpdates = [];
        for (const cartItem of selectedCartItems) {
          const purchasedQuantity = purchasedQuantities.get(cartItem.variantId);
          if (purchasedQuantity === void 0) continue;
          const remainingQuantity = cartItem.quantity - purchasedQuantity;
          if (remainingQuantity > 0) {
            cartItemUpdates.push({
              id: cartItem.id,
              quantity: remainingQuantity
            });
          } else {
            cartItemIdsToDelete.push(cartItem.id);
          }
        }
        if (cartItemIdsToDelete.length) {
          await tx.cartItems.deleteMany({
            where: { id: { in: cartItemIdsToDelete } }
          });
        }
        for (const item of cartItemUpdates) {
          await tx.cartItems.update({
            where: { id: item.id },
            data: { quantity: item.quantity }
          });
        }
        await recalculateCartTotal(tx, cartId);
      }
      return getOrderByIdInTransaction(tx, order.id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS
    }
  );
};
var getOrderByIdInTransaction = (tx, id) => tx.orders.findUniqueOrThrow({
  where: { id },
  include: orderDetailInclude
});
var listOrders = async (query, userId, ownOrdersOnly = false) => {
  const where = {
    ...ownOrdersOnly && userId ? { userId } : {},
    ...query.userId && !ownOrdersOnly ? { userId: query.userId } : {},
    ...query.status && { status: query.status },
    ...query.searchTerm && {
      OR: [
        {
          orderNumber: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          customerName: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          customerEmail: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          customerPhone: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        }
      ]
    },
    ...query.createdAtFrom || query.createdAtTo ? {
      createdAt: {
        ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
        ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
      }
    } : {}
  };
  const [result, total] = await Promise.all([
    prisma.orders.findMany({
      where,
      include: orderDetailInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.orders.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getMyOrdersFromDB = async (userId, query) => listOrders(query, requireUserId3(userId), true);
var getAllOrdersFromDB = async (query) => listOrders(query);
var getMyOrderDetailsFromDB = async (userId, id) => {
  const order = await prisma.orders.findFirst({
    where: { id, userId: requireUserId3(userId) },
    include: orderDetailInclude
  });
  if (!order) throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  return order;
};
var getMyOrderByNumberFromDB = async (userId, orderNumber) => {
  const order = await prisma.orders.findFirst({
    where: { orderNumber, userId: requireUserId3(userId) },
    include: orderDetailInclude
  });
  if (!order) throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  return order;
};
var getGuestOrderDetailsFromDB = async (payload) => {
  const order = await prisma.orders.findFirst({
    where: {
      userId: null,
      orderNumber: payload.orderNumber,
      customerEmail: {
        equals: payload.customerEmail,
        mode: "insensitive"
      }
    },
    include: orderDetailInclude
  });
  if (!order) {
    throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
  }
  return order;
};
var getOrderDetailsFromDB = (id) => getOrderById(id);
var getOrderByNumberFromDB = (orderNumber) => getOrderByNumber(orderNumber);
var getOrderDetailsForActorFromDB = async (userId, id) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return getMyOrderDetailsFromDB(actor.id, id);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return getOrderDetailsFromDB(id);
  }
  throw new appError_default(httpStatus35.FORBIDDEN, "You cannot access this order.");
};
var getOrderByNumberForActorFromDB = async (userId, orderNumber) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return getMyOrderByNumberFromDB(actor.id, orderNumber);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return getOrderByNumberFromDB(orderNumber);
  }
  throw new appError_default(httpStatus35.FORBIDDEN, "You cannot access this order.");
};
var updateOrderOnDB = async (userId, id, payload) => {
  const performerId = requireUserId3(userId);
  return prisma.$transaction(async (tx) => {
    await ensureOrderManager(tx, performerId);
    const order = await lockOrder(tx, id);
    if (order.status !== "PENDING" && order.status !== "CONFIRMED") {
      throw new appError_default(
        httpStatus35.CONFLICT,
        "Order information can only be updated before processing."
      );
    }
    await tx.orders.update({
      where: { id },
      data: {
        ...payload.customerName !== void 0 && {
          customerName: payload.customerName
        },
        ...payload.customerEmail !== void 0 && {
          customerEmail: payload.customerEmail
        },
        ...payload.customerPhone !== void 0 && {
          customerPhone: payload.customerPhone
        },
        ...payload.customerNote !== void 0 && {
          customerNote: payload.customerNote
        },
        ...payload.adminNote !== void 0 && {
          adminNote: payload.adminNote
        }
      }
    });
    return getOrderByIdInTransaction(tx, id);
  });
};
var updateOrderStatusOnDB = async (userId, id, status) => {
  const performerId = requireUserId3(userId);
  return prisma.$transaction(
    async (tx) => {
      await ensureOrderManager(tx, performerId);
      const order = await lockOrder(tx, id);
      await applyStatusTransition(tx, order, performerId, status);
      return getOrderByIdInTransaction(tx, id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS
    }
  );
};
var confirmOrderOnDB = (userId, id) => updateOrderStatusOnDB(userId, id, "CONFIRMED");
var cancelMyOrderOnDB = async (userId, id) => {
  const ownerId = requireUserId3(userId);
  return prisma.$transaction(
    async (tx) => {
      const order = await lockOrder(tx, id);
      if (order.userId !== ownerId) {
        throw new appError_default(httpStatus35.NOT_FOUND, "Order not found.");
      }
      await applyStatusTransition(tx, order, ownerId, "CANCELLED");
      return getOrderByIdInTransaction(tx, id);
    },
    {
      maxWait: ORDER_TRANSACTION_MAX_WAIT_MS,
      timeout: ORDER_TRANSACTION_TIMEOUT_MS
    }
  );
};
var cancelOrderOnDB = async (userId, id) => updateOrderStatusOnDB(userId, id, "CANCELLED");
var cancelOrderForActorOnDB = async (userId, id) => {
  const actor = await getActiveActor(userId);
  if (actor.role === "CUSTOMER") {
    return cancelMyOrderOnDB(actor.id, id);
  }
  if (actor.role === "ADMIN" || actor.role === "SUPER_ADMIN") {
    return cancelOrderOnDB(actor.id, id);
  }
  throw new appError_default(httpStatus35.FORBIDDEN, "You cannot cancel this order.");
};
var deleteOrderFromDB = async (userId, id) => {
  const performerId = requireUserId3(userId);
  return prisma.$transaction(async (tx) => {
    await ensureOrderManager(tx, performerId);
    const order = await lockOrder(tx, id);
    const [
      itemCount,
      stockOperationCount,
      paymentCount,
      shippingCount,
      refundCount,
      couponUsageCount
    ] = await Promise.all([
      tx.orderItems.count({ where: { orderId: id } }),
      tx.stockOperations.count({ where: { orderId: id } }),
      tx.payments.count({ where: { orderId: id } }),
      tx.shippings.count({ where: { orderId: id } }),
      tx.refunds.count({ where: { orderId: id } }),
      tx.couponUsages.count({ where: { orderId: id } })
    ]);
    if (order.status !== "PENDING" || itemCount > 0 || stockOperationCount > 0) {
      throw new appError_default(
        httpStatus35.CONFLICT,
        "Placed or processed orders cannot be deleted; cancel the order instead."
      );
    }
    if (paymentCount > 0 || shippingCount > 0 || refundCount > 0 || couponUsageCount > 0) {
      throw new appError_default(
        httpStatus35.CONFLICT,
        "Orders with payment, shipping, refund, or coupon history cannot be deleted."
      );
    }
    await tx.orders.delete({ where: { id } });
    return { id, deleted: true };
  });
};
var OrderServices = {
  placeGuestOrderOnDB,
  placeOrderOnDB,
  getGuestOrderDetailsFromDB,
  getMyOrdersFromDB,
  getMyOrderDetailsFromDB,
  getMyOrderByNumberFromDB,
  cancelMyOrderOnDB,
  getAllOrdersFromDB,
  getOrderDetailsFromDB,
  getOrderByNumberFromDB,
  getOrderDetailsForActorFromDB,
  getOrderByNumberForActorFromDB,
  updateOrderOnDB,
  updateOrderStatusOnDB,
  confirmOrderOnDB,
  cancelOrderOnDB,
  cancelOrderForActorOnDB,
  deleteOrderFromDB
};

// src/modules/order/order.controller.ts
var getRouteParam6 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus36.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var placeOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.placeOrderOnDB(
    req.user?.id,
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Order placed successfully.",
    statusCode: httpStatus36.CREATED,
    data: result
  });
});
var placeGuestOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.placeGuestOrderOnDB(
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Guest order placed successfully.",
    statusCode: httpStatus36.CREATED,
    data: result
  });
});
var getGuestOrderDetails = catchAsync_default(
  async (req, res) => {
    const result = await OrderServices.getGuestOrderDetailsFromDB(
      req.body
    );
    sendResponse(res, {
      success: true,
      message: "Guest order retrieved successfully.",
      statusCode: httpStatus36.OK,
      data: result
    });
  }
);
var getMyOrders = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getMyOrdersFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Your orders retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getOrders = catchAsync_default(async (req, res) => {
  const query = req.query;
  const result = req.user?.role === "CUSTOMER" ? await OrderServices.getMyOrdersFromDB(req.user?.id, query) : await OrderServices.getAllOrdersFromDB(query);
  sendResponse(res, {
    success: true,
    message: "Orders retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getMyOrderDetails = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getMyOrderDetailsFromDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getMyOrderByNumber = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getMyOrderByNumberFromDB(
    req.user?.id,
    getRouteParam6(req, "orderNumber")
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var cancelMyOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.cancelMyOrderOnDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order cancelled successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getAllOrders = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getAllOrdersFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Orders retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getOrderDetails = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getOrderDetailsForActorFromDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var getOrderByNumber2 = catchAsync_default(async (req, res) => {
  const result = await OrderServices.getOrderByNumberForActorFromDB(
    req.user?.id,
    getRouteParam6(req, "orderNumber")
  );
  sendResponse(res, {
    success: true,
    message: "Order retrieved successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var updateOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.updateOrderOnDB(
    req.user?.id,
    getRouteParam6(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Order updated successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var updateOrderStatus = catchAsync_default(async (req, res) => {
  const { status } = req.body;
  const result = await OrderServices.updateOrderStatusOnDB(
    req.user?.id,
    getRouteParam6(req, "id"),
    status
  );
  sendResponse(res, {
    success: true,
    message: "Order status updated successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var confirmOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.confirmOrderOnDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order confirmed successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var cancelOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.cancelOrderForActorOnDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order cancelled successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var deleteOrder = catchAsync_default(async (req, res) => {
  const result = await OrderServices.deleteOrderFromDB(
    req.user?.id,
    getRouteParam6(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order deleted successfully.",
    statusCode: httpStatus36.OK,
    data: result
  });
});
var OrderController = {
  placeOrder,
  placeGuestOrder,
  getGuestOrderDetails,
  getOrders,
  getMyOrders,
  getMyOrderDetails,
  getMyOrderByNumber,
  cancelMyOrder,
  getAllOrders,
  getOrderDetails,
  getOrderByNumber: getOrderByNumber2,
  updateOrder,
  updateOrderStatus,
  confirmOrder,
  cancelOrder,
  deleteOrder
};

// src/modules/orderItem/orderItem.controller.ts
import httpStatus38 from "http-status";

// src/modules/orderItem/orderItem.service.ts
import httpStatus37 from "http-status";
var orderItemInclude = {
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      createdAt: true
    }
  },
  variant: {
    select: {
      id: true,
      sku: true,
      color: true,
      size: true,
      product: { select: { id: true, name: true, slug: true } }
    }
  }
};
var requireUserId4 = (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus37.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var ensureOrderExists = async (orderId) => {
  const order = await prisma.orders.findUnique({
    where: { id: orderId },
    select: { id: true }
  });
  if (!order) throw new appError_default(httpStatus37.NOT_FOUND, "Order not found.");
};
var getWhere = (query, userId) => ({
  ...query.orderId && { orderId: query.orderId },
  ...query.variantId && { variantId: query.variantId },
  ...query.orderStatus || userId ? {
    order: {
      is: {
        ...query.orderStatus && { status: query.orderStatus },
        ...userId && { userId }
      }
    }
  } : {},
  ...query.createdAtFrom || query.createdAtTo ? {
    createdAt: {
      ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
      ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
    }
  } : {},
  ...query.searchTerm && {
    OR: [
      { productName: { contains: query.searchTerm, mode: "insensitive" } },
      { productSlug: { contains: query.searchTerm, mode: "insensitive" } },
      { sku: { contains: query.searchTerm, mode: "insensitive" } },
      { variantName: { contains: query.searchTerm, mode: "insensitive" } },
      {
        order: {
          is: {
            orderNumber: {
              contains: query.searchTerm,
              mode: "insensitive"
            }
          }
        }
      }
    ]
  }
});
var listItems = async (query, userId) => {
  const where = getWhere(query, userId);
  const [result, total] = await Promise.all([
    prisma.orderItems.findMany({
      where,
      include: orderItemInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.orderItems.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getMyOrderItemsFromDB = async (userId, orderId, query) => {
  const ownerId = requireUserId4(userId);
  const order = await prisma.orders.findFirst({
    where: { id: orderId, userId: ownerId },
    select: { id: true }
  });
  if (!order) throw new appError_default(httpStatus37.NOT_FOUND, "Order not found.");
  return listItems({ ...query, orderId }, ownerId);
};
var getAllOrderItemsFromDB = (query) => listItems(query);
var getOrderItemsByOrderIdFromDB = async (orderId, query) => {
  await ensureOrderExists(orderId);
  return listItems({ ...query, orderId });
};
var getMyOrderItemDetailsFromDB = async (userId, id) => {
  const item = await prisma.orderItems.findFirst({
    where: {
      id,
      order: { is: { userId: requireUserId4(userId) } }
    },
    include: orderItemInclude
  });
  if (!item) throw new appError_default(httpStatus37.NOT_FOUND, "Order item not found.");
  return item;
};
var getOrderItemByIdFromDB = async (id) => {
  const item = await prisma.orderItems.findUnique({
    where: { id },
    include: orderItemInclude
  });
  if (!item) throw new appError_default(httpStatus37.NOT_FOUND, "Order item not found.");
  return item;
};
var OrderItemServices = {
  getMyOrderItemsFromDB,
  getAllOrderItemsFromDB,
  getOrderItemsByOrderIdFromDB,
  getMyOrderItemDetailsFromDB,
  getOrderItemByIdFromDB
};

// src/modules/orderItem/orderItem.controller.ts
var getRouteParam7 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus38.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var getMyOrderItems = catchAsync_default(async (req, res) => {
  const result = await OrderItemServices.getMyOrderItemsFromDB(
    req.user?.id,
    getRouteParam7(req, "orderId"),
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Your order items retrieved successfully.",
    statusCode: httpStatus38.OK,
    data: result
  });
});
var getMyOrderItemDetails = catchAsync_default(
  async (req, res) => {
    const result = await OrderItemServices.getMyOrderItemDetailsFromDB(
      req.user?.id,
      getRouteParam7(req, "id")
    );
    sendResponse(res, {
      success: true,
      message: "Order item retrieved successfully.",
      statusCode: httpStatus38.OK,
      data: result
    });
  }
);
var getAllOrderItems = catchAsync_default(async (req, res) => {
  const result = await OrderItemServices.getAllOrderItemsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Order items retrieved successfully.",
    statusCode: httpStatus38.OK,
    data: result
  });
});
var getOrderItemsByOrderId = catchAsync_default(
  async (req, res) => {
    const orderId = getRouteParam7(req, "orderId");
    const query = req.query;
    const result = req.user?.role === "CUSTOMER" ? await OrderItemServices.getMyOrderItemsFromDB(
      req.user?.id,
      orderId,
      query
    ) : await OrderItemServices.getOrderItemsByOrderIdFromDB(orderId, query);
    sendResponse(res, {
      success: true,
      message: "Order items retrieved successfully.",
      statusCode: httpStatus38.OK,
      data: result
    });
  }
);
var getOrderItemDetails = catchAsync_default(async (req, res) => {
  const result = await OrderItemServices.getOrderItemByIdFromDB(
    getRouteParam7(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order item retrieved successfully.",
    statusCode: httpStatus38.OK,
    data: result
  });
});
var OrderItemController = {
  getMyOrderItems,
  getMyOrderItemDetails,
  getAllOrderItems,
  getOrderItemsByOrderId,
  getOrderItemDetails
};

// src/modules/orderAddress/orderAddress.controller.ts
import httpStatus40 from "http-status";

// src/modules/orderAddress/orderAddress.service.ts
import httpStatus39 from "http-status";
var orderAddressInclude = {
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      createdAt: true
    }
  }
};
var requireUserId5 = (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus39.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var getWhere2 = (query) => ({
  ...query.orderId && { orderId: query.orderId },
  ...query.city && {
    city: { contains: query.city, mode: "insensitive" }
  },
  ...query.district && {
    district: { contains: query.district, mode: "insensitive" }
  },
  ...query.country && {
    country: { contains: query.country, mode: "insensitive" }
  },
  ...query.createdAtFrom || query.createdAtTo ? {
    createdAt: {
      ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
      ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
    }
  } : {},
  ...query.searchTerm && {
    OR: [
      { name: { contains: query.searchTerm, mode: "insensitive" } },
      { phone: { contains: query.searchTerm, mode: "insensitive" } },
      { addressLine: { contains: query.searchTerm, mode: "insensitive" } },
      { city: { contains: query.searchTerm, mode: "insensitive" } },
      { district: { contains: query.searchTerm, mode: "insensitive" } },
      {
        order: {
          is: {
            orderNumber: {
              contains: query.searchTerm,
              mode: "insensitive"
            }
          }
        }
      }
    ]
  }
});
var getAllOrderAddressesFromDB = async (query) => {
  const where = getWhere2(query);
  const [result, total] = await Promise.all([
    prisma.orderAddresses.findMany({
      where,
      include: orderAddressInclude,
      orderBy: { [query.sortBy]: query.sortOrder },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.orderAddresses.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getMyOrderAddressFromDB = async (userId, orderId) => {
  const address = await prisma.orderAddresses.findFirst({
    where: {
      orderId,
      order: { is: { userId: requireUserId5(userId) } }
    },
    include: orderAddressInclude
  });
  if (!address) {
    throw new appError_default(httpStatus39.NOT_FOUND, "Order address not found.");
  }
  return address;
};
var getOrderAddressByIdFromDB = async (id) => {
  const address = await prisma.orderAddresses.findUnique({
    where: { id },
    include: orderAddressInclude
  });
  if (!address) {
    throw new appError_default(httpStatus39.NOT_FOUND, "Order address not found.");
  }
  return address;
};
var getOrderAddressByOrderIdFromDB = async (orderId) => {
  const address = await prisma.orderAddresses.findUnique({
    where: { orderId },
    include: orderAddressInclude
  });
  if (!address) {
    throw new appError_default(httpStatus39.NOT_FOUND, "Order address not found.");
  }
  return address;
};
var updateOrderAddressOnDB = async (userId, id, payload) => prisma.$transaction(async (tx) => {
  if (!userId) {
    throw new appError_default(httpStatus39.UNAUTHORIZED, "Authentication is required.");
  }
  const address = await tx.orderAddresses.findUnique({
    where: { id },
    include: { order: { select: { id: true, userId: true, status: true } } }
  });
  if (!address) throw new appError_default(httpStatus39.NOT_FOUND, "Order address not found.");
  const actor = await tx.users.findUnique({
    where: { id: userId },
    select: { role: true }
  });
  const isManager = actor?.role === "ADMIN" || actor?.role === "SUPER_ADMIN";
  if (!isManager && address.order.userId !== userId) {
    throw new appError_default(httpStatus39.NOT_FOUND, "Order address not found.");
  }
  if (address.order.status !== "PENDING" && address.order.status !== "CONFIRMED") {
    throw new appError_default(
      httpStatus39.CONFLICT,
      "Order address cannot be changed after shipment preparation."
    );
  }
  return tx.orderAddresses.update({
    where: { id },
    data: payload
  });
});
var OrderAddressServices = {
  getAllOrderAddressesFromDB,
  getMyOrderAddressFromDB,
  getOrderAddressByIdFromDB,
  getOrderAddressByOrderIdFromDB,
  updateOrderAddressOnDB
};

// src/modules/orderAddress/orderAddress.controller.ts
var getRouteParam8 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus40.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var getAllOrderAddresses = catchAsync_default(
  async (req, res) => {
    const result = await OrderAddressServices.getAllOrderAddressesFromDB(
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "Order addresses retrieved successfully.",
      statusCode: httpStatus40.OK,
      data: result
    });
  }
);
var getMyOrderAddress = catchAsync_default(async (req, res) => {
  const result = await OrderAddressServices.getMyOrderAddressFromDB(
    req.user?.id,
    getRouteParam8(req, "orderId")
  );
  sendResponse(res, {
    success: true,
    message: "Order address retrieved successfully.",
    statusCode: httpStatus40.OK,
    data: result
  });
});
var getOrderAddressById = catchAsync_default(async (req, res) => {
  const result = await OrderAddressServices.getOrderAddressByIdFromDB(
    getRouteParam8(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Order address retrieved successfully.",
    statusCode: httpStatus40.OK,
    data: result
  });
});
var getOrderAddressByOrderId = catchAsync_default(
  async (req, res) => {
    const orderId = getRouteParam8(req, "orderId");
    const result = req.user?.role === "CUSTOMER" ? await OrderAddressServices.getMyOrderAddressFromDB(
      req.user?.id,
      orderId
    ) : await OrderAddressServices.getOrderAddressByOrderIdFromDB(orderId);
    sendResponse(res, {
      success: true,
      message: "Order address retrieved successfully.",
      statusCode: httpStatus40.OK,
      data: result
    });
  }
);
var updateOrderAddress = catchAsync_default(async (req, res) => {
  const result = await OrderAddressServices.updateOrderAddressOnDB(
    req.user?.id,
    getRouteParam8(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Order address updated successfully.",
    statusCode: httpStatus40.OK,
    data: result
  });
});
var OrderAddressController = {
  getAllOrderAddresses,
  getMyOrderAddress,
  getOrderAddressById,
  getOrderAddressByOrderId,
  updateOrderAddress
};

// src/modules/order/order.validation.ts
import { z as z19 } from "zod";
var uuid3 = z19.string().uuid();
var dateQuery3 = z19.string().datetime({ offset: true });
var dateRange3 = (shape) => z19.object(shape).strict().refine(
  (query) => {
    const values = query;
    const from = values["createdAtFrom"];
    const to = values["createdAtTo"];
    return typeof from !== "string" || typeof to !== "string" || new Date(from).getTime() <= new Date(to).getTime();
  },
  {
    message: "createdAtFrom cannot exceed createdAtTo.",
    path: ["createdAtTo"]
  }
);
var orderAddressSnapshotSchema = z19.object({
  name: z19.string().trim().min(1).max(50),
  phone: z19.string().trim().min(1).max(15),
  addressLine: z19.string().trim().min(1).max(100),
  city: z19.string().trim().min(1).max(30),
  district: z19.string().trim().min(1).max(30),
  postalCode: z19.string().trim().max(15),
  country: z19.string().trim().min(1).max(30),
  landmark: z19.string().trim().max(500),
  deliveryInstructions: z19.string().trim().max(200).nullable().optional()
}).strict();
var createOrderSchema = z19.object({
  source: z19.enum(["CART", "CHECKOUT"]),
  paymentMethod: z19.enum(["CASH_ON", "CARD", "MOBILE_BANKING"]).default("CASH_ON"),
  addressId: uuid3.optional(),
  shippingAddress: jsonParser(orderAddressSnapshotSchema.optional()),
  items: jsonParser(
    z19.array(
      z19.object({
        variantId: uuid3,
        quantity: z19.coerce.number().int().positive().max(1e6)
      }).strict()
    ).min(1).max(100).refine(
      (items) => new Set(items.map((item) => item.variantId)).size === items.length,
      "A variant can only appear once in a checkout."
    ).optional()
  ),
  couponCode: z19.string().trim().min(1).max(30).optional(),
  customerNote: z19.string().trim().max(200).nullable().optional()
}).strict().superRefine((payload, ctx) => {
  if (Number(payload.addressId !== void 0) + Number(payload.shippingAddress !== void 0) !== 1) {
    ctx.addIssue({
      code: "custom",
      message: "Provide either addressId or shippingAddress, but not both.",
      path: ["shippingAddress"]
    });
  }
  if (payload.source === "CART" && payload.items !== void 0) {
    ctx.addIssue({
      code: "custom",
      message: "items must not be provided when source is CART.",
      path: ["items"]
    });
  }
  if (payload.source === "CHECKOUT" && payload.items === void 0) {
    ctx.addIssue({
      code: "custom",
      message: "items are required when source is CHECKOUT.",
      path: ["items"]
    });
  }
});
var updateOrderSchema = z19.object({
  customerName: z19.string().trim().min(1).max(50).optional(),
  customerEmail: z19.string().trim().email().max(50).optional(),
  customerPhone: z19.string().trim().min(1).max(15).optional(),
  customerNote: z19.string().trim().max(200).nullable().optional(),
  adminNote: z19.string().trim().max(200).nullable().optional()
}).strict().refine((payload) => Object.keys(payload).length > 0, {
  message: "Provide at least one permitted order field to update."
});
var updateOrderStatusSchema = z19.object({ status: z19.enum(OrderStatus) }).strict();
var orderIdParamsSchema = z19.object({ id: uuid3 }).strict();
var orderByIdParamsSchema = z19.object({ orderId: uuid3 }).strict();
var orderNumberParamsSchema = z19.object({ orderNumber: z19.string().trim().min(1).max(15) }).strict();
var getOrdersQuerySchema = dateRange3({
  page: z19.coerce.number().int().min(ORDER_DEFAULT_PAGE).max(1e6).default(ORDER_DEFAULT_PAGE),
  limit: z19.coerce.number().int().min(1).max(ORDER_MAX_LIMIT).default(ORDER_DEFAULT_LIMIT),
  sortBy: z19.enum(ORDER_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z19.enum(["asc", "desc"]).default("desc"),
  searchTerm: z19.string().trim().max(100).optional(),
  status: z19.enum(OrderStatus).optional(),
  userId: uuid3.optional(),
  createdAtFrom: dateQuery3.optional(),
  createdAtTo: dateQuery3.optional()
});
var guestOrderSchema = createOrderSchema.extend({
  customerName: z19.string().trim().min(1).max(50),
  customerEmail: z19.string().trim().email().max(50),
  customerPhone: z19.string().trim().min(1).max(15)
}).superRefine((payload, ctx) => {
  if (payload.source !== "CHECKOUT") {
    ctx.addIssue({
      code: "custom",
      message: "Guest checkout requires source CHECKOUT.",
      path: ["source"]
    });
  }
  if (!payload.items?.length) {
    ctx.addIssue({
      code: "custom",
      message: "Guest checkout requires at least one item.",
      path: ["items"]
    });
  }
  if (payload.addressId !== void 0) {
    ctx.addIssue({
      code: "custom",
      message: "Guest checkout cannot use a saved address.",
      path: ["addressId"]
    });
  }
  if (payload.shippingAddress === void 0) {
    ctx.addIssue({
      code: "custom",
      message: "shippingAddress is required for guest checkout.",
      path: ["shippingAddress"]
    });
  }
});
var guestOrderLookupSchema = z19.object({
  orderNumber: z19.string().trim().min(1).max(15),
  customerEmail: z19.string().trim().email().max(50)
}).strict();

// src/modules/orderItem/orderItem.validation.ts
import { z as z20 } from "zod";

// src/modules/orderItem/orderItem.consts.ts
var ORDER_ITEM_DEFAULT_PAGE = 1;
var ORDER_ITEM_DEFAULT_LIMIT = 10;
var ORDER_ITEM_MAX_LIMIT = 100;
var ORDER_ITEM_SORTABLE_FIELDS = [
  "createdAt",
  "updatedAt",
  "productName",
  "quantity",
  "unitPrice",
  "totalPrice"
];

// src/modules/orderItem/orderItem.validation.ts
var uuid4 = z20.string().uuid();
var dateQuery4 = z20.string().datetime({ offset: true });
var dateRange4 = (shape) => z20.object(shape).strict().refine(
  (query) => {
    const values = query;
    const from = values["createdAtFrom"];
    const to = values["createdAtTo"];
    return typeof from !== "string" || typeof to !== "string" || new Date(from).getTime() <= new Date(to).getTime();
  },
  {
    message: "createdAtFrom cannot exceed createdAtTo.",
    path: ["createdAtTo"]
  }
);
var orderItemIdParamsSchema = z20.object({ id: uuid4 }).strict();
var orderItemsByOrderIdParamsSchema = z20.object({ orderId: uuid4 }).strict();
var getOrderItemsQuerySchema = dateRange4({
  page: z20.coerce.number().int().min(ORDER_ITEM_DEFAULT_PAGE).max(1e6).default(ORDER_ITEM_DEFAULT_PAGE),
  limit: z20.coerce.number().int().min(1).max(ORDER_ITEM_MAX_LIMIT).default(ORDER_ITEM_DEFAULT_LIMIT),
  sortBy: z20.enum(ORDER_ITEM_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z20.enum(["asc", "desc"]).default("desc"),
  searchTerm: z20.string().trim().max(100).optional(),
  orderId: uuid4.optional(),
  variantId: uuid4.optional(),
  orderStatus: z20.enum(OrderStatus).optional(),
  createdAtFrom: dateQuery4.optional(),
  createdAtTo: dateQuery4.optional()
});

// src/modules/order/order.routes.ts
var router16 = Router16();
var customerOnly = auth(UserRoles.CUSTOMER);
var adminOnly3 = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
var orderAccess = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN
);
router16.post(
  "/guest-checkout",
  uploadTextOnly(),
  validateRequest_default({ body: guestOrderSchema }),
  OrderController.placeGuestOrder
);
router16.post(
  "/guest/lookup",
  uploadTextOnly(),
  validateRequest_default({ body: guestOrderLookupSchema }),
  OrderController.getGuestOrderDetails
);
router16.post(
  "/",
  customerOnly,
  uploadTextOnly(),
  validateRequest_default({ body: createOrderSchema }),
  OrderController.placeOrder
);
router16.get(
  "/my",
  customerOnly,
  validateRequest_default({ query: getOrdersQuerySchema }),
  OrderController.getMyOrders
);
router16.get(
  "/my/number/:orderNumber",
  customerOnly,
  validateRequest_default({ params: orderNumberParamsSchema }),
  OrderController.getMyOrderByNumber
);
router16.get(
  "/my/:id",
  customerOnly,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.getMyOrderDetails
);
router16.patch(
  "/my/:id/cancel",
  customerOnly,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.cancelMyOrder
);
router16.get(
  "/",
  orderAccess,
  validateRequest_default({ query: getOrdersQuerySchema }),
  OrderController.getOrders
);
router16.get(
  "/number/:orderNumber",
  orderAccess,
  validateRequest_default({ params: orderNumberParamsSchema }),
  OrderController.getOrderByNumber
);
router16.get(
  "/:orderId/items",
  orderAccess,
  validateRequest_default({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema
  }),
  OrderItemController.getOrderItemsByOrderId
);
router16.get(
  "/:orderId/address",
  orderAccess,
  validateRequest_default({ params: orderByIdParamsSchema }),
  OrderAddressController.getOrderAddressByOrderId
);
router16.get(
  "/:id",
  orderAccess,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.getOrderDetails
);
router16.patch(
  "/:id/update",
  adminOnly3,
  uploadTextOnly(),
  validateRequest_default({
    params: orderIdParamsSchema,
    body: updateOrderSchema
  }),
  OrderController.updateOrder
);
router16.patch(
  "/:id/status",
  adminOnly3,
  uploadTextOnly(),
  validateRequest_default({
    params: orderIdParamsSchema,
    body: updateOrderStatusSchema
  }),
  OrderController.updateOrderStatus
);
router16.patch(
  "/:id/confirm",
  adminOnly3,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.confirmOrder
);
router16.patch(
  "/:id/cancel",
  orderAccess,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.cancelOrder
);
router16.delete(
  "/:id/delete",
  adminOnly3,
  validateRequest_default({ params: orderIdParamsSchema }),
  OrderController.deleteOrder
);
var orderRoutes = router16;

// src/modules/orderItem/orderItem.routes.ts
import { Router as Router17 } from "express";
var router17 = Router17();
var customerOnly2 = auth(UserRoles.CUSTOMER);
var adminOnly4 = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
router17.get(
  "/my/order/:orderId",
  customerOnly2,
  validateRequest_default({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema
  }),
  OrderItemController.getMyOrderItems
);
router17.get(
  "/my/:id",
  customerOnly2,
  validateRequest_default({ params: orderItemIdParamsSchema }),
  OrderItemController.getMyOrderItemDetails
);
router17.get(
  "/",
  adminOnly4,
  validateRequest_default({ query: getOrderItemsQuerySchema }),
  OrderItemController.getAllOrderItems
);
router17.get(
  "/order/:orderId",
  adminOnly4,
  validateRequest_default({
    params: orderItemsByOrderIdParamsSchema,
    query: getOrderItemsQuerySchema
  }),
  OrderItemController.getOrderItemsByOrderId
);
router17.get(
  "/:id",
  adminOnly4,
  validateRequest_default({ params: orderItemIdParamsSchema }),
  OrderItemController.getOrderItemDetails
);
var orderItemRoutes = router17;

// src/modules/orderAddress/orderAddress.routes.ts
import { Router as Router18 } from "express";

// src/modules/orderAddress/orderAddress.validation.ts
import { z as z21 } from "zod";

// src/modules/orderAddress/orderAddress.consts.ts
var ORDER_ADDRESS_DEFAULT_PAGE = 1;
var ORDER_ADDRESS_DEFAULT_LIMIT = 10;
var ORDER_ADDRESS_MAX_LIMIT = 100;
var ORDER_ADDRESS_SORTABLE_FIELDS = [
  "createdAt",
  "updatedAt",
  "name",
  "city",
  "district",
  "country"
];

// src/modules/orderAddress/orderAddress.validation.ts
var uuid5 = z21.string().uuid();
var dateQuery5 = z21.string().datetime({ offset: true });
var dateRange5 = (shape) => z21.object(shape).strict().refine(
  (query) => {
    const values = query;
    const from = values["createdAtFrom"];
    const to = values["createdAtTo"];
    return typeof from !== "string" || typeof to !== "string" || new Date(from).getTime() <= new Date(to).getTime();
  },
  {
    message: "createdAtFrom cannot exceed createdAtTo.",
    path: ["createdAtTo"]
  }
);
var orderAddressIdParamsSchema = z21.object({ id: uuid5 }).strict();
var orderAddressByOrderIdParamsSchema = z21.object({ orderId: uuid5 }).strict();
var updateOrderAddressSchema = z21.object({
  name: z21.string().trim().min(1).max(50).optional(),
  phone: z21.string().trim().min(1).max(15).optional(),
  addressLine: z21.string().trim().min(1).max(100).optional(),
  city: z21.string().trim().min(1).max(30).optional(),
  district: z21.string().trim().min(1).max(30).optional(),
  postalCode: z21.string().trim().max(15).optional(),
  country: z21.string().trim().min(1).max(30).optional(),
  landmark: z21.string().trim().max(500).optional(),
  deliveryInstructions: z21.string().trim().max(200).nullable().optional()
}).strict().refine((payload) => Object.keys(payload).length > 0, {
  message: "Provide at least one address field."
});
var getOrderAddressesQuerySchema = dateRange5({
  page: z21.coerce.number().int().min(ORDER_ADDRESS_DEFAULT_PAGE).max(1e6).default(ORDER_ADDRESS_DEFAULT_PAGE),
  limit: z21.coerce.number().int().min(1).max(ORDER_ADDRESS_MAX_LIMIT).default(ORDER_ADDRESS_DEFAULT_LIMIT),
  sortBy: z21.enum(ORDER_ADDRESS_SORTABLE_FIELDS).default("createdAt"),
  sortOrder: z21.enum(["asc", "desc"]).default("desc"),
  searchTerm: z21.string().trim().max(100).optional(),
  orderId: uuid5.optional(),
  city: z21.string().trim().max(30).optional(),
  district: z21.string().trim().max(30).optional(),
  country: z21.string().trim().max(30).optional(),
  createdAtFrom: dateQuery5.optional(),
  createdAtTo: dateQuery5.optional()
});

// src/modules/orderAddress/orderAddress.routes.ts
var router18 = Router18();
var customerOnly3 = auth(UserRoles.CUSTOMER);
var adminOnly5 = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
router18.get(
  "/my/order/:orderId",
  customerOnly3,
  validateRequest_default({ params: orderAddressByOrderIdParamsSchema }),
  OrderAddressController.getMyOrderAddress
);
router18.patch(
  "/:id",
  auth(UserRoles.CUSTOMER, UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: orderAddressIdParamsSchema,
    body: updateOrderAddressSchema
  }),
  OrderAddressController.updateOrderAddress
);
router18.get(
  "/",
  adminOnly5,
  validateRequest_default({ query: getOrderAddressesQuerySchema }),
  OrderAddressController.getAllOrderAddresses
);
router18.get(
  "/order/:orderId",
  adminOnly5,
  validateRequest_default({ params: orderAddressByOrderIdParamsSchema }),
  OrderAddressController.getOrderAddressByOrderId
);
router18.get(
  "/:id",
  adminOnly5,
  validateRequest_default({ params: orderAddressIdParamsSchema }),
  OrderAddressController.getOrderAddressById
);
var orderAddressRoutes = router18;

// src/modules/shipping/shipping.routes.ts
import { Router as Router19 } from "express";

// src/modules/shipping/shipping.controller.ts
import httpStatus42 from "http-status";

// src/modules/shipping/shipping.service.ts
import httpStatus41 from "http-status";

// src/modules/shipping/shipping.consts.ts
var SHIPPING_DEFAULT_PAGE = 1;
var SHIPPING_DEFAULT_LIMIT = 10;
var SHIPPING_MAX_LIMIT = 100;
var SHIPPING_STATUS_TRANSITIONS = {
  PENDING: ["CONFIRMED", "FAILED"],
  CONFIRMED: ["PICKED_UP", "FAILED"],
  PICKED_UP: ["IN_TRANSIT", "FAILED"],
  IN_TRANSIT: ["OUT_FOR_DELIVERY", "FAILED"],
  OUT_FOR_DELIVERY: ["DELIVERED", "FAILED"],
  DELIVERED: ["RETURNED"],
  FAILED: [],
  RETURNED: []
};

// src/modules/shipping/shipping.service.ts
var requireManager = async (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus41.UNAUTHORIZED, "Authentication is required.");
  }
  const actor = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!actor || actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus41.FORBIDDEN, "You cannot manage shipments.");
  }
  return actor.id;
};
var getMyShippingByOrderIdFromDB = async (userId, orderId) => {
  if (!userId) {
    throw new appError_default(httpStatus41.UNAUTHORIZED, "Authentication is required.");
  }
  const shipping = await prisma.shippings.findFirst({
    where: { orderId, order: { is: { userId } }, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } }
    }
  });
  if (!shipping) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  return shipping;
};
var getAllShippingsFromDB = async (query) => {
  const where = {
    isDeleted: false,
    ...query.status && { status: query.status },
    ...query.orderId && { orderId: query.orderId },
    ...query.trackingNumber && {
      trackingNumber: {
        contains: query.trackingNumber,
        mode: "insensitive"
      }
    },
    ...query.courierName && {
      courierName: {
        contains: query.courierName,
        mode: "insensitive"
      }
    },
    ...query.searchTerm && {
      OR: [
        {
          trackingNumber: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          consignmentId: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          courierName: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          order: {
            is: {
              orderNumber: {
                contains: query.searchTerm,
                mode: "insensitive"
              }
            }
          }
        }
      ]
    }
  };
  const [result, total] = await Promise.all([
    prisma.shippings.findMany({
      where,
      include: {
        order: {
          select: {
            id: true,
            orderNumber: true,
            status: true,
            customerName: true
          }
        }
      },
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.shippings.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getShippingByIdFromDB = async (id) => {
  const result = await prisma.shippings.findFirst({
    where: { id, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } }
    }
  });
  if (!result) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  return result;
};
var getShippingByOrderIdFromDB = async (orderId) => {
  const result = await prisma.shippings.findFirst({
    where: { orderId, isDeleted: false },
    include: {
      order: { select: { id: true, orderNumber: true, status: true } }
    }
  });
  if (!result) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  return result;
};
var trackShipmentFromDB = async (trackingNumber) => {
  const result = await prisma.shippings.findFirst({
    where: { trackingNumber, isDeleted: false },
    select: {
      courierName: true,
      courierService: true,
      trackingNumber: true,
      status: true,
      estimatedDelivery: true,
      shippingAt: true,
      deliveredAt: true,
      trackingUrl: true,
      deliveryNote: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  return result;
};
var updateShippingOnDB = async (userId, id, payload) => {
  await requireManager(userId);
  const shipping = await prisma.shippings.findFirst({
    where: { id, isDeleted: false },
    select: { id: true }
  });
  if (!shipping) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  return prisma.shippings.update({
    where: { id },
    data: {
      ...payload.courierName !== void 0 && {
        courierName: payload.courierName
      },
      ...payload.courierService !== void 0 && {
        courierService: payload.courierService
      },
      ...payload.trackingNumber !== void 0 && {
        trackingNumber: payload.trackingNumber
      },
      ...payload.consignmentId !== void 0 && {
        consignmentId: payload.consignmentId
      },
      ...payload.trackingUrl !== void 0 && {
        trackingUrl: payload.trackingUrl
      },
      ...payload.estimatedDelivery !== void 0 && {
        estimatedDelivery: payload.estimatedDelivery ? new Date(payload.estimatedDelivery) : null
      }
    }
  });
};
var updateShippingStatusOnDB = async (userId, id, status, deliveryNote) => prisma.$transaction(async (tx) => {
  await requireManager(userId);
  const shipping = await tx.shippings.findFirst({
    where: { id, isDeleted: false }
  });
  if (!shipping) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Shipment not found.");
  }
  if (shipping.status !== status) {
    const allowedTransitions = SHIPPING_STATUS_TRANSITIONS[shipping.status];
    if (!allowedTransitions.includes(status)) {
      throw new appError_default(
        httpStatus41.CONFLICT,
        `Shipment cannot transition from ${shipping.status} to ${status}.`
      );
    }
  }
  const order = await tx.orders.findUnique({
    where: { id: shipping.orderId },
    select: { status: true }
  });
  if (!order) {
    throw new appError_default(httpStatus41.NOT_FOUND, "Order not found.");
  }
  if (status === "PICKED_UP" && order.status !== "READY_TO_SHIP") {
    throw new appError_default(
      httpStatus41.CONFLICT,
      "The order must be ready to ship before courier pickup."
    );
  }
  if (status === "OUT_FOR_DELIVERY" && order.status !== "SHIPPED") {
    throw new appError_default(
      httpStatus41.CONFLICT,
      "The order must be shipped before it is out for delivery."
    );
  }
  if (status === "DELIVERED" && order.status !== "OUT_FOR_DELIVERY") {
    throw new appError_default(
      httpStatus41.CONFLICT,
      "The order must be out for delivery before delivery completion."
    );
  }
  if (status === "FAILED" && order.status !== "FAILED" || status === "RETURNED" && order.status !== "RETURNED") {
    throw new appError_default(
      httpStatus41.CONFLICT,
      "Update the order lifecycle before finalizing this shipment status."
    );
  }
  const updated = await tx.shippings.update({
    where: { id },
    data: {
      status,
      ...deliveryNote !== void 0 && { deliveryNote },
      ...status === "IN_TRANSIT" && shipping.shippingAt === null && { shippingAt: /* @__PURE__ */ new Date() },
      ...status === "DELIVERED" && { deliveredAt: /* @__PURE__ */ new Date() }
    }
  });
  if (status === "DELIVERED") {
    await tx.orders.update({
      where: { id: shipping.orderId },
      data: { status: "DELIVERED" }
    });
  } else if (status === "OUT_FOR_DELIVERY") {
    await tx.orders.update({
      where: { id: shipping.orderId },
      data: { status: "OUT_FOR_DELIVERY" }
    });
  } else if (status === "IN_TRANSIT") {
    if (order.status === "READY_TO_SHIP") {
      await tx.orders.update({
        where: { id: shipping.orderId },
        data: { status: "SHIPPED" }
      });
    }
  }
  if (status === "DELIVERED") {
    const payment = await tx.payments.findUnique({
      where: { orderId: shipping.orderId },
      select: { method: true, status: true }
    });
    if (payment?.method === "CASH_ON" && payment.status !== "PAID") {
      await tx.payments.update({
        where: { orderId: shipping.orderId },
        data: { status: "PAID" }
      });
    }
  }
  return updated;
});
var ShippingServices = {
  getMyShippingByOrderIdFromDB,
  getAllShippingsFromDB,
  getShippingByIdFromDB,
  getShippingByOrderIdFromDB,
  trackShipmentFromDB,
  updateShippingOnDB,
  updateShippingStatusOnDB
};

// src/modules/shipping/shipping.controller.ts
var getRouteParam9 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus42.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var getMyShippingByOrderId = catchAsync_default(
  async (req, res) => {
    const data = await ShippingServices.getMyShippingByOrderIdFromDB(
      req.user?.id,
      getRouteParam9(req, "orderId")
    );
    sendResponse(res, {
      success: true,
      message: "Shipment retrieved successfully.",
      statusCode: httpStatus42.OK,
      data
    });
  }
);
var getAllShippings = catchAsync_default(async (req, res) => {
  const data = await ShippingServices.getAllShippingsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Shipments retrieved successfully.",
    statusCode: httpStatus42.OK,
    data
  });
});
var getShippingById = catchAsync_default(async (req, res) => {
  const data = await ShippingServices.getShippingByIdFromDB(
    getRouteParam9(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Shipment retrieved successfully.",
    statusCode: httpStatus42.OK,
    data
  });
});
var getShippingByOrderId = catchAsync_default(
  async (req, res) => {
    const data = await ShippingServices.getShippingByOrderIdFromDB(
      getRouteParam9(req, "orderId")
    );
    sendResponse(res, {
      success: true,
      message: "Shipment retrieved successfully.",
      statusCode: httpStatus42.OK,
      data
    });
  }
);
var trackShipment = catchAsync_default(async (req, res) => {
  const data = await ShippingServices.trackShipmentFromDB(
    getRouteParam9(req, "trackingNumber")
  );
  sendResponse(res, {
    success: true,
    message: "Shipment tracking retrieved successfully.",
    statusCode: httpStatus42.OK,
    data
  });
});
var updateShipping = catchAsync_default(async (req, res) => {
  const data = await ShippingServices.updateShippingOnDB(
    req.user?.id,
    getRouteParam9(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Shipment updated successfully.",
    statusCode: httpStatus42.OK,
    data
  });
});
var updateShippingStatus = catchAsync_default(
  async (req, res) => {
    const body = req.body;
    const data = await ShippingServices.updateShippingStatusOnDB(
      req.user?.id,
      getRouteParam9(req, "id"),
      body.status,
      body.deliveryNote
    );
    sendResponse(res, {
      success: true,
      message: "Shipment status updated successfully.",
      statusCode: httpStatus42.OK,
      data
    });
  }
);
var ShippingController = {
  getMyShippingByOrderId,
  getAllShippings,
  getShippingById,
  getShippingByOrderId,
  trackShipment,
  updateShipping,
  updateShippingStatus
};

// src/modules/shipping/shipping.validation.ts
import { z as z22 } from "zod";
var uuid6 = z22.string().uuid();
var shippingIdParamsSchema = z22.object({ id: uuid6 }).strict();
var shippingOrderIdParamsSchema = z22.object({ orderId: uuid6 }).strict();
var shippingTrackingParamsSchema = z22.object({ trackingNumber: z22.string().trim().min(1).max(500) }).strict();
var getShippingsQuerySchema = z22.object({
  page: z22.coerce.number().int().min(SHIPPING_DEFAULT_PAGE).default(SHIPPING_DEFAULT_PAGE),
  limit: z22.coerce.number().int().min(1).max(SHIPPING_MAX_LIMIT).default(SHIPPING_DEFAULT_LIMIT),
  status: z22.enum(ShippingStatus).optional(),
  orderId: uuid6.optional(),
  trackingNumber: z22.string().trim().max(500).optional(),
  courierName: z22.string().trim().max(30).optional(),
  searchTerm: z22.string().trim().max(100).optional()
});
var updateShippingSchema = z22.object({
  courierName: z22.string().trim().max(30).nullable().optional(),
  courierService: z22.string().trim().max(30).nullable().optional(),
  trackingNumber: z22.string().trim().max(500).nullable().optional(),
  consignmentId: z22.string().trim().max(500).nullable().optional(),
  trackingUrl: z22.string().trim().url().max(500).nullable().optional(),
  estimatedDelivery: z22.string().datetime({ offset: true }).nullable().optional()
}).strict().refine((payload) => Object.keys(payload).length > 0, {
  message: "Provide at least one shipping field."
});
var updateShippingStatusSchema = z22.object({
  status: z22.enum(ShippingStatus),
  deliveryNote: z22.string().trim().max(200).nullable().optional()
}).strict();

// src/modules/shipping/shipping.routes.ts
var router19 = Router19();
router19.get(
  "/track/:trackingNumber",
  validateRequest_default({ params: shippingTrackingParamsSchema }),
  ShippingController.trackShipment
);
router19.get(
  "/my/order/:orderId",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ params: shippingOrderIdParamsSchema }),
  ShippingController.getMyShippingByOrderId
);
router19.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ query: getShippingsQuerySchema }),
  ShippingController.getAllShippings
);
router19.get(
  "/order/:orderId",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ params: shippingOrderIdParamsSchema }),
  ShippingController.getShippingByOrderId
);
router19.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ params: shippingIdParamsSchema }),
  ShippingController.getShippingById
);
router19.patch(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: shippingIdParamsSchema,
    body: updateShippingSchema
  }),
  ShippingController.updateShipping
);
router19.patch(
  "/:id/status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: shippingIdParamsSchema,
    body: updateShippingStatusSchema
  }),
  ShippingController.updateShippingStatus
);
var shippingRoutes = router19;

// src/modules/payment/payment.routes.ts
import { Router as Router20 } from "express";

// src/modules/payment/payment.controller.ts
import httpStatus44 from "http-status";

// src/modules/payment/payment.service.ts
import { randomBytes as randomBytes2 } from "crypto";
import httpStatus43 from "http-status";

// src/modules/payment/payment.consts.ts
var PAYMENT_DEFAULT_PAGE = 1;
var PAYMENT_DEFAULT_LIMIT = 10;
var PAYMENT_MAX_LIMIT = 100;
var PAYMENT_MAX_AMOUNT = 9999999999e-2;
var PAYMENT_REFUND_NUMBER_PREFIX = "R";
var PAYMENT_REFUND_NUMBER_LENGTH = 9;
var PAYMENT_VERIFICATION_STATUSES = [
  "PAID",
  "FAILED",
  "CANCELLED"
];
var REFUND_STATUS_TRANSITIONS = {
  PENDING: ["APPROVED", "REJECTED", "CANCELLED"],
  APPROVED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["COMPLETED", "FAILED"],
  COMPLETED: [],
  REJECTED: [],
  FAILED: [],
  CANCELLED: []
};
var REFUND_STATUS_UPDATE_VALUES = [
  "APPROVED",
  "PROCESSING",
  "COMPLETED",
  "REJECTED",
  "FAILED",
  "CANCELLED"
];

// src/modules/payment/payment.service.ts
var paymentSelect = {
  id: true,
  orderId: true,
  method: true,
  status: true,
  description: true,
  amount: true,
  currency: true,
  createdAt: true,
  updatedAt: true
};
var requireManager2 = async (userId, db = prisma) => {
  if (!userId) {
    throw new appError_default(httpStatus43.UNAUTHORIZED, "Authentication is required.");
  }
  const actor = await db.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!actor || actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus43.FORBIDDEN, "You cannot manage payments.");
  }
  return actor.id;
};
var lockPaymentById = async (tx, id) => {
  const existing = await tx.payments.findUnique({ where: { id } });
  if (!existing) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  const locked = await tx.payments.updateMany({
    where: { id, updatedAt: existing.updatedAt },
    data: { status: existing.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Payment changed concurrently. Please retry."
    );
  }
  const payment = await tx.payments.findUnique({ where: { id } });
  if (!payment) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  return payment;
};
var lockPaymentByOrderId = async (tx, orderId) => {
  const existing = await tx.payments.findUnique({ where: { orderId } });
  if (!existing) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment record not found.");
  }
  return lockPaymentById(tx, existing.id);
};
var getMyPaymentByOrderIdFromDB = async (userId, orderId) => {
  if (!userId) {
    throw new appError_default(httpStatus43.UNAUTHORIZED, "Authentication is required.");
  }
  const result = await prisma.payments.findFirst({
    where: { orderId, order: { is: { userId } } },
    select: paymentSelect
  });
  if (!result) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  return result;
};
var getAllPaymentsFromDB = async (query) => {
  const where = {
    ...query.status && { status: query.status },
    ...query.method && { method: query.method },
    ...query.orderId && { orderId: query.orderId },
    ...query.searchTerm && {
      OR: [
        {
          description: {
            contains: query.searchTerm,
            mode: "insensitive"
          }
        },
        {
          order: {
            is: {
              orderNumber: {
                contains: query.searchTerm,
                mode: "insensitive"
              }
            }
          }
        }
      ]
    }
  };
  const [result, total] = await Promise.all([
    prisma.payments.findMany({
      where,
      select: {
        ...paymentSelect,
        order: { select: { id: true, orderNumber: true, status: true } }
      },
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.payments.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getPaymentByIdFromDB = async (id) => {
  const result = await prisma.payments.findUnique({
    where: { id },
    select: paymentSelect
  });
  if (!result) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  return result;
};
var getPaymentByOrderIdFromDB = async (orderId) => {
  const result = await prisma.payments.findUnique({
    where: { orderId },
    select: paymentSelect
  });
  if (!result) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  return result;
};
var initiatePaymentOnDB = async (userId, orderId) => {
  if (!userId) {
    throw new appError_default(httpStatus43.UNAUTHORIZED, "Authentication is required.");
  }
  return prisma.$transaction(async (tx) => {
    const order = await tx.orders.findFirst({
      where: { id: orderId, userId },
      select: { id: true, status: true }
    });
    if (!order) {
      throw new appError_default(httpStatus43.NOT_FOUND, "Order not found.");
    }
    if (order.status === "CANCELLED" || order.status === "FAILED" || order.status === "DELIVERED") {
      throw new appError_default(
        httpStatus43.CONFLICT,
        "Payment cannot be initiated for this order."
      );
    }
    const payment = await lockPaymentByOrderId(tx, orderId);
    if (payment.method === "CASH_ON") {
      throw new appError_default(
        httpStatus43.CONFLICT,
        "Cash-on-delivery payments do not require initiation."
      );
    }
    if (payment.status === "PAID" || payment.status === "REFUNDED") {
      throw new appError_default(httpStatus43.CONFLICT, "Payment is already finalized.");
    }
    return tx.payments.update({
      where: { id: payment.id },
      data: { status: "PROCESSING" },
      select: paymentSelect
    });
  });
};
var verifyPaymentOnDB = async (userId, id, status, transactionReference) => prisma.$transaction(async (tx) => {
  await requireManager2(userId, tx);
  const payment = await lockPaymentById(tx, id);
  if (payment.method === "CASH_ON") {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Cash-on-delivery payments are marked paid when delivery is completed."
    );
  }
  if (payment.status !== "PROCESSING") {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Only a processing payment can be verified."
    );
  }
  const gatewayInfo = payment.gatewayInfo && typeof payment.gatewayInfo === "object" && !Array.isArray(payment.gatewayInfo) ? { ...payment.gatewayInfo } : {};
  if (transactionReference !== void 0) {
    gatewayInfo["transactionReference"] = transactionReference;
  }
  return tx.payments.update({
    where: { id },
    data: { status, gatewayInfo },
    select: paymentSelect
  });
});
var refundPaymentOnDB = async (userId, id, amount2, description) => prisma.$transaction(async (tx) => {
  await requireManager2(userId, tx);
  const lockedPayment = await lockPaymentById(tx, id);
  const payment = await tx.payments.findUnique({
    where: { id: lockedPayment.id },
    include: { refunds: true }
  });
  if (!payment) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Payment not found.");
  }
  if (payment.status !== "PAID") {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Only a fully paid payment with no prior refund can be refunded."
    );
  }
  if (payment.refunds) {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "This payment is already fully refunded."
    );
  }
  const refundAmount = new prismaNamespace_exports.Decimal(amount2 ?? payment.amount);
  if (refundAmount.greaterThan(payment.amount)) {
    throw new appError_default(
      httpStatus43.BAD_REQUEST,
      "Refund amount exceeds payment amount."
    );
  }
  const refundNumber = `${PAYMENT_REFUND_NUMBER_PREFIX}${randomBytes2(7).toString("hex").toUpperCase().slice(0, PAYMENT_REFUND_NUMBER_LENGTH)}`;
  const refund = await tx.refunds.create({
    data: {
      orderId: payment.orderId,
      paymentId: payment.id,
      refundNumber,
      amount: refundAmount,
      currency: payment.currency,
      ...description !== void 0 && { description },
      status: "PENDING",
      processedBy: null
    }
  });
  return refund;
});
var updateRefundStatusOnDB = async (userId, refundId, status) => prisma.$transaction(async (tx) => {
  const managerId = await requireManager2(userId, tx);
  if (status === "COMPLETED") {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Refund completion requires a confirmed payment gateway result."
    );
  }
  const existing = await tx.refunds.findUnique({
    where: { id: refundId },
    select: { id: true, status: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Refund not found.");
  }
  const locked = await tx.refunds.updateMany({
    where: { id: refundId, updatedAt: existing.updatedAt },
    data: { status: existing.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus43.CONFLICT,
      "Refund changed concurrently. Please retry."
    );
  }
  const refund = await tx.refunds.findUnique({
    where: { id: refundId },
    select: {
      id: true,
      status: true,
      processedAt: true,
      isDeleted: true
    }
  });
  if (!refund || refund.isDeleted) {
    throw new appError_default(httpStatus43.NOT_FOUND, "Refund not found.");
  }
  const allowedTransitions = REFUND_STATUS_TRANSITIONS[refund.status];
  if (!allowedTransitions.includes(status)) {
    throw new appError_default(
      httpStatus43.CONFLICT,
      `Refund cannot transition from ${refund.status} to ${status}.`
    );
  }
  const updatedRefund = await tx.refunds.update({
    where: { id: refundId },
    data: {
      status,
      ...status === "PROCESSING" && refund.processedAt === null && {
        processedBy: managerId,
        processedAt: /* @__PURE__ */ new Date()
      }
    }
  });
  return updatedRefund;
});
var PaymentServices = {
  getMyPaymentByOrderIdFromDB,
  getAllPaymentsFromDB,
  getPaymentByIdFromDB,
  getPaymentByOrderIdFromDB,
  initiatePaymentOnDB,
  verifyPaymentOnDB,
  refundPaymentOnDB,
  updateRefundStatusOnDB
};

// src/modules/payment/payment.controller.ts
var getRouteParam10 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus44.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var getMyPaymentByOrderId = catchAsync_default(
  async (req, res) => {
    const data = await PaymentServices.getMyPaymentByOrderIdFromDB(
      req.user?.id,
      getRouteParam10(req, "orderId")
    );
    sendResponse(res, {
      success: true,
      message: "Payment retrieved successfully.",
      statusCode: httpStatus44.OK,
      data
    });
  }
);
var getAllPayments = catchAsync_default(async (req, res) => {
  const data = await PaymentServices.getAllPaymentsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Payments retrieved successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var getPaymentById = catchAsync_default(async (req, res) => {
  const data = await PaymentServices.getPaymentByIdFromDB(
    getRouteParam10(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Payment retrieved successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var getPaymentByOrderId = catchAsync_default(async (req, res) => {
  const data = await PaymentServices.getPaymentByOrderIdFromDB(
    getRouteParam10(req, "orderId")
  );
  sendResponse(res, {
    success: true,
    message: "Payment retrieved successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var initiatePayment = catchAsync_default(async (req, res) => {
  const data = await PaymentServices.initiatePaymentOnDB(
    req.user?.id,
    getRouteParam10(req, "orderId")
  );
  sendResponse(res, {
    success: true,
    message: "Payment initiated successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var verifyPayment = catchAsync_default(async (req, res) => {
  const body = req.body;
  const data = await PaymentServices.verifyPaymentOnDB(
    req.user?.id,
    getRouteParam10(req, "id"),
    body.status,
    body.transactionReference
  );
  sendResponse(res, {
    success: true,
    message: "Payment verification updated successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var refundPayment = catchAsync_default(async (req, res) => {
  const body = req.body;
  const data = await PaymentServices.refundPaymentOnDB(
    req.user?.id,
    getRouteParam10(req, "id"),
    body.amount,
    body.description
  );
  sendResponse(res, {
    success: true,
    message: "Refund initiated successfully.",
    statusCode: httpStatus44.OK,
    data
  });
});
var updateRefundStatus = catchAsync_default(
  async (req, res) => {
    const body = req.body;
    const data = await PaymentServices.updateRefundStatusOnDB(
      req.user?.id,
      getRouteParam10(req, "id"),
      body.status
    );
    sendResponse(res, {
      success: true,
      message: "Refund status updated successfully.",
      statusCode: httpStatus44.OK,
      data
    });
  }
);
var PaymentController = {
  getMyPaymentByOrderId,
  getAllPayments,
  getPaymentById,
  getPaymentByOrderId,
  initiatePayment,
  verifyPayment,
  refundPayment,
  updateRefundStatus
};

// src/modules/payment/payment.validation.ts
import { z as z23 } from "zod";
var uuid7 = z23.string().uuid();
var paymentIdParamsSchema = z23.object({ id: uuid7 }).strict();
var paymentOrderIdParamsSchema = z23.object({ orderId: uuid7 }).strict();
var getPaymentsQuerySchema = z23.object({
  page: z23.coerce.number().int().min(PAYMENT_DEFAULT_PAGE).default(PAYMENT_DEFAULT_PAGE),
  limit: z23.coerce.number().int().min(1).max(PAYMENT_MAX_LIMIT).default(PAYMENT_DEFAULT_LIMIT),
  status: z23.enum(PaymentStatus).optional(),
  method: z23.enum(["CASH_ON", "CARD", "MOBILE_BANKING"]).optional(),
  orderId: uuid7.optional(),
  searchTerm: z23.string().trim().max(100).optional()
});
var initiatePaymentSchema = z23.object({}).strict();
var verifyPaymentSchema = z23.object({
  status: z23.enum(PAYMENT_VERIFICATION_STATUSES),
  transactionReference: z23.string().trim().min(1).max(200).optional()
}).strict();
var refundPaymentSchema = z23.object({
  amount: z23.coerce.number().positive().max(PAYMENT_MAX_AMOUNT).optional(),
  description: z23.string().trim().max(255).optional()
}).strict();
var updateRefundStatusSchema = z23.object({
  status: z23.enum(REFUND_STATUS_UPDATE_VALUES)
}).strict();

// src/modules/payment/payment.routes.ts
var router20 = Router20();
router20.get(
  "/my/order/:orderId",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ params: paymentOrderIdParamsSchema }),
  PaymentController.getMyPaymentByOrderId
);
router20.post(
  "/initiate/:orderId",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({
    params: paymentOrderIdParamsSchema,
    body: initiatePaymentSchema
  }),
  PaymentController.initiatePayment
);
router20.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ query: getPaymentsQuerySchema }),
  PaymentController.getAllPayments
);
router20.get(
  "/order/:orderId",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ params: paymentOrderIdParamsSchema }),
  PaymentController.getPaymentByOrderId
);
router20.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({ params: paymentIdParamsSchema }),
  PaymentController.getPaymentById
);
router20.patch(
  "/:id/verify",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: paymentIdParamsSchema,
    body: verifyPaymentSchema
  }),
  PaymentController.verifyPayment
);
router20.patch(
  "/:id/refund",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: paymentIdParamsSchema,
    body: refundPaymentSchema
  }),
  PaymentController.refundPayment
);
router20.patch(
  "/refund/:id/status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    params: paymentIdParamsSchema,
    body: updateRefundStatusSchema
  }),
  PaymentController.updateRefundStatus
);
var paymentRoutes = router20;

// src/modules/refund/refund.routes.ts
import { Router as Router21 } from "express";

// src/modules/refund/refund.controller.ts
import httpStatus46 from "http-status";

// src/modules/refund/refund.service.ts
import { randomBytes as randomBytes3 } from "crypto";
import httpStatus45 from "http-status";

// src/modules/refund/refund.consts.ts
var REFUND_DEFAULT_PAGE = 1;
var REFUND_DEFAULT_LIMIT = 10;
var REFUND_MAX_LIMIT = 100;
var REFUND_MAX_AMOUNT = 9999999999e-2;
var REFUND_NUMBER_PREFIX = "R";
var REFUND_NUMBER_LENGTH = 9;
var REFUND_TRANSITIONS = {
  PENDING: ["APPROVED", "REJECTED", "CANCELLED"],
  APPROVED: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["FAILED"],
  COMPLETED: [],
  REJECTED: [],
  FAILED: [],
  CANCELLED: []
};

// src/modules/refund/refund.service.ts
var refundSelect = {
  id: true,
  orderId: true,
  paymentId: true,
  refundNumber: true,
  amount: true,
  currency: true,
  description: true,
  status: true,
  gatewayRefundId: true,
  transactionReference: true,
  processedBy: true,
  requestedBy: true,
  processedAt: true,
  completedAt: true,
  createdAt: true,
  updatedAt: true,
  order: {
    select: {
      id: true,
      orderNumber: true,
      userId: true,
      status: true,
      totalAmount: true
    }
  },
  payment: {
    select: {
      id: true,
      status: true,
      amount: true,
      currency: true,
      method: true
    }
  }
};
var requireUser = async (userId, db = prisma) => {
  if (!userId) {
    throw new appError_default(httpStatus45.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await db.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!user) {
    throw new appError_default(httpStatus45.UNAUTHORIZED, "Active user not found.");
  }
  return user;
};
var requireManager3 = async (userId, db = prisma) => {
  const user = await requireUser(userId, db);
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus45.FORBIDDEN, "You cannot manage refunds.");
  }
  return user.id;
};
var makeRefundNumber = () => `${REFUND_NUMBER_PREFIX}${randomBytes3(7).toString("hex").toUpperCase().slice(0, REFUND_NUMBER_LENGTH)}`;
var createRefundRequestOnDB = async (userId, orderId, payload) => {
  const customerId = (await requireUser(userId)).id;
  try {
    return await prisma.$transaction(async (tx) => {
      const order = await tx.orders.findFirst({
        where: { id: orderId, userId: customerId, isDeleted: false },
        select: {
          id: true,
          payment: {
            select: {
              id: true,
              status: true,
              amount: true,
              currency: true,
              updatedAt: true
            }
          }
        }
      });
      if (!order) {
        throw new appError_default(httpStatus45.NOT_FOUND, "Order not found.");
      }
      const payment = order.payment;
      if (!payment) {
        throw new appError_default(
          httpStatus45.CONFLICT,
          "A refund requires a recorded payment."
        );
      }
      const locked = await tx.payments.updateMany({
        where: { id: payment.id, updatedAt: payment.updatedAt },
        data: { status: payment.status }
      });
      if (locked.count !== 1) {
        throw new appError_default(
          httpStatus45.CONFLICT,
          "Payment changed concurrently. Please retry."
        );
      }
      const currentPayment = await tx.payments.findUnique({
        where: { id: payment.id }
      });
      if (!currentPayment) {
        throw new appError_default(httpStatus45.NOT_FOUND, "Payment not found.");
      }
      if (currentPayment.status !== "PAID") {
        throw new appError_default(
          httpStatus45.CONFLICT,
          "Only a fully paid order can receive a refund request."
        );
      }
      const existing = await tx.refunds.findUnique({
        where: { orderId },
        select: { id: true }
      });
      if (existing) {
        throw new appError_default(
          httpStatus45.CONFLICT,
          "A refund request already exists for this order."
        );
      }
      const refundAmount = new prismaNamespace_exports.Decimal(
        payload.amount ?? currentPayment.amount
      );
      if (refundAmount.lessThanOrEqualTo(0) || refundAmount.greaterThan(REFUND_MAX_AMOUNT) || refundAmount.greaterThan(currentPayment.amount)) {
        throw new appError_default(
          httpStatus45.BAD_REQUEST,
          "Refund amount must be positive and no greater than the original payment."
        );
      }
      return tx.refunds.create({
        data: {
          orderId,
          paymentId: currentPayment.id,
          refundNumber: makeRefundNumber(),
          amount: refundAmount,
          currency: currentPayment.currency,
          ...payload.description !== void 0 && {
            description: payload.description
          },
          status: "PENDING",
          requestedBy: customerId
        },
        select: refundSelect
      });
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus45.CONFLICT,
        "A refund request already exists for this order or payment."
      );
    }
    throw error;
  }
};
var getRefundsFromDB = async (query) => {
  const and = [{ isDeleted: false }];
  if (query.status) and.push({ status: query.status });
  if (query.orderId) and.push({ orderId: query.orderId });
  if (query.userId) {
    and.push({
      OR: [
        { requestedBy: query.userId },
        { order: { is: { userId: query.userId } } }
      ]
    });
  }
  if (query.searchTerm) {
    and.push({
      OR: [
        { refundNumber: { contains: query.searchTerm, mode: "insensitive" } },
        { description: { contains: query.searchTerm, mode: "insensitive" } },
        {
          order: {
            is: {
              orderNumber: {
                contains: query.searchTerm,
                mode: "insensitive"
              }
            }
          }
        }
      ]
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    and.push({
      createdAt: {
        ...query.createdAtFrom && { gte: new Date(query.createdAtFrom) },
        ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
      }
    });
  }
  const where = { AND: and };
  const [result, total] = await Promise.all([
    prisma.refunds.findMany({
      where,
      select: refundSelect,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.refunds.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getMyRefundsFromDB = async (userId, query) => {
  const customerId = (await requireUser(userId)).id;
  const filters = await getRefundsFromDB({
    ...query,
    userId: customerId
  });
  return filters;
};
var getRefundByIdFromDB = async (userId, refundId) => {
  const actor = await requireUser(userId);
  const refund = await prisma.refunds.findFirst({
    where: { id: refundId, isDeleted: false },
    select: refundSelect
  });
  if (!refund) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  if (actor.role !== "ADMIN" && actor.role !== "SUPER_ADMIN" && refund.requestedBy !== actor.id && refund.order.userId !== actor.id) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  return refund;
};
var getRefundsByOrderIdFromDB = async (userId, orderId) => {
  const actor = await requireUser(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const refund = await prisma.refunds.findFirst({
    where: {
      orderId,
      isDeleted: false,
      ...!isManager && {
        OR: [{ requestedBy: actor.id }, { order: { is: { userId: actor.id } } }]
      }
    },
    select: refundSelect
  });
  if (!refund) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  return refund;
};
var getRefundsByUserIdFromDB = async (userId, customerId, query) => {
  await requireManager3(userId);
  return getRefundsFromDB({ ...query, userId: customerId });
};
var updateRefundOnDB = async (userId, refundId, payload) => prisma.$transaction(async (tx) => {
  const customerId = (await requireUser(userId, tx)).id;
  const refund = await tx.refunds.findFirst({
    where: {
      id: refundId,
      isDeleted: false,
      status: "PENDING",
      OR: [
        { requestedBy: customerId },
        { order: { is: { userId: customerId } } }
      ]
    },
    select: { id: true, updatedAt: true }
  });
  if (!refund) {
    throw new appError_default(
      httpStatus45.NOT_FOUND,
      "Pending refund request not found."
    );
  }
  const locked = await tx.refunds.updateMany({
    where: {
      id: refund.id,
      status: "PENDING",
      updatedAt: refund.updatedAt,
      isDeleted: false
    },
    data: { status: "PENDING" }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus45.CONFLICT,
      "Refund changed concurrently. Please retry."
    );
  }
  return tx.refunds.update({
    where: { id: refund.id },
    data: { description: payload.description },
    select: refundSelect
  });
});
var transitionRefundOnDB = async (userId, refundId, status) => prisma.$transaction(async (tx) => {
  const managerId = await requireManager3(userId, tx);
  const existing = await tx.refunds.findFirst({
    where: { id: refundId, isDeleted: false },
    select: { id: true, status: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  const locked = await tx.refunds.updateMany({
    where: { id: refundId, updatedAt: existing.updatedAt, isDeleted: false },
    data: { status: existing.status }
  });
  if (locked.count !== 1) {
    throw new appError_default(
      httpStatus45.CONFLICT,
      "Refund changed concurrently. Please retry."
    );
  }
  const refund = await tx.refunds.findFirst({
    where: { id: refundId, isDeleted: false },
    select: { id: true, status: true, processedAt: true }
  });
  if (!refund) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  const transitions = REFUND_TRANSITIONS[refund.status];
  if (!transitions.includes(status)) {
    throw new appError_default(
      httpStatus45.CONFLICT,
      `Refund cannot transition from ${refund.status} to ${status}.`
    );
  }
  return tx.refunds.update({
    where: { id: refundId },
    data: {
      status,
      ...status === "PROCESSING" && {
        processedBy: managerId,
        processedAt: /* @__PURE__ */ new Date()
      }
    },
    select: refundSelect
  });
});
var cancelMyRefundOnDB = async (userId, refundId) => prisma.$transaction(async (tx) => {
  const customerId = (await requireUser(userId, tx)).id;
  const existing = await tx.refunds.findFirst({
    where: {
      id: refundId,
      isDeleted: false,
      OR: [
        { requestedBy: customerId },
        { order: { is: { userId: customerId } } }
      ]
    },
    select: { id: true, status: true, updatedAt: true }
  });
  if (!existing) {
    throw new appError_default(httpStatus45.NOT_FOUND, "Refund not found.");
  }
  if (existing.status !== "PENDING") {
    throw new appError_default(
      httpStatus45.CONFLICT,
      "Only a pending refund request can be cancelled."
    );
  }
  const updated = await tx.refunds.updateMany({
    where: {
      id: refundId,
      status: "PENDING",
      updatedAt: existing.updatedAt,
      isDeleted: false
    },
    data: { status: "CANCELLED" }
  });
  if (updated.count !== 1) {
    throw new appError_default(
      httpStatus45.CONFLICT,
      "Refund changed concurrently. Please retry."
    );
  }
  return tx.refunds.findUniqueOrThrow({
    where: { id: refundId },
    select: refundSelect
  });
});
var getRefundStatsFromDB = async (userId, query) => {
  await requireManager3(userId);
  const where = {
    isDeleted: false,
    ...query.createdAtFrom || query.createdAtTo ? {
      createdAt: {
        ...query.createdAtFrom && {
          gte: new Date(query.createdAtFrom)
        },
        ...query.createdAtTo && { lte: new Date(query.createdAtTo) }
      }
    } : {}
  };
  const [total, byStatus, amount2] = await Promise.all([
    prisma.refunds.count({ where }),
    prisma.refunds.groupBy({
      by: ["status"],
      where,
      _count: { _all: true },
      _sum: { amount: true }
    }),
    prisma.refunds.aggregate({
      where: { ...where, status: "COMPLETED" },
      _sum: { amount: true }
    })
  ]);
  return {
    total,
    completedAmount: amount2._sum.amount ?? new prismaNamespace_exports.Decimal(0),
    byStatus: byStatus.map((row) => ({
      status: row.status,
      count: row._count._all,
      amount: row._sum.amount ?? new prismaNamespace_exports.Decimal(0)
    }))
  };
};
var RefundServices = {
  createRefundRequestOnDB,
  getRefundsFromDB,
  getMyRefundsFromDB,
  getRefundByIdFromDB,
  getRefundsByOrderIdFromDB,
  getRefundsByUserIdFromDB,
  updateRefundOnDB,
  transitionRefundOnDB,
  cancelMyRefundOnDB,
  getRefundStatsFromDB
};

// src/modules/refund/refund.controller.ts
var getRouteParam11 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus46.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createRefundRequest = catchAsync_default(
  async (req, res) => {
    const data = await RefundServices.createRefundRequestOnDB(
      req.user?.id,
      getRouteParam11(req, "orderId"),
      req.body
    );
    sendResponse(res, {
      success: true,
      message: "Refund request created successfully.",
      statusCode: httpStatus46.CREATED,
      data
    });
  }
);
var getRefunds = catchAsync_default(async (req, res) => {
  const data = await RefundServices.getRefundsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Refunds retrieved successfully.",
    statusCode: httpStatus46.OK,
    data: data.result,
    meta: data.meta
  });
});
var getMyRefunds = catchAsync_default(async (req, res) => {
  const data = await RefundServices.getMyRefundsFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Your refunds retrieved successfully.",
    statusCode: httpStatus46.OK,
    data: data.result,
    meta: data.meta
  });
});
var getRefundById = catchAsync_default(async (req, res) => {
  const data = await RefundServices.getRefundByIdFromDB(
    req.user?.id,
    getRouteParam11(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Refund retrieved successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var getRefundsByOrderId = catchAsync_default(
  async (req, res) => {
    const data = await RefundServices.getRefundsByOrderIdFromDB(
      req.user?.id,
      getRouteParam11(req, "orderId")
    );
    sendResponse(res, {
      success: true,
      message: "Refund retrieved successfully.",
      statusCode: httpStatus46.OK,
      data
    });
  }
);
var getRefundsByUserId = catchAsync_default(
  async (req, res) => {
    const data = await RefundServices.getRefundsByUserIdFromDB(
      req.user?.id,
      getRouteParam11(req, "userId"),
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "User refunds retrieved successfully.",
      statusCode: httpStatus46.OK,
      data: data.result,
      meta: data.meta
    });
  }
);
var updateRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.updateRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Refund request updated successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var approveRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id"),
    "APPROVED"
  );
  sendResponse(res, {
    success: true,
    message: "Refund request approved successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var rejectRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id"),
    "REJECTED"
  );
  sendResponse(res, {
    success: true,
    message: "Refund request rejected successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var processRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id"),
    "PROCESSING"
  );
  sendResponse(res, {
    success: true,
    message: "Refund processing started.",
    statusCode: httpStatus46.OK,
    data
  });
});
var failRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.transitionRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id"),
    "FAILED"
  );
  sendResponse(res, {
    success: true,
    message: "Refund marked as failed.",
    statusCode: httpStatus46.OK,
    data
  });
});
var cancelMyRefund = catchAsync_default(async (req, res) => {
  const data = await RefundServices.cancelMyRefundOnDB(
    req.user?.id,
    getRouteParam11(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Refund request cancelled successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var getRefundStats = catchAsync_default(async (req, res) => {
  const data = await RefundServices.getRefundStatsFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Refund statistics retrieved successfully.",
    statusCode: httpStatus46.OK,
    data
  });
});
var RefundController = {
  createRefundRequest,
  getRefunds,
  getMyRefunds,
  getRefundById,
  getRefundsByOrderId,
  getRefundsByUserId,
  updateRefund,
  approveRefund,
  rejectRefund,
  processRefund,
  failRefund,
  cancelMyRefund,
  getRefundStats
};

// src/modules/refund/refund.validation.ts
import { z as z24 } from "zod";
var uuid8 = z24.string().uuid();
var refundIdParamsSchema = z24.object({ id: uuid8 }).strict();
var refundOrderIdParamsSchema = z24.object({ orderId: uuid8 }).strict();
var refundUserIdParamsSchema = z24.object({ userId: uuid8 }).strict();
var createRefundSchema = z24.object({
  amount: z24.coerce.number().positive().max(REFUND_MAX_AMOUNT).optional(),
  description: z24.string().trim().max(255).optional()
}).strict();
var updateRefundSchema = z24.object({
  description: z24.string().trim().max(255).nullable()
}).strict();
var getRefundsQuerySchema = z24.object({
  page: z24.coerce.number().int().min(REFUND_DEFAULT_PAGE).default(REFUND_DEFAULT_PAGE),
  limit: z24.coerce.number().int().min(1).max(REFUND_MAX_LIMIT).default(REFUND_DEFAULT_LIMIT),
  status: z24.enum(RefundStatus).optional(),
  orderId: uuid8.optional(),
  userId: uuid8.optional(),
  searchTerm: z24.string().trim().min(1).max(100).optional(),
  createdAtFrom: z24.string().datetime({ offset: true }).optional(),
  createdAtTo: z24.string().datetime({ offset: true }).optional()
}).strict().refine(
  (query) => !query.createdAtFrom || !query.createdAtTo || new Date(query.createdAtFrom) <= new Date(query.createdAtTo),
  {
    message: "Start date must not be later than end date.",
    path: ["createdAtTo"]
  }
);
var refundStatsQuerySchema = z24.object({
  createdAtFrom: z24.string().datetime({ offset: true }).optional(),
  createdAtTo: z24.string().datetime({ offset: true }).optional()
}).strict().refine(
  (query) => !query.createdAtFrom || !query.createdAtTo || new Date(query.createdAtFrom) <= new Date(query.createdAtTo),
  {
    message: "Start date must not be later than end date.",
    path: ["createdAtTo"]
  }
);

// src/modules/refund/refund.routes.ts
var router21 = Router21();
var customerOrManager = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN
);
var managerOnly = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
router21.post(
  "/order/:orderId",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({
    params: refundOrderIdParamsSchema,
    body: createRefundSchema
  }),
  RefundController.createRefundRequest
);
router21.get(
  "/my",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ query: getRefundsQuerySchema }),
  RefundController.getMyRefunds
);
router21.get(
  "/stats",
  managerOnly,
  validateRequest_default({ query: refundStatsQuerySchema }),
  RefundController.getRefundStats
);
router21.get(
  "/order/:orderId",
  customerOrManager,
  validateRequest_default({ params: refundOrderIdParamsSchema }),
  RefundController.getRefundsByOrderId
);
router21.get(
  "/user/:userId",
  managerOnly,
  validateRequest_default({
    params: refundUserIdParamsSchema,
    query: getRefundsQuerySchema
  }),
  RefundController.getRefundsByUserId
);
router21.get(
  "/",
  managerOnly,
  validateRequest_default({ query: getRefundsQuerySchema }),
  RefundController.getRefunds
);
router21.get(
  "/:id",
  customerOrManager,
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.getRefundById
);
router21.patch(
  "/:id",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({
    params: refundIdParamsSchema,
    body: updateRefundSchema
  }),
  RefundController.updateRefund
);
router21.patch(
  "/:id/cancel",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.cancelMyRefund
);
router21.patch(
  "/:id/approve",
  managerOnly,
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.approveRefund
);
router21.patch(
  "/:id/reject",
  managerOnly,
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.rejectRefund
);
router21.patch(
  "/:id/process",
  managerOnly,
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.processRefund
);
router21.patch(
  "/:id/fail",
  managerOnly,
  validateRequest_default({ params: refundIdParamsSchema }),
  RefundController.failRefund
);
var refundRoutes = router21;

// src/modules/coupon/coupon.routes.ts
import { Router as Router22 } from "express";

// src/modules/coupon/coupon.controller.ts
import httpStatus48 from "http-status";

// src/modules/coupon/coupon.service.ts
import httpStatus47 from "http-status";
var requireManager4 = async (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus47.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { role: true }
  });
  if (!user || user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new appError_default(httpStatus47.FORBIDDEN, "You cannot manage coupons.");
  }
};
var toDate = (value) => value === null ? null : new Date(value);
var normalizeCode = (code) => code.trim().toUpperCase();
var assertDateRange = (startsAt, expiresAt) => {
  if (startsAt && expiresAt && startsAt > expiresAt) {
    throw new appError_default(
      httpStatus47.BAD_REQUEST,
      "Coupon start date must not be later than expiration date."
    );
  }
};
var createCouponOnDB = async (userId, payload) => {
  await requireManager4(userId);
  const code = normalizeCode(payload.code);
  const existing = await prisma.coupons.findFirst({
    where: { code: { equals: code, mode: "insensitive" } },
    select: { id: true }
  });
  if (existing) {
    throw new appError_default(
      httpStatus47.CONFLICT,
      "A coupon with this code already exists."
    );
  }
  assertDateRange(
    payload.startsAt === void 0 ? void 0 : toDate(payload.startsAt),
    payload.expiresAt === void 0 ? void 0 : toDate(payload.expiresAt)
  );
  try {
    return await prisma.coupons.create({
      data: {
        code,
        name: payload.name,
        type: payload.type,
        value: new prismaNamespace_exports.Decimal(payload.value),
        status: payload.status,
        ...payload.description !== void 0 && {
          description: payload.description
        },
        ...payload.maxDiscount !== void 0 && {
          maxDiscount: payload.maxDiscount === null ? null : new prismaNamespace_exports.Decimal(payload.maxDiscount)
        },
        ...payload.minOrderAmount !== void 0 && {
          minOrderAmount: payload.minOrderAmount === null ? null : new prismaNamespace_exports.Decimal(payload.minOrderAmount)
        },
        ...payload.usageLimit !== void 0 && {
          usageLimit: payload.usageLimit
        },
        ...payload.usagePerUser !== void 0 && {
          usagePerUser: payload.usagePerUser
        },
        ...payload.startsAt !== void 0 && {
          startsAt: toDate(payload.startsAt)
        },
        ...payload.expiresAt !== void 0 && {
          expiresAt: toDate(payload.expiresAt)
        },
        ...payload.firstOrderOnly !== void 0 && {
          firstOrderOnly: payload.firstOrderOnly
        }
      }
    });
  } catch (error) {
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new appError_default(
        httpStatus47.CONFLICT,
        "A coupon with this code already exists."
      );
    }
    throw error;
  }
};
var getCouponsFromDB = async (query, availability) => {
  const now = /* @__PURE__ */ new Date();
  const and = [{ isDeleted: false }];
  if (query.status) and.push({ status: query.status });
  if (query.type) and.push({ type: query.type });
  if (query.searchTerm) {
    and.push({
      OR: [
        { code: { contains: query.searchTerm, mode: "insensitive" } },
        { name: { contains: query.searchTerm, mode: "insensitive" } },
        { description: { contains: query.searchTerm, mode: "insensitive" } }
      ]
    });
  }
  if (availability === "active") {
    and.push(
      { status: "ACTIVE" },
      { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
      { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] }
    );
  } else if (availability === "expired") {
    and.push({
      OR: [{ status: "EXPIRES" }, { expiresAt: { lt: now } }]
    });
  } else if (availability === "upcoming") {
    and.push({ startsAt: { gt: now } });
  }
  const where = { AND: and };
  const [result, total] = await Promise.all([
    prisma.coupons.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.coupons.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getCouponByIdFromDB = async (id) => {
  const coupon = await prisma.coupons.findFirst({
    where: { id, isDeleted: false }
  });
  if (!coupon) {
    throw new appError_default(httpStatus47.NOT_FOUND, "Coupon not found.");
  }
  return coupon;
};
var getCouponByCodeFromDB = async (code) => {
  const coupon = await prisma.coupons.findFirst({
    where: {
      code: { equals: normalizeCode(code), mode: "insensitive" },
      isDeleted: false
    }
  });
  if (!coupon) {
    throw new appError_default(httpStatus47.NOT_FOUND, "Coupon not found.");
  }
  return coupon;
};
var updateCouponOnDB = async (userId, id, payload) => {
  await requireManager4(userId);
  const existing = await getCouponByIdFromDB(id);
  if (payload.code !== void 0) {
    const duplicate = await prisma.coupons.findFirst({
      where: {
        id: { not: id },
        code: { equals: normalizeCode(payload.code), mode: "insensitive" }
      },
      select: { id: true }
    });
    if (duplicate) {
      throw new appError_default(
        httpStatus47.CONFLICT,
        "A coupon with this code already exists."
      );
    }
  }
  const startsAt = payload.startsAt === void 0 ? existing.startsAt : toDate(payload.startsAt);
  const expiresAt = payload.expiresAt === void 0 ? existing.expiresAt : toDate(payload.expiresAt);
  assertDateRange(startsAt, expiresAt);
  const type = payload.type ?? existing.type;
  const value = payload.value === void 0 ? existing.value : new prismaNamespace_exports.Decimal(payload.value);
  if (type === "PERCENTAGE" && value.greaterThan(100)) {
    throw new appError_default(
      httpStatus47.BAD_REQUEST,
      "Percentage coupon value cannot exceed 100."
    );
  }
  return prisma.coupons.update({
    where: { id },
    data: {
      ...payload.code !== void 0 && {
        code: normalizeCode(payload.code)
      },
      ...payload.name !== void 0 && { name: payload.name },
      ...payload.description !== void 0 && {
        description: payload.description
      },
      ...payload.type !== void 0 && { type: payload.type },
      ...payload.value !== void 0 && {
        value: new prismaNamespace_exports.Decimal(payload.value)
      },
      ...payload.maxDiscount !== void 0 && {
        maxDiscount: payload.maxDiscount === null ? null : new prismaNamespace_exports.Decimal(payload.maxDiscount)
      },
      ...payload.minOrderAmount !== void 0 && {
        minOrderAmount: payload.minOrderAmount === null ? null : new prismaNamespace_exports.Decimal(payload.minOrderAmount)
      },
      ...payload.usageLimit !== void 0 && {
        usageLimit: payload.usageLimit
      },
      ...payload.usagePerUser !== void 0 && {
        usagePerUser: payload.usagePerUser
      },
      ...payload.startsAt !== void 0 && {
        startsAt: toDate(payload.startsAt)
      },
      ...payload.expiresAt !== void 0 && {
        expiresAt: toDate(payload.expiresAt)
      },
      ...payload.firstOrderOnly !== void 0 && {
        firstOrderOnly: payload.firstOrderOnly
      },
      ...payload.status !== void 0 && { status: payload.status }
    }
  });
};
var updateCouponStatusOnDB = async (userId, id, status) => {
  await requireManager4(userId);
  await getCouponByIdFromDB(id);
  return prisma.coupons.update({ where: { id }, data: { status } });
};
var deleteCouponOnDB = async (userId, id) => {
  await requireManager4(userId);
  await getCouponByIdFromDB(id);
  return prisma.coupons.update({
    where: { id },
    data: { isDeleted: true, status: "INACTIVE" }
  });
};
var ensureCouponAvailable = async (code, orderAmount, userId) => {
  const coupon = await prisma.coupons.findFirst({
    where: {
      code: { equals: normalizeCode(code), mode: "insensitive" },
      isDeleted: false
    }
  });
  if (!coupon) {
    throw new appError_default(httpStatus47.BAD_REQUEST, "Coupon code is not valid.");
  }
  const { discountAmount, currentUsageCount } = await calculateCouponDiscount(
    prisma,
    coupon,
    userId,
    orderAmount
  );
  return {
    coupon,
    discountAmount,
    currentUsageCount
  };
};
var validateCouponOnDB = async (userId, payload) => {
  const customerId = userId ? (await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true }
  }))?.id : void 0;
  if (userId && !customerId) {
    throw new appError_default(httpStatus47.UNAUTHORIZED, "Active user not found.");
  }
  const orderAmount = new prismaNamespace_exports.Decimal(payload.orderAmount);
  const { coupon, discountAmount, currentUsageCount } = await ensureCouponAvailable(payload.code, orderAmount, customerId);
  return {
    valid: true,
    couponId: coupon.id,
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    orderAmount,
    discountAmount,
    discountedOrderAmount: orderAmount.minus(discountAmount).toDecimalPlaces(2),
    remainingGlobalUses: coupon.usageLimit === null ? null : Math.max(0, coupon.usageLimit - currentUsageCount)
  };
};
var getCouponStatsFromDB = async (userId) => {
  await requireManager4(userId);
  const now = /* @__PURE__ */ new Date();
  const [total, active, inactive, expired, usageCount, discountTotal] = await Promise.all([
    prisma.coupons.count({ where: { isDeleted: false } }),
    prisma.coupons.count({
      where: {
        isDeleted: false,
        status: "ACTIVE",
        AND: [
          { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
          { OR: [{ expiresAt: null }, { expiresAt: { gte: now } }] }
        ]
      }
    }),
    prisma.coupons.count({
      where: { isDeleted: false, status: "INACTIVE" }
    }),
    prisma.coupons.count({
      where: {
        isDeleted: false,
        OR: [{ status: "EXPIRES" }, { expiresAt: { lt: now } }]
      }
    }),
    prisma.couponUsages.count({ where: { isDeleted: false } }),
    prisma.couponUsages.aggregate({
      where: { isDeleted: false },
      _sum: { discountAmount: true }
    })
  ]);
  return {
    total,
    active,
    inactive,
    expired,
    usageCount,
    discountTotal: discountTotal._sum.discountAmount ?? new prismaNamespace_exports.Decimal(0)
  };
};
var CouponServices = {
  createCouponOnDB,
  getCouponsFromDB,
  getCouponByIdFromDB,
  getCouponByCodeFromDB,
  updateCouponOnDB,
  updateCouponStatusOnDB,
  deleteCouponOnDB,
  validateCouponOnDB,
  ensureCouponAvailable,
  getCouponStatsFromDB
};

// src/modules/coupon/coupon.controller.ts
var getRouteParam12 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus48.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createCoupon = catchAsync_default(async (req, res) => {
  const data = await CouponServices.createCouponOnDB(
    req.user?.id,
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Coupon created successfully.",
    statusCode: httpStatus48.CREATED,
    data
  });
});
var getCoupons = catchAsync_default(async (req, res) => {
  const data = await CouponServices.getCouponsFromDB(
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Coupons retrieved successfully.",
    statusCode: httpStatus48.OK,
    data: data.result,
    meta: data.meta
  });
});
var getCouponsByAvailability = (availability, message) => catchAsync_default(async (req, res) => {
  const data = await CouponServices.getCouponsFromDB(
    req.query,
    availability
  );
  sendResponse(res, {
    success: true,
    message,
    statusCode: httpStatus48.OK,
    data: data.result,
    meta: data.meta
  });
});
var getActiveCoupons = getCouponsByAvailability(
  "active",
  "Active coupons retrieved successfully."
);
var getExpiredCoupons = getCouponsByAvailability(
  "expired",
  "Expired coupons retrieved successfully."
);
var getUpcomingCoupons = getCouponsByAvailability(
  "upcoming",
  "Upcoming coupons retrieved successfully."
);
var getCouponById = catchAsync_default(async (req, res) => {
  const data = await CouponServices.getCouponByIdFromDB(
    getRouteParam12(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon retrieved successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var getCouponByCode = catchAsync_default(async (req, res) => {
  const data = await CouponServices.getCouponByCodeFromDB(
    getRouteParam12(req, "code")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon retrieved successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var updateCoupon = catchAsync_default(async (req, res) => {
  const data = await CouponServices.updateCouponOnDB(
    req.user?.id,
    getRouteParam12(req, "id"),
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Coupon updated successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var updateCouponStatus = catchAsync_default(async (req, res) => {
  const body = req.body;
  const data = await CouponServices.updateCouponStatusOnDB(
    req.user?.id,
    getRouteParam12(req, "id"),
    body.status
  );
  sendResponse(res, {
    success: true,
    message: "Coupon status updated successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var deleteCoupon = catchAsync_default(async (req, res) => {
  const data = await CouponServices.deleteCouponOnDB(
    req.user?.id,
    getRouteParam12(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon deleted successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var validateCoupon = catchAsync_default(async (req, res) => {
  const data = await CouponServices.validateCouponOnDB(
    req.user?.id,
    req.body
  );
  sendResponse(res, {
    success: true,
    message: "Coupon is valid.",
    statusCode: httpStatus48.OK,
    data
  });
});
var getCouponStats = catchAsync_default(async (req, res) => {
  const data = await CouponServices.getCouponStatsFromDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: "Coupon statistics retrieved successfully.",
    statusCode: httpStatus48.OK,
    data
  });
});
var CouponController = {
  createCoupon,
  getCoupons,
  getActiveCoupons,
  getExpiredCoupons,
  getUpcomingCoupons,
  getCouponById,
  getCouponByCode,
  updateCoupon,
  updateCouponStatus,
  deleteCoupon,
  validateCoupon,
  getCouponStats
};

// src/modules/coupon/coupon.validation.ts
import { z as z25 } from "zod";

// src/modules/coupon/coupon.consts.ts
var COUPON_DEFAULT_PAGE = 1;
var COUPON_DEFAULT_LIMIT = 10;
var COUPON_MAX_LIMIT = 100;
var COUPON_MAX_AMOUNT = 9999999999e-2;

// src/modules/coupon/coupon.validation.ts
var uuid9 = z25.string().uuid();
var amount = z25.coerce.number().finite().min(0).max(COUPON_MAX_AMOUNT);
var positiveAmount = z25.coerce.number().finite().positive().max(COUPON_MAX_AMOUNT);
var dateTime = z25.string().datetime({ offset: true }).nullable().optional();
var couponFields = {
  code: z25.string().trim().min(1).max(30),
  name: z25.string().trim().min(1).max(50),
  description: z25.string().trim().max(255).nullable().optional(),
  type: z25.enum(CouponType),
  value: positiveAmount,
  maxDiscount: positiveAmount.nullable().optional(),
  minOrderAmount: amount.nullable().optional(),
  usageLimit: z25.coerce.number().int().positive().nullable().optional(),
  usagePerUser: z25.coerce.number().int().positive().nullable().optional(),
  startsAt: dateTime,
  expiresAt: dateTime,
  firstOrderOnly: jsonParser(z25.boolean().optional()),
  status: z25.enum(CouponStatus).optional()
};
var validateCouponDatesAndValue = (coupon, ctx) => {
  if (coupon.startsAt && coupon.expiresAt && new Date(coupon.startsAt) > new Date(coupon.expiresAt)) {
    ctx.addIssue({
      code: "custom",
      message: "Start date must not be later than expiration date.",
      path: ["expiresAt"]
    });
  }
  if (coupon.type === "PERCENTAGE" && coupon.value > 100) {
    ctx.addIssue({
      code: "custom",
      message: "Percentage coupon value cannot exceed 100.",
      path: ["value"]
    });
  }
};
var createCouponSchema = z25.object({
  ...couponFields,
  status: z25.enum(CouponStatus).optional().default("INACTIVE")
}).strict().superRefine(validateCouponDatesAndValue);
var updateCouponSchema = z25.object(couponFields).partial().strict().superRefine((coupon, ctx) => {
  if (Object.keys(coupon).length === 0) {
    ctx.addIssue({
      code: "custom",
      message: "At least one coupon field must be provided."
    });
  }
  if (coupon.type !== void 0 && coupon.value !== void 0) {
    validateCouponDatesAndValue(
      {
        type: coupon.type,
        value: coupon.value,
        ...coupon.startsAt !== void 0 && { startsAt: coupon.startsAt },
        ...coupon.expiresAt !== void 0 && {
          expiresAt: coupon.expiresAt
        }
      },
      ctx
    );
  }
  if (coupon.startsAt && coupon.expiresAt && new Date(coupon.startsAt) > new Date(coupon.expiresAt)) {
    ctx.addIssue({
      code: "custom",
      message: "Start date must not be later than expiration date.",
      path: ["expiresAt"]
    });
  }
});
var updateCouponStatusSchema = z25.object({ status: z25.enum(CouponStatus) }).strict();
var couponIdParamsSchema = z25.object({ id: uuid9 }).strict();
var userIdParamsSchema = z25.object({ userId: uuid9 }).strict();
var couponCodeParamsSchema = z25.object({ code: z25.string().trim().min(1).max(30) }).strict();
var couponIdQueryParamsSchema = z25.object({ couponId: uuid9 }).strict();
var couponUserParamsSchema = z25.object({ couponId: uuid9, userId: uuid9 }).strict();
var orderIdParamsSchema2 = z25.object({ orderId: uuid9 }).strict();
var getCouponsQuerySchema = z25.object({
  page: z25.coerce.number().int().min(COUPON_DEFAULT_PAGE).default(COUPON_DEFAULT_PAGE),
  limit: z25.coerce.number().int().min(1).max(COUPON_MAX_LIMIT).default(COUPON_DEFAULT_LIMIT),
  status: z25.enum(CouponStatus).optional(),
  type: z25.enum(CouponType).optional(),
  searchTerm: z25.string().trim().min(1).max(100).optional()
}).strict();
var validateCouponSchema = z25.object({
  code: z25.string().trim().min(1).max(30),
  orderAmount: z25.coerce.number().positive().max(COUPON_MAX_AMOUNT)
}).strict();
var getCouponUsagesQuerySchema = z25.object({
  page: z25.coerce.number().int().min(COUPON_DEFAULT_PAGE).default(COUPON_DEFAULT_PAGE),
  limit: z25.coerce.number().int().min(1).max(COUPON_MAX_LIMIT).default(COUPON_DEFAULT_LIMIT),
  couponId: uuid9.optional(),
  userId: uuid9.optional(),
  orderId: uuid9.optional(),
  couponCode: z25.string().trim().min(1).max(30).optional(),
  usedAtFrom: z25.string().datetime({ offset: true }).optional(),
  usedAtTo: z25.string().datetime({ offset: true }).optional()
}).strict().refine(
  (query) => !query.usedAtFrom || !query.usedAtTo || new Date(query.usedAtFrom) <= new Date(query.usedAtTo),
  {
    message: "Start date must not be later than end date.",
    path: ["usedAtTo"]
  }
);

// src/modules/coupon/coupon.routes.ts
var router22 = Router22();
var customerOrManager2 = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN
);
var managerOnly2 = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
router22.post(
  "/validate",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({ body: validateCouponSchema }),
  CouponController.validateCoupon
);
router22.get(
  "/active",
  validateRequest_default({ query: getCouponsQuerySchema }),
  CouponController.getActiveCoupons
);
router22.get(
  "/expired",
  managerOnly2,
  validateRequest_default({ query: getCouponsQuerySchema }),
  CouponController.getExpiredCoupons
);
router22.get(
  "/upcoming",
  managerOnly2,
  validateRequest_default({ query: getCouponsQuerySchema }),
  CouponController.getUpcomingCoupons
);
router22.get("/stats", managerOnly2, CouponController.getCouponStats);
router22.post(
  "/",
  managerOnly2,
  uploadTextOnly(),
  validateRequest_default({ body: createCouponSchema }),
  CouponController.createCoupon
);
router22.get(
  "/",
  managerOnly2,
  validateRequest_default({ query: getCouponsQuerySchema }),
  CouponController.getCoupons
);
router22.get(
  "/code/:code",
  customerOrManager2,
  validateRequest_default({ params: couponCodeParamsSchema }),
  CouponController.getCouponByCode
);
router22.get(
  "/:id",
  customerOrManager2,
  validateRequest_default({ params: couponIdParamsSchema }),
  CouponController.getCouponById
);
router22.patch(
  "/:id/status",
  managerOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: couponIdParamsSchema,
    body: updateCouponStatusSchema
  }),
  CouponController.updateCouponStatus
);
router22.patch(
  "/:id/update",
  managerOnly2,
  uploadTextOnly(),
  validateRequest_default({
    params: couponIdParamsSchema,
    body: updateCouponSchema
  }),
  CouponController.updateCoupon
);
router22.delete(
  "/:id/delete",
  managerOnly2,
  validateRequest_default({ params: couponIdParamsSchema }),
  CouponController.deleteCoupon
);
var couponRoutes = router22;

// src/modules/couponUsage/couponUsage.routes.ts
import { Router as Router23 } from "express";

// src/modules/couponUsage/couponUsage.controller.ts
import httpStatus50 from "http-status";

// src/modules/couponUsage/couponUsage.service.ts
import httpStatus49 from "http-status";
var couponUsageSelect = {
  id: true,
  couponId: true,
  userId: true,
  orderId: true,
  usedAt: true,
  couponCode: true,
  discountAmount: true,
  createdAt: true,
  updatedAt: true,
  coupon: {
    select: { id: true, code: true, name: true, type: true }
  },
  user: {
    select: { id: true, name: true, email: true }
  },
  order: {
    select: { id: true, orderNumber: true, userId: true, status: true }
  }
};
var requireUser2 = async (userId) => {
  if (!userId) {
    throw new appError_default(httpStatus49.UNAUTHORIZED, "Authentication is required.");
  }
  const user = await prisma.users.findFirst({
    where: { id: userId, status: "ACTIVE", isDeleted: false },
    select: { id: true, role: true }
  });
  if (!user) {
    throw new appError_default(httpStatus49.UNAUTHORIZED, "Active user not found.");
  }
  return user;
};
var requireManager5 = async (userId) => {
  const user = await requireUser2(userId);
  if (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus49.FORBIDDEN,
      "You cannot access coupon usage reports."
    );
  }
  return user;
};
var makeUsageWhere = (query) => ({
  isDeleted: false,
  ...query.couponId && { couponId: query.couponId },
  ...query.userId && { userId: query.userId },
  ...query.orderId && { orderId: query.orderId },
  ...query.couponCode && {
    couponCode: { contains: query.couponCode, mode: "insensitive" }
  },
  ...query.usedAtFrom || query.usedAtTo ? {
    usedAt: {
      ...query.usedAtFrom && { gte: new Date(query.usedAtFrom) },
      ...query.usedAtTo && { lte: new Date(query.usedAtTo) }
    }
  } : {}
});
var findUsages = async (where, query) => {
  const [result, total] = await Promise.all([
    prisma.couponUsages.findMany({
      where,
      select: couponUsageSelect,
      orderBy: { usedAt: "desc" },
      skip: (query.page - 1) * query.limit,
      take: query.limit
    }),
    prisma.couponUsages.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: query.page,
      limit: query.limit,
      totalPages: Math.ceil(total / query.limit)
    }
  };
};
var getCouponUsagesFromDB = async (userId, query) => {
  await requireManager5(userId);
  return findUsages(makeUsageWhere(query), query);
};
var getMyCouponUsagesFromDB = async (userId, query) => {
  const customer = await requireUser2(userId);
  return findUsages(
    { ...makeUsageWhere(query), userId: customer.id },
    query
  );
};
var getCouponUsageByIdFromDB = async (userId, usageId) => {
  const actor = await requireUser2(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const usage = await prisma.couponUsages.findFirst({
    where: {
      id: usageId,
      isDeleted: false,
      ...!isManager && {
        OR: [
          { userId: actor.id },
          { order: { is: { userId: actor.id } } }
        ]
      }
    },
    select: couponUsageSelect
  });
  if (!usage) {
    throw new appError_default(httpStatus49.NOT_FOUND, "Coupon usage record not found.");
  }
  return usage;
};
var getCouponUsagesByCouponIdFromDB = async (userId, couponId, query) => {
  await requireManager5(userId);
  return findUsages(
    { ...makeUsageWhere(query), couponId },
    query
  );
};
var getCouponUsagesByUserIdFromDB = async (userId, customerId, query) => {
  await requireManager5(userId);
  return findUsages(
    { ...makeUsageWhere(query), userId: customerId },
    query
  );
};
var getCouponUsagesByOrderIdFromDB = async (userId, orderId) => {
  const actor = await requireUser2(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  const usage = await prisma.couponUsages.findFirst({
    where: {
      orderId,
      isDeleted: false,
      ...!isManager && { order: { is: { userId: actor.id } } }
    },
    select: couponUsageSelect
  });
  if (!usage) {
    throw new appError_default(httpStatus49.NOT_FOUND, "Coupon usage record not found.");
  }
  return usage;
};
var getCouponUsageStatsFromDB = async (userId, query, couponId) => {
  await requireManager5(userId);
  const where = {
    ...makeUsageWhere(query),
    ...couponId && { couponId }
  };
  const [total, aggregate, byCoupon] = await Promise.all([
    prisma.couponUsages.count({ where }),
    prisma.couponUsages.aggregate({
      where,
      _sum: { discountAmount: true }
    }),
    prisma.couponUsages.groupBy({
      by: ["couponId"],
      where,
      _count: { _all: true },
      _sum: { discountAmount: true },
      orderBy: { couponId: "asc" }
    })
  ]);
  return {
    total,
    totalDiscount: aggregate._sum.discountAmount ?? new prismaNamespace_exports.Decimal(0),
    byCoupon
  };
};
var getCouponUsageCountFromDB = async (userId, couponId, customerId) => {
  const actor = await requireUser2(userId);
  const isManager = actor.role === "ADMIN" || actor.role === "SUPER_ADMIN";
  if (!isManager && customerId !== void 0 && customerId !== actor.id) {
    throw new appError_default(httpStatus49.FORBIDDEN, "You cannot view another user's usage count.");
  }
  const where = {
    couponId,
    isDeleted: false,
    ...!isManager && { userId: actor.id },
    ...isManager && customerId && { userId: customerId }
  };
  const count = await prisma.couponUsages.count({ where });
  return { couponId, ...customerId && { userId: customerId }, count };
};
var CouponUsageServices = {
  getCouponUsagesFromDB,
  getMyCouponUsagesFromDB,
  getCouponUsageByIdFromDB,
  getCouponUsagesByCouponIdFromDB,
  getCouponUsagesByUserIdFromDB,
  getCouponUsagesByOrderIdFromDB,
  getCouponUsageStatsFromDB,
  getCouponUsageCountFromDB
};

// src/modules/couponUsage/couponUsage.controller.ts
var getRouteParam13 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus50.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var getCouponUsages = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getCouponUsagesFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage records retrieved successfully.",
    statusCode: httpStatus50.OK,
    data: data.result,
    meta: data.meta
  });
});
var getMyCouponUsages = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getMyCouponUsagesFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Your coupon usage history retrieved successfully.",
    statusCode: httpStatus50.OK,
    data: data.result,
    meta: data.meta
  });
});
var getCouponUsageById = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getCouponUsageByIdFromDB(
    req.user?.id,
    getRouteParam13(req, "id")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage record retrieved successfully.",
    statusCode: httpStatus50.OK,
    data
  });
});
var getCouponUsagesByCouponId = catchAsync_default(
  async (req, res) => {
    const data = await CouponUsageServices.getCouponUsagesByCouponIdFromDB(
      req.user?.id,
      getRouteParam13(req, "couponId"),
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "Coupon usage history retrieved successfully.",
      statusCode: httpStatus50.OK,
      data: data.result,
      meta: data.meta
    });
  }
);
var getCouponUsagesByUserId = catchAsync_default(
  async (req, res) => {
    const data = await CouponUsageServices.getCouponUsagesByUserIdFromDB(
      req.user?.id,
      getRouteParam13(req, "userId"),
      req.query
    );
    sendResponse(res, {
      success: true,
      message: "User coupon usage history retrieved successfully.",
      statusCode: httpStatus50.OK,
      data: data.result,
      meta: data.meta
    });
  }
);
var getCouponUsagesByOrderId = catchAsync_default(
  async (req, res) => {
    const data = await CouponUsageServices.getCouponUsagesByOrderIdFromDB(
      req.user?.id,
      getRouteParam13(req, "orderId")
    );
    sendResponse(res, {
      success: true,
      message: "Order coupon usage retrieved successfully.",
      statusCode: httpStatus50.OK,
      data
    });
  }
);
var getCouponUsageStats = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getCouponUsageStatsFromDB(
    req.user?.id,
    req.query
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage statistics retrieved successfully.",
    statusCode: httpStatus50.OK,
    data
  });
});
var getCouponStats2 = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getCouponUsageStatsFromDB(
    req.user?.id,
    req.query,
    getRouteParam13(req, "couponId")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage statistics retrieved successfully.",
    statusCode: httpStatus50.OK,
    data
  });
});
var getCouponUsageCount = catchAsync_default(async (req, res) => {
  const data = await CouponUsageServices.getCouponUsageCountFromDB(
    req.user?.id,
    getRouteParam13(req, "couponId")
  );
  sendResponse(res, {
    success: true,
    message: "Coupon usage count retrieved successfully.",
    statusCode: httpStatus50.OK,
    data
  });
});
var getMyCouponUsageCount = catchAsync_default(
  async (req, res) => {
    const data = await CouponUsageServices.getCouponUsageCountFromDB(
      req.user?.id,
      getRouteParam13(req, "couponId")
    );
    sendResponse(res, {
      success: true,
      message: "Your coupon usage count retrieved successfully.",
      statusCode: httpStatus50.OK,
      data
    });
  }
);
var getUserCouponUsageCount = catchAsync_default(
  async (req, res) => {
    const data = await CouponUsageServices.getCouponUsageCountFromDB(
      req.user?.id,
      getRouteParam13(req, "couponId"),
      getRouteParam13(req, "userId")
    );
    sendResponse(res, {
      success: true,
      message: "User coupon usage count retrieved successfully.",
      statusCode: httpStatus50.OK,
      data
    });
  }
);
var CouponUsageController = {
  getCouponUsages,
  getMyCouponUsages,
  getCouponUsageById,
  getCouponUsagesByCouponId,
  getCouponUsagesByUserId,
  getCouponUsagesByOrderId,
  getCouponUsageStats,
  getCouponStats: getCouponStats2,
  getCouponUsageCount,
  getMyCouponUsageCount,
  getUserCouponUsageCount
};

// src/modules/couponUsage/couponUsage.routes.ts
var router23 = Router23();
var customerOrManager3 = auth(
  UserRoles.CUSTOMER,
  UserRoles.ADMIN,
  UserRoles.SUPER_ADMIN
);
var managerOnly3 = auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN);
router23.get(
  "/my",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getMyCouponUsages
);
router23.get(
  "/my/coupon/:couponId/count",
  auth(UserRoles.CUSTOMER),
  validateRequest_default({ params: couponIdQueryParamsSchema }),
  CouponUsageController.getMyCouponUsageCount
);
router23.get(
  "/stats",
  managerOnly3,
  validateRequest_default({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getCouponUsageStats
);
router23.get(
  "/coupon/:couponId/stats",
  managerOnly3,
  validateRequest_default({
    params: couponIdQueryParamsSchema,
    query: getCouponUsagesQuerySchema
  }),
  CouponUsageController.getCouponStats
);
router23.get(
  "/coupon/:couponId/count",
  managerOnly3,
  validateRequest_default({ params: couponIdQueryParamsSchema }),
  CouponUsageController.getCouponUsageCount
);
router23.get(
  "/coupon/:couponId/user/:userId/count",
  managerOnly3,
  validateRequest_default({ params: couponUserParamsSchema }),
  CouponUsageController.getUserCouponUsageCount
);
router23.get(
  "/coupon/:couponId",
  managerOnly3,
  validateRequest_default({
    params: couponIdQueryParamsSchema,
    query: getCouponUsagesQuerySchema
  }),
  CouponUsageController.getCouponUsagesByCouponId
);
router23.get(
  "/user/:userId",
  managerOnly3,
  validateRequest_default({
    params: userIdParamsSchema,
    query: getCouponUsagesQuerySchema
  }),
  CouponUsageController.getCouponUsagesByUserId
);
router23.get(
  "/order/:orderId",
  customerOrManager3,
  validateRequest_default({ params: orderIdParamsSchema2 }),
  CouponUsageController.getCouponUsagesByOrderId
);
router23.get(
  "/",
  managerOnly3,
  validateRequest_default({ query: getCouponUsagesQuerySchema }),
  CouponUsageController.getCouponUsages
);
router23.get(
  "/:id",
  customerOrManager3,
  validateRequest_default({ params: couponIdParamsSchema }),
  CouponUsageController.getCouponUsageById
);
var couponUsageRoutes = router23;

// src/modules/contactMessage/contactMessage.routes.ts
import { Router as Router24 } from "express";

// src/modules/contactMessage/contactMessage.service.ts
import httpStatus51 from "http-status";
var SubmitAMessageOnDB = async (performerId, messageData) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "CUSTOMER") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only customers can submit contact messages."
    );
  }
  const submitContactMessageSafePayload = {
    user: {
      connect: {
        id: performerId
      }
    },
    name: messageData.name,
    email: messageData.email,
    subject: messageData.subject,
    message: messageData.message,
    category: messageData.category,
    ...messageData.phone !== void 0 && {
      phone: messageData.phone
    }
  };
  const result = await prisma.contactMessages.create({
    data: submitContactMessageSafePayload,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      category: true,
      status: true,
      createdAt: true
    }
  });
  return result;
};
var GetAllContactMessagesFromDB = async (performerId, query) => {
  const {
    page,
    limit,
    sortBy,
    sortOrder,
    status,
    category,
    userId,
    searchTerm,
    isDeleted,
    createdAtFrom,
    createdAtTo
  } = query;
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const andConditions = [
    { isDeleted: toBoolean(isDeleted) ?? false }
  ];
  if (status) andConditions.push({ status });
  if (category) andConditions.push({ category });
  if (searchTerm) {
    andConditions.push({
      OR: [
        { email: { contains: searchTerm, mode: "insensitive" } },
        { name: { contains: searchTerm, mode: "insensitive" } },
        { message: { contains: searchTerm, mode: "insensitive" } }
      ]
    });
  }
  if (userId) andConditions.push({ userId });
  if (createdAtFrom || createdAtTo) {
    andConditions.push({
      createdAt: {
        ...createdAtFrom && { gte: new Date(createdAtFrom) },
        ...createdAtTo && { lte: new Date(createdAtTo) }
      }
    });
  }
  const where = { AND: andConditions };
  const [result, total] = await Promise.all([
    prisma.contactMessages.findMany({
      where,
      orderBy: { [sortBy || "createdAt"]: sortOrder || "desc" },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit)
    }),
    prisma.contactMessages.count({ where })
  ]);
  return {
    result,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit))
    }
  };
};
var GetSpecificContactMessageFromDB = async (performerId, messageId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  console.log({ performerId, messageId });
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const result = await prisma.contactMessages.findUnique({
    where: {
      id: messageId
    },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      category: true,
      subject: true,
      message: true,
      phone: true,
      adminNote: true,
      repliedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true,
      user: {
        select: {
          id: true,
          name: true,
          email: true
        }
      }
    }
  });
  if (!result) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  return result;
};
var UpdateSpecificContactMessageInDB = async (performerId, messageId, updateData) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  if (!messageId || !Object.keys(updateData).length) {
    throw new appError_default(
      httpStatus51.BAD_REQUEST,
      "Message ID and update data are required."
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const safePayload = {
    ...updateData.name !== void 0 && {
      name: updateData.name
    },
    ...updateData.email !== void 0 && {
      email: updateData.email
    },
    ...updateData.phone !== void 0 && {
      phone: updateData.phone
    },
    ...updateData.subject !== void 0 && {
      subject: updateData.subject
    },
    ...updateData.message !== void 0 && {
      message: updateData.message
    },
    ...updateData.category !== void 0 && {
      category: updateData.category
    },
    ...updateData.adminNote !== void 0 && {
      adminNote: updateData.adminNote
    },
    ...updateData.repliedAt !== void 0 && {
      repliedAt: updateData.repliedAt
    }
  };
  const result = await prisma.contactMessages.update({
    where: {
      id: messageId
    },
    data: safePayload,
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      subject: true,
      message: true,
      category: true,
      adminNote: true,
      repliedAt: true,
      isDeleted: true,
      createdAt: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  return result;
};
var ChangeContactMessageStatusInDB = async (performerId, messageId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  if (!messageId || !payload.status) {
    throw new appError_default(
      httpStatus51.BAD_REQUEST,
      "Message ID and status are required."
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId
    },
    select: {
      status: true
    }
  });
  if (!isMessageExists) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  if (isMessageExists.status === payload.status) {
    throw new appError_default(
      httpStatus51.BAD_REQUEST,
      "Contact message status is already set to the requested value."
    );
  }
  const result = await prisma.contactMessages.update({
    where: {
      id: messageId
    },
    data: { status: payload.status },
    select: {
      id: true,
      status: true,
      updatedAt: true
    }
  });
  if (!result) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  return result;
};
var MarkMessageAsReadInDB = async (performerId, messageId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  if (!messageId) {
    throw new appError_default(httpStatus51.BAD_REQUEST, "Message ID is required.");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId
    },
    select: {
      status: true
    }
  });
  if (!isMessageExists) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
};
var DeleteContactMessageFromDB = async (performerId, messageId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  if (!messageId) {
    throw new appError_default(httpStatus51.BAD_REQUEST, "Message ID is required.");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can submit contact messages."
    );
  }
  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
      isDeleted: false
    }
  });
  if (!isMessageExists) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  const result = await prisma.contactMessages.update({
    where: {
      id: messageId
    },
    data: {
      isDeleted: true
    },
    select: {
      isDeleted: true
    }
  });
  if (!result.isDeleted) {
    throw new appError_default(
      httpStatus51.INTERNAL_SERVER_ERROR,
      "Failed to delete contact message."
    );
  }
  return result;
};
var RestoreContactMessageInDB = async (performerId, messageId) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus51.UNAUTHORIZED,
      "Authentication required to submit a contact message."
    );
  }
  if (!messageId) {
    throw new appError_default(httpStatus51.BAD_REQUEST, "Message ID is required.");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus51.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus51.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus51.FORBIDDEN,
      "Only Admin can restore contact messages."
    );
  }
  const isMessageExists = await prisma.contactMessages.findUnique({
    where: {
      id: messageId,
      isDeleted: true
    }
  });
  if (!isMessageExists) {
    throw new appError_default(httpStatus51.NOT_FOUND, "Contact message not found.");
  }
  const result = await prisma.contactMessages.update({
    where: {
      id: messageId
    },
    data: {
      isDeleted: false
    },
    select: {
      isDeleted: true
    }
  });
  if (!result.isDeleted) {
    throw new appError_default(
      httpStatus51.INTERNAL_SERVER_ERROR,
      "Failed to restore contact message."
    );
  }
  return result;
};
var ContactMessageServices = {
  SubmitAMessageOnDB,
  GetAllContactMessagesFromDB,
  GetSpecificContactMessageFromDB,
  UpdateSpecificContactMessageInDB,
  ChangeContactMessageStatusInDB,
  MarkMessageAsReadInDB,
  DeleteContactMessageFromDB,
  RestoreContactMessageInDB
};

// src/modules/contactMessage/contactMessage.controller.ts
import httpStatus52 from "http-status";
var SubmitContactMessage = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const payload = req.body;
    const result = await ContactMessageServices.SubmitAMessageOnDB(
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Message submitted successfully!",
      statusCode: httpStatus52.CREATED,
      data: result
    });
  }
);
var GetAllContactMessages = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const query = req.query;
    const result = await ContactMessageServices.GetAllContactMessagesFromDB(
      id,
      query
    );
    sendResponse(res, {
      success: true,
      message: "Messages retrieved successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var GetSpecificContactMessage = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const result = await ContactMessageServices.GetSpecificContactMessageFromDB(
      id,
      messageId
    );
    sendResponse(res, {
      success: true,
      message: "Message retrieve successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var UpdateSpecificContactMessage = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const payload = req.body;
    const result = await ContactMessageServices.UpdateSpecificContactMessageInDB(
      id,
      messageId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Message updated successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var MarkMessageAsRead = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const result = await ContactMessageServices.MarkMessageAsReadInDB(
      id,
      messageId
    );
    sendResponse(res, {
      success: true,
      message: "Message updated successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var ChangeContactMessageStatus = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const payload = req.body;
    const result = await ContactMessageServices.ChangeContactMessageStatusInDB(
      id,
      messageId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: "Message status changed successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var DeleteContactMessage = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const result = await ContactMessageServices.DeleteContactMessageFromDB(
      id,
      messageId
    );
    sendResponse(res, {
      success: true,
      message: "Message deleted successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var RestoreContactMessage = catchAsync_default(
  async (req, res, next) => {
    const id = req.user?.id;
    const messageId = req.params.id;
    const result = await ContactMessageServices.RestoreContactMessageInDB(
      id,
      messageId
    );
    sendResponse(res, {
      success: true,
      message: "Message restored successfully!",
      statusCode: httpStatus52.OK,
      data: result
    });
  }
);
var ContactMessageController = {
  SubmitContactMessage,
  GetAllContactMessages,
  GetSpecificContactMessage,
  UpdateSpecificContactMessage,
  ChangeContactMessageStatus,
  DeleteContactMessage,
  RestoreContactMessage,
  MarkMessageAsRead
};

// src/modules/contactMessage/contactMessage.validation.ts
import z26 from "zod";

// src/modules/contactMessage/contactMessage.consts.ts
var allowedContactMessageSortableFields = [
  "createdAt",
  "updatedAt",
  "name",
  "email",
  "subject",
  "status",
  "category"
];

// src/modules/contactMessage/contactMessage.validation.ts
var createContactMessageValidationSchema = z26.object({
  name: z26.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters"),
  email: z26.string().trim().email("Please provide a valid email address").max(50, "Email cannot exceed 50 characters"),
  phone: z26.string().trim().max(15, "Phone cannot exceed 15 characters").optional().nullable(),
  subject: z26.string().trim().min(3, "Subject must be at least 3 characters").max(50, "Subject cannot exceed 50 characters"),
  message: z26.string().trim().min(10, "Message must be at least 10 characters").max(5e3, "Message cannot exceed 5000 characters"),
  category: z26.nativeEnum(ContactMessageCategory).default(ContactMessageCategory.GENERAL)
}).strict();
var getAllContactMessagesQueryValidationSchema = z26.object({
  // Search
  searchTerm: z26.string().trim().max(100).optional(),
  // Pagination
  page: z26.coerce.number().int().min(1).max(1e6).optional().default(1),
  limit: z26.coerce.number().int().positive().max(100).optional().default(10),
  // Sorting
  sortBy: z26.enum(allowedContactMessageSortableFields).default("createdAt"),
  sortOrder: z26.enum(["asc", "desc"]).default("desc"),
  // Filters
  category: z26.nativeEnum(ContactMessageCategory).optional(),
  status: z26.nativeEnum(ContactMessageStatus).optional(),
  userId: z26.string().uuid().optional(),
  // Include deleted messages
  isDeleted: z26.enum(["true", "false"]).transform((value) => value === "true").optional(),
  // Date filters
  createdAtFrom: z26.coerce.date().optional(),
  createdAtTo: z26.coerce.date().optional()
}).strict().refine(
  (data) => !data.createdAtFrom || !data.createdAtTo || data.createdAtFrom <= data.createdAtTo,
  {
    message: "createdAtFrom must be earlier than or equal to createdAtTo",
    path: ["createdAtTo"]
  }
);
var getContactMessageByIdValidationSchema = z26.object({
  id: z26.string().uuid("Please provide a valid contact message ID")
}).strict();
var updateContactMessageValidationSchema = z26.object({
  name: z26.string().trim().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters").optional(),
  email: z26.string().trim().email("Please provide a valid email address").max(50, "Email cannot exceed 50 characters").optional(),
  phone: z26.string().trim().max(15, "Phone cannot exceed 15 characters").optional().nullable(),
  subject: z26.string().trim().min(3, "Subject must be at least 3 characters").max(50, "Subject cannot exceed 50 characters").optional(),
  message: z26.string().trim().min(10, "Message must be at least 10 characters").max(5e3, "Message cannot exceed 5000 characters").optional(),
  category: z26.nativeEnum(ContactMessageCategory).optional(),
  adminNote: z26.string().trim().max(5e3, "Admin note cannot exceed 5000 characters").optional().nullable(),
  repliedAt: z26.coerce.date().optional().nullable()
}).strict().refine((data) => Object.keys(data).length > 0, {
  message: "At least one field is required to update contact message"
});
var updateContactMessageStatusValidationSchema = z26.object({
  status: z26.nativeEnum(ContactMessageStatus)
}).strict();
var markContactMessageReadValidationSchema = z26.object({}).strict();
var deleteContactMessageValidationSchema = z26.object({}).strict();
var restoreContactMessageValidationSchema = z26.object({}).strict();

// src/modules/contactMessage/contactMessage.routes.ts
var router24 = Router24();
router24.post(
  "/",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest_default({
    body: createContactMessageValidationSchema
  }),
  ContactMessageController.SubmitContactMessage
);
router24.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest_default({
    params: getAllContactMessagesQueryValidationSchema
  }),
  ContactMessageController.GetAllContactMessages
);
router24.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.GetSpecificContactMessage
);
router24.patch(
  "/:id/update",
  uploadTextOnly(),
  validateRequest_default({
    body: updateContactMessageValidationSchema
  }),
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.UpdateSpecificContactMessage
);
router24.patch(
  "/:id/change-status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    body: updateContactMessageStatusValidationSchema
  }),
  ContactMessageController.ChangeContactMessageStatus
);
router24.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.DeleteContactMessage
);
router24.patch(
  "/:id/restore",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.RestoreContactMessage
);
var contactMessageRoutes = router24;

// src/modules/categoryProduct/categoryProduct.routes.ts
import { Router as Router25 } from "express";

// src/modules/categoryProduct/categoryProduct.consts.ts
var CATEGORY_PRODUCT_DEFAULT_PAGE = 1;
var CATEGORY_PRODUCT_DEFAULT_LIMIT = 10;
var CATEGORY_PRODUCT_MAX_LIMIT = 100;
var allowedCategoryProductSortableFields = [
  "id",
  "productId",
  "categoryId"
];

// src/modules/categoryProduct/categoryProduct.service.ts
import httpStatus53 from "http-status";
var AssignAProductToCategoryOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus53.UNAUTHORIZED,
      "Only admin or super admin can assign a product to category!"
    );
  }
  const { categoryId, productId } = payload;
  const isValidCategory = await prisma.categories.findUnique({
    where: {
      id: categoryId,
      isDeleted: false
    },
    select: {
      status: true
    }
  });
  if (!isValidCategory?.status) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Category!");
  }
  const isValidProduct = await prisma.products.findUnique({
    where: {
      id: productId,
      isDeleted: false
    },
    select: {
      status: true
    }
  });
  if (!isValidProduct?.status) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Product!");
  }
  const isAlreadyAssigned = await prisma.categoryProducts.findFirst({
    where: {
      productId,
      categoryId
    }
  });
  if (isAlreadyAssigned) {
    throw new appError_default(
      httpStatus53.CONFLICT,
      "Product is already assigned to target category."
    );
  }
  const result = await prisma.categoryProducts.create({
    data: payload,
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          status: true
        }
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          status: true
        }
      }
    }
  });
  return result;
};
var AssignMultipleProductsToCategoryOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus53.UNAUTHORIZED, "Authentication required.");
  }
  if (!payload.length) {
    throw new appError_default(
      httpStatus53.BAD_REQUEST,
      "Please provide at least one category product!"
    );
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      role: true,
      status: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus53.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus53.FORBIDDEN, "Your account is not active.");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus53.FORBIDDEN,
      "Only admins can assign products to categories."
    );
  }
  const uniquePairs = new Set(
    payload.map((item) => `${item.productId}:${item.categoryId}`)
  );
  if (uniquePairs.size !== payload.length) {
    throw new appError_default(
      httpStatus53.BAD_REQUEST,
      "Duplicate product-category pairs found in request."
    );
  }
  const uniqueProductIds = [...new Set(payload.map((item) => item.productId))];
  const uniqueCategoryIds = [
    ...new Set(payload.map((item) => item.categoryId))
  ];
  console.log(uniqueProductIds);
  const [existingProducts, existingCategories] = await Promise.all([
    prisma.products.findMany({
      where: {
        id: { in: uniqueProductIds }
      },
      select: {
        id: true
      }
    }),
    prisma.categories.findMany({
      where: {
        id: { in: uniqueCategoryIds }
      },
      select: {
        id: true
      }
    })
  ]);
  if (existingProducts.length !== uniqueProductIds.length) {
    throw new appError_default(
      httpStatus53.NOT_FOUND,
      "One or more provided products were not found."
    );
  }
  if (existingCategories.length !== uniqueCategoryIds.length) {
    throw new appError_default(
      httpStatus53.NOT_FOUND,
      "One or more provided categories were not found."
    );
  }
  const existingCategoryProducts = await prisma.categoryProducts.findMany({
    where: {
      OR: payload.map((item) => ({
        productId: item.productId,
        categoryId: item.categoryId
      }))
    },
    select: {
      productId: true,
      categoryId: true
    }
  });
  if (existingCategoryProducts.length > 0) {
    throw new appError_default(
      httpStatus53.CONFLICT,
      "One or more product-category relationships already exist."
    );
  }
  const result = await prisma.categoryProducts.createMany({
    data: payload
  });
  return {
    count: result.count,
    message: `${result.count} products assigned to categories successfully.`
  };
};
var GetAllCategoryProductsFromDB = async (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedCategoryProductSortableFields.includes(query.sortBy) ? query.sortBy : "productId";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId
    });
  }
  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId
    });
  }
  andConditions.push({ isDeleted: false });
  const result = await prisma.categoryProducts.findMany({
    where: {
      AND: andConditions
    },
    skip,
    take: limit,
    select: {
      id: true,
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          brand: {
            select: {
              id: true,
              name: true
            }
          },
          description: true,
          image: true,
          isBestSeller: true,
          isFeatured: true,
          isNewArrival: true,
          price: true
        }
      },
      categoryId: true,
      productId: true
    },
    orderBy: { [sortBy]: sortOrder }
  });
  return result;
};
var GetSpecificCategoryProductFromDB = async (id) => {
  if (!id) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Category product!");
  }
  const result = await prisma.categoryProducts.findUnique({
    where: {
      id
    },
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          metaTitle: true,
          metaDescription: true
        }
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          brand: {
            select: {
              id: true,
              name: true
            }
          },
          image: true,
          isBestSeller: true,
          isFeatured: true,
          isNewArrival: true,
          publishedAt: true,
          price: true,
          salePrice: true,
          review: {
            select: {
              rating: true
            }
          },
          status: true
        }
      }
    }
  });
  return result;
};
var UpdateSpecificCategoryProductInDB = async (performerId, id, payload) => {
  if (!performerId) {
    throw new appError_default(
      httpStatus53.UNAUTHORIZED,
      "Only admin or super admin can update category product!"
    );
  }
  if (!id) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Category product!");
  }
  if (!Object.keys(payload).length) {
    throw new appError_default(httpStatus53.BAD_REQUEST, "Insufficient information!");
  }
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false
    },
    select: {
      status: true,
      role: true
    }
  });
  if (!performer) {
    throw new appError_default(httpStatus53.NOT_FOUND, "User not found!");
  }
  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN" || performer.status !== "ACTIVE") {
    throw new appError_default(
      httpStatus53.FORBIDDEN,
      "You do not have permission to update category product!"
    );
  }
  if (payload.categoryId) {
    const isCategoryValid = await prisma.categories.findUnique({
      where: {
        id: payload.categoryId
      },
      select: {
        id: true
      }
    });
    if (!isCategoryValid) {
      throw new appError_default(httpStatus53.NOT_FOUND, "Invalid category!");
    }
  }
  if (payload.productId) {
    const isProductValid = await prisma.products.findUnique({
      where: {
        id: payload.productId
      },
      select: {
        id: true
      }
    });
    if (!isProductValid) {
      throw new appError_default(httpStatus53.NOT_FOUND, "Invalid category!");
    }
  }
  const isCategoryProductExists = await prisma.categoryProducts.findUnique({
    where: {
      id
    },
    select: {
      id: true
    }
  });
  if (!isCategoryProductExists) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid category product!");
  }
  const result = await prisma.categoryProducts.update({
    where: {
      id
    },
    data: payload,
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      }
    }
  });
  return result;
};
var DeleteSpecificCategoryProductFromDB = async (performerId, id) => {
  if (!performerId) {
    throw new appError_default(httpStatus53.UNAUTHORIZED, "Authentication needed!");
  }
  const isDeletable = await prisma.categoryProducts.findUnique({
    where: {
      id,
      isDeleted: false
    }
  });
  if (!isDeletable) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Category product not found!");
  }
  const result = await prisma.categoryProducts.update({
    where: {
      id
    },
    data: {
      isDeleted: true
    }
  });
  return result;
};
var DeleteBulkCategoryProductFromDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus53.UNAUTHORIZED, "Authentication Required!");
  }
  const uniqueCategoryProductIds = Array.from(new Set(payload.ids));
  const isAllCategoryProductsValid = await prisma.categoryProducts.findMany({
    where: {
      id: {
        in: uniqueCategoryProductIds
      },
      isDeleted: false
    },
    select: {
      id: true
    }
  });
  if (isAllCategoryProductsValid.length !== uniqueCategoryProductIds.length) {
    throw new appError_default(
      httpStatus53.NOT_FOUND,
      "One or more category products are invalid!"
    );
  }
  const result = await prisma.categoryProducts.updateMany({
    where: {
      id: {
        in: uniqueCategoryProductIds
      }
    },
    data: {
      isDeleted: true
    }
  });
  return result && { success: true };
};
var GetAllProductsOfSpecificCategoryFromDB = async (slug, query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedCategoryProductSortableFields.includes(query.sortBy) ? query.sortBy : "productId";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId
    });
  }
  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId
    });
  }
  andConditions.push({ isDeleted: false });
  if (!slug) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Category!");
  }
  const result = await prisma.categoryProducts.findMany({
    where: {
      ...slug !== "all" && {
        category: {
          slug: slug.trim().toLowerCase()
        }
      },
      AND: andConditions
    },
    skip,
    take: limit,
    orderBy: {
      [sortBy]: sortOrder
    },
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true
        }
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          brand: {
            select: {
              id: true,
              name: true,
              slug: true
            }
          },
          image: true,
          isBestSeller: true,
          isNewArrival: true,
          isFeatured: true,
          price: true,
          salePrice: true,
          metaTitle: true,
          metaDescription: true,
          description: true,
          review: {
            select: {
              rating: true
            }
          },
          status: true,
          createdAt: true
        }
      }
    }
  });
  return result;
};
var GetCategoriesAssignedToSpecificProductFromDB = async (productId, query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;
  const sortBy = typeof query.sortBy === "string" && allowedCategoryProductSortableFields.includes(query.sortBy) ? query.sortBy : "productId";
  const sortOrder = query.sortOrder;
  const andConditions = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId
    });
  }
  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId
    });
  }
  andConditions.push({ isDeleted: false });
  if (!productId) {
    throw new appError_default(httpStatus53.NOT_FOUND, "Invalid Product!");
  }
  const result = await prisma.categoryProducts.findMany({
    where: {
      productId,
      AND: andConditions
    },
    skip,
    take: limit,
    orderBy: {
      [sortBy]: sortOrder
    },
    select: {
      id: true,
      product: {
        select: {
          id: true,
          brand: {
            select: {
              id: true,
              name: true,
              slug: true
            }
          },
          name: true,
          slug: true
        }
      },
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
          description: true,
          displayOrder: true,
          isFeatured: true,
          status: true,
          metaTitle: true,
          metaDescription: true
        }
      }
    }
  });
  return result;
};
var CategoryProductServices = {
  AssignAProductToCategoryOnDB,
  AssignMultipleProductsToCategoryOnDB,
  GetAllCategoryProductsFromDB,
  GetSpecificCategoryProductFromDB,
  UpdateSpecificCategoryProductInDB,
  DeleteSpecificCategoryProductFromDB,
  DeleteBulkCategoryProductFromDB,
  GetAllProductsOfSpecificCategoryFromDB,
  GetCategoriesAssignedToSpecificProductFromDB
};

// src/modules/categoryProduct/categoryProduct.controller.ts
import httpStatus54 from "http-status";
var AssignAProductToCategory = catchAsync_default(
  async (req, res, next) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await CategoryProductServices.AssignAProductToCategoryOnDB(
      performerId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: result && "Product assigned to category successfully.",
      statusCode: result && httpStatus54.CREATED,
      data: result
    });
  }
);
var AssignMultipleProductsToCategory = catchAsync_default(
  async (req, res) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await CategoryProductServices.AssignMultipleProductsToCategoryOnDB(
      performerId,
      payload.items
    );
    sendResponse(res, {
      success: true,
      message: result && "All product assigned to category successfully.",
      statusCode: result && httpStatus54.CREATED,
      data: result
    });
  }
);
var GetAllCategoryProducts = catchAsync_default(
  async (req, res) => {
    const query = req.query;
    const result = await CategoryProductServices.GetAllCategoryProductsFromDB(
      query
    );
    sendResponse(res, {
      success: true,
      message: result && "All category products retrieve successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var GetSpecificCategoryProduct = catchAsync_default(
  async (req, res) => {
    const id = req.params.id;
    const result = await CategoryProductServices.GetSpecificCategoryProductFromDB(
      id
    );
    sendResponse(res, {
      success: true,
      message: result ? "Cart item added successfully." : "Cart item quantity updated successfully.",
      statusCode: result ? httpStatus54.CREATED : httpStatus54.OK,
      data: result
    });
  }
);
var UpdateSpecificCategoryProduct = catchAsync_default(
  async (req, res) => {
    const performerId = req.user?.id;
    const id = req.params.id;
    const payload = req.body;
    const result = await CategoryProductServices.UpdateSpecificCategoryProductInDB(
      performerId,
      id,
      payload
    );
    sendResponse(res, {
      success: true,
      message: result && "Cart item quantity updated successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var DeleteSpecificCategoryProduct = catchAsync_default(
  async (req, res) => {
    const performerId = req.user?.id;
    const id = req.params.id;
    const result = await CategoryProductServices.DeleteSpecificCategoryProductFromDB(
      performerId,
      id
    );
    sendResponse(res, {
      success: true,
      message: result && "Category product deleted successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var DeleteBulkCategoryProduct = catchAsync_default(
  async (req, res) => {
    const performerId = req.user?.id;
    const payload = req.body;
    const result = await CategoryProductServices.DeleteBulkCategoryProductFromDB(
      performerId,
      payload
    );
    sendResponse(res, {
      success: true,
      message: result && "Category products deleted successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var GetAllProductsOfSpecificCategory = catchAsync_default(
  async (req, res) => {
    const slug = req.params.categorySlug;
    const query = req.query;
    const result = await CategoryProductServices.GetAllProductsOfSpecificCategoryFromDB(
      slug,
      query
    );
    sendResponse(res, {
      success: true,
      message: result && "Specific category all products retrieve successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var GetCategoriesAssignedToSpecificProduct = catchAsync_default(
  async (req, res) => {
    const productId = req.params.productId;
    const query = req.query;
    const result = await CategoryProductServices.GetCategoriesAssignedToSpecificProductFromDB(
      productId,
      query
    );
    sendResponse(res, {
      success: true,
      message: result && "Assigned categories retrieve successfully.",
      statusCode: result && httpStatus54.OK,
      data: result
    });
  }
);
var CategoryProductController = {
  AssignAProductToCategory,
  AssignMultipleProductsToCategory,
  GetAllCategoryProducts,
  GetSpecificCategoryProduct,
  UpdateSpecificCategoryProduct,
  DeleteSpecificCategoryProduct,
  DeleteBulkCategoryProduct,
  GetAllProductsOfSpecificCategory,
  GetCategoriesAssignedToSpecificProduct
};

// src/modules/categoryProduct/categoryProduct.validations.ts
import z27 from "zod";
var bulkDeleteCategoryProductsValidationSchema = z27.object({
  ids: jsonParser(
    z27.array(z27.string().uuid()).min(1, "At least one ID is required.").max(100, "Maximum 100 IDs allowed.").refine(
      (ids) => new Set(ids).size === ids.length,
      "Duplicate IDs are not allowed."
    )
  )
}).strict();
var categoryProductParamsSchema = z27.object({
  id: z27.string().uuid()
}).strict();
var createCategoryProductValidationSchema = z27.object({
  productId: z27.string().uuid(),
  categoryId: z27.string().uuid()
}).strict();
var updateCategoryProductValidationSchema = createCategoryProductValidationSchema;
var createCategoryProductInBulkValidationSchema = z27.object({
  items: jsonParser(
    z27.array(
      z27.object({
        productId: z27.string().uuid(),
        categoryId: z27.string().uuid()
      }).strict()
    ).min(1, "At least one category product is required.").max(100, "You can create a maximum of 100 category products at once.")
  )
}).strict();
var getAllCategoryProductsQueryValidationSchema = z27.object({
  page: z27.coerce.number().int().positive().default(CATEGORY_PRODUCT_DEFAULT_PAGE),
  limit: z27.coerce.number().int().positive().max(CATEGORY_PRODUCT_MAX_LIMIT).default(CATEGORY_PRODUCT_DEFAULT_LIMIT),
  sortBy: z27.enum(allowedCategoryProductSortableFields).default("id"),
  sortOrder: z27.enum(["asc", "desc"]).default("desc"),
  productId: z27.string().uuid().optional(),
  categoryId: z27.string().uuid().optional(),
  isDeleted: z27.enum(["true", "false"]).transform((value) => value === "true").default(false)
}).strict();

// src/modules/categoryProduct/categoryProduct.routes.ts
var router25 = Router25();
router25.post(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    body: createCategoryProductValidationSchema
  }),
  CategoryProductController.AssignAProductToCategory
);
router25.post(
  "/bulk",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    body: createCategoryProductInBulkValidationSchema
  }),
  CategoryProductController.AssignMultipleProductsToCategory
);
router25.get(
  "/",
  validateRequest_default({
    query: getAllCategoryProductsQueryValidationSchema
  }),
  CategoryProductController.GetAllCategoryProducts
);
router25.get(
  "/:id",
  validateRequest_default({
    params: categoryProductParamsSchema
  }),
  CategoryProductController.GetSpecificCategoryProduct
);
router25.patch(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({
    body: updateCategoryProductValidationSchema
  }),
  CategoryProductController.UpdateSpecificCategoryProduct
);
router25.delete(
  "/bulk/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest_default({ body: bulkDeleteCategoryProductsValidationSchema }),
  CategoryProductController.DeleteBulkCategoryProduct
);
router25.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  CategoryProductController.DeleteSpecificCategoryProduct
);
router25.get(
  "/:categorySlug/products",
  validateRequest_default({
    query: getAllCategoryProductsQueryValidationSchema
  }),
  CategoryProductController.GetAllProductsOfSpecificCategory
);
router25.get(
  "/:productId/categories",
  validateRequest_default({
    query: getAllCategoryProductsQueryValidationSchema
  }),
  CategoryProductController.GetCategoriesAssignedToSpecificProduct
);
var categoryProductRoutes = router25;

// src/routes/index.ts
var router26 = Router26();
router26.use("/auth", authRoutes);
router26.use("/user", userRoutes);
router26.use("/address", addressRoutes);
router26.use("/category", categoryRoutes);
router26.use("/category-product", categoryProductRoutes);
router26.use("/brand", brandRoutes);
router26.use("/size-chart", sizeChartRoutes);
router26.use("/size-chart-measurement", sizeChartMeasurementRoutes);
router26.use("/product", productRoutes);
router26.use("/product-image", productImageRoutes);
router26.use("/product-variants", productVariantRoutes);
router26.use("/product-review", productReviewRoutes);
router26.use("/cart", cartRoutes);
router26.use("/cart-item", cartItemRoutes);
router26.use("/inventory", inventoryRoutes);
router26.use("/stock", stockManagementRoutes);
router26.use("/order", orderRoutes);
router26.use("/orders", orderRoutes);
router26.use("/order-item", orderItemRoutes);
router26.use("/order-address", orderAddressRoutes);
router26.use("/shipping", shippingRoutes);
router26.use("/payment", paymentRoutes);
router26.use("/refunds", refundRoutes);
router26.use("/coupons", couponRoutes);
router26.use("/coupon-usages", couponUsageRoutes);
router26.use("/contact-message", contactMessageRoutes);
var routes_default = router26;

// src/middlewares/globalErrorHandler.ts
import httpStatus55 from "http-status";
import { ZodError } from "zod";
var globalErrorHandler = (error, req, res, next) => {
  let statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
  let message = "Something went wrong!";
  let errorName = "InternalServerError";
  let errors = [];
  if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError) {
    console.error("========== PRISMA ERROR ==========");
    console.error("Code:", error.code);
    console.error("Message:", error.message);
    console.error("Meta:", error.meta);
    console.error("Client Version:", error.clientVersion);
    console.error("==================================");
  }
  if (error instanceof appError_default) {
    statusCode = error.statusCode;
    message = error.message;
    errorName = error.name;
  } else if (error instanceof ZodError) {
    statusCode = httpStatus55.BAD_REQUEST;
    message = "Validation failed!";
    errorName = "ZodError";
    errors = error.issues.map((issue) => ({
      field: issue.path.length ? issue.path.join(".") : "unknown",
      message: issue.message
    }));
  } else if (error instanceof prismaNamespace_exports.PrismaClientValidationError) {
    statusCode = httpStatus55.BAD_REQUEST;
    message = "Invalid database query. Please check the provided data.";
    errorName = "PrismaValidationError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError) {
    errorName = "PrismaKnownRequestError";
    console.error("Prisma request failed:", {
      code: error.code,
      meta: error.meta
    });
    switch (error.code) {
      case "P2000":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "The provided value is too long for this database column.";
        break;
      case "P2001":
        statusCode = httpStatus55.NOT_FOUND;
        message = "The requested record does not exist.";
        break;
      case "P2002":
        statusCode = httpStatus55.CONFLICT;
        message = "A record with this value already exists.";
        break;
      case "P2003":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "Foreign key constraint failed.";
        break;
      case "P2004":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "A database constraint failed.";
        break;
      case "P2011":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "A required database field cannot be null.";
        break;
      case "P2012":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "A required value is missing.";
        break;
      case "P2014":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "The requested change violates a relation constraint.";
        break;
      case "P2015":
      case "P2018":
        statusCode = httpStatus55.NOT_FOUND;
        message = "A related record could not be found.";
        break;
      case "P2025":
        statusCode = httpStatus55.NOT_FOUND;
        message = "The requested record was not found.";
        break;
      case "P2023":
        statusCode = httpStatus55.BAD_REQUEST;
        message = "Invalid data provided for a database field.";
        break;
      default:
        statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
        message = "A database operation failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientInitializationError) {
    errorName = "PrismaInitializationError";
    switch (error.errorCode) {
      case "P1000":
        statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
        message = "Database authentication failed.";
        break;
      case "P1001":
        statusCode = httpStatus55.SERVICE_UNAVAILABLE;
        message = "Unable to connect to the database server.";
        break;
      case "P1002":
        statusCode = httpStatus55.SERVICE_UNAVAILABLE;
        message = "Database connection timed out.";
        break;
      case "P1003":
        statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
        message = "The requested database does not exist.";
        break;
      default:
        statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
        message = "Database initialization failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientUnknownRequestError) {
    statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
    message = "An unknown database query error occurred.";
    errorName = "PrismaUnknownRequestError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientRustPanicError) {
    statusCode = httpStatus55.INTERNAL_SERVER_ERROR;
    message = "A critical database engine error occurred.";
    errorName = "PrismaRustPanicError";
  } else if (error instanceof Error) {
    message = error.message;
    errorName = error.name;
  }
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    name: errorName,
    ...errors.length > 0 && { errors }
  });
};
var globalErrorHandler_default = globalErrorHandler;

// src/app.ts
var app = express();
app.use(helmet());
app.use(
  cors({
    origin: [config.frontend_url_dev]
  })
);
app.use(
  pino({
    redact: [
      "req.headers.authorization",
      "req.headers.cookie",
      "res.headers.set-cookie"
    ]
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(
  express.urlencoded({
    extended: true
  })
);
app.use(cookieParser());
app.get("/", (req, res) => {
  res.send("Welcome to CCL E-commerce server!");
});
app.get("/api/v1", (req, res) => {
  res.send("Welcome to CCL E-commerce server version 1 is boosted on\u{1F525}\u{1F525}!");
});
app.use("/api/v1", routes_default);
app.use(notFound);
app.use(globalErrorHandler_default);
var app_default = app;

// src/server.ts
var port = config.port || 5e3;
async function main() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");
    app_default.listen(port, () => {
      console.log(`Example app listening on port ${port}`);
    });
  } catch (error) {
    console.log("Error starting the server :", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}
main();
//# sourceMappingURL=server.js.map