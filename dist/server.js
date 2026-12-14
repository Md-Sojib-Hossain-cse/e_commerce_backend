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
  password_reset_salt: process.env.PASSWORD_RESET_SALT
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
import { Router as Router14 } from "express";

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
  "inlineSchema": 'model Addresses {\n  id                   String      @id @default(uuid()) @db.Uuid\n  userId               String      @db.Uuid\n  name                 String      @db.VarChar(50)\n  phone                String      @db.VarChar(15)\n  addressType          AddressType\n  addressLine          String      @db.VarChar(100)\n  city                 String      @db.VarChar(30)\n  district             String      @db.VarChar(30)\n  postalCode           String?     @db.VarChar(6)\n  country              String      @db.VarChar(30)\n  landmark             String?     @db.Text()\n  deliveryInstructions String      @db.VarChar(150)\n  isDefaultBilling     Boolean?    @default(false)\n  isDefaultShipping    Boolean?    @default(false)\n  createdAt            DateTime?   @default(now())\n  updatedAt            DateTime?   @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([userId, isDefaultBilling])\n  @@index([userId, isDefaultShipping])\n}\n\nmodel Banners {\n  id           String         @id @default(uuid()) @db.Uuid\n  title        String         @db.VarChar(30)\n  subtitle     String?        @db.VarChar(50)\n  description  String?        @db.VarChar(100)\n  image        String         @db.Text()\n  mobileImage  String?        @db.Text()\n  buttonText   String?        @db.VarChar(20)\n  buttonLink   String?        @db.Text()\n  position     BannerPosition @default(HOME_HERO)\n  startsAt     DateTime?\n  endsAt       DateTime\n  displayOrder Int            @db.SmallInt\n  status       BannerStatus   @default(DRAFT)\n  altText      String?        @db.VarChar(50)\n  createdAt    DateTime       @default(now())\n  updatedAt    DateTime       @updatedAt()\n\n  @@index([status, position])\n  @@index([displayOrder])\n  @@index([startsAt, endsAt])\n}\n\nmodel Brands {\n  id              String      @id @default(uuid()) @db.Uuid\n  name            String      @unique @db.VarChar(50)\n  slug            String      @unique @db.VarChar(60)\n  description     String?     @db.VarChar(255)\n  logo            String      @db.Text()\n  logoPublicId    String      @db.Text()\n  banner          String?     @db.Text()\n  bannerPublicId  String?     @db.Text()\n  website         String?     @db.Text()\n  isFeatured      Boolean     @default(false)\n  displayOrder    Int         @db.SmallInt\n  metaTitle       String?     @db.Text()\n  metaDescription String?     @db.Text()\n  status          BrandStatus @default(INACTIVE)\n\n  products Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel Carts {\n  id          String   @id @default(uuid()) @db.Uuid\n  userId      String   @unique @db.Uuid\n  totalAmount Decimal  @db.Decimal(10, 2)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items CartItems[]\n}\n\nmodel CartItems {\n  id        String   @id @default(uuid()) @db.Uuid\n  cartId    String   @db.Uuid\n  variantId String   @db.Uuid\n  quantity  Int\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  cart    Carts           @relation(fields: [cartId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  @@unique([cartId, variantId])\n  @@index([variantId])\n}\n\nmodel Categories {\n  id              String         @id @default(uuid()) @db.Uuid\n  creatorId       String         @db.Uuid\n  name            String         @unique @db.VarChar(25)\n  slug            String?        @unique @db.VarChar(30)\n  description     String?        @db.VarChar(255)\n  image           String?        @db.Text()\n  imagePublicId   String?        @db.Text()\n  parentId        String?        @db.Uuid\n  isFeatured      Boolean        @default(false)\n  displayOrder    Int?           @db.SmallInt\n  metaTitle       String?        @db.Text()\n  metaDescription String?        @db.Text()\n  isDeleted       Boolean        @default(false)\n  status          CategoryStatus @default(INACTIVE)\n  createdAt       DateTime       @default(now())\n  updatedAt       DateTime       @updatedAt()\n\n  createdBy       Users              @relation(fields: [creatorId], references: [id])\n  parent          Categories?        @relation("CategoryHierarchy", fields: [parentId], references: [id], onDelete: SetNull)\n  children        Categories[]       @relation("CategoryHierarchy")\n  categoryProduct CategoryProducts[]\n  sizeChart       SizeCharts[]\n\n  @@index([parentId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel CategoryProducts {\n  id         String @id @db.Uuid\n  productId  String @db.Uuid\n  categoryId String @db.Uuid\n\n  category Categories @relation(fields: [categoryId], references: [id])\n  product  Products   @relation(fields: [productId], references: [id])\n}\n\nmodel ContactMessages {\n  id        String                 @id @default(uuid()) @db.Uuid\n  userId    String?                @db.Uuid\n  name      String                 @db.VarChar(50)\n  email     String                 @db.VarChar(50)\n  phone     String?                @db.VarChar(15)\n  subject   String                 @db.VarChar(50)\n  message   String                 @db.Text()\n  category  ContactMessageCategory @default(GENERAL)\n  status    ContactMessageStatus   @default(NEW)\n  adminNote String?                @db.Text()\n  repliedAt DateTime?\n  createdAt DateTime               @default(now())\n  updatedAt DateTime               @updatedAt()\n\n  user Users? @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([status, createdAt])\n  @@index([email])\n  @@index([createdAt])\n}\n\nmodel Coupons {\n  id             String       @id @default(uuid()) @db.Uuid\n  code           String       @unique @db.VarChar(30)\n  name           String       @db.VarChar(50)\n  description    String?      @db.VarChar(255)\n  type           CouponType\n  value          Decimal      @db.Decimal(10, 2)\n  maxDiscount    Decimal?     @db.Decimal(10, 2)\n  minOrderAmount Decimal?     @db.Decimal(10, 2)\n  usageLimit     Int?\n  usagePerUser   Int?\n  usedCount      Int?         @default(0)\n  startsAt       DateTime?\n  expiresAt      DateTime?\n  firstOrderOnly Boolean      @default(false)\n  status         CouponStatus @default(INACTIVE)\n  createdAt      DateTime     @default(now())\n  updatedAt      DateTime     @updatedAt()\n\n  usages CouponUsages[]\n\n  @@index([status])\n  @@index([expiresAt])\n}\n\nmodel CouponUsages {\n  id             String   @id @default(uuid()) @db.Uuid\n  couponId       String   @db.Uuid\n  userId         String   @db.Uuid\n  orderId        String   @unique @db.Uuid\n  usedAt         DateTime\n  couponCode     String   @db.VarChar(30)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  coupon Coupons @relation(fields: [couponId], references: [id])\n  user   Users   @relation(fields: [userId], references: [id])\n  order  Orders  @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@unique([couponId, userId, orderId])\n  @@index([couponId, userId])\n}\n\nenum UserRoles {\n  CUSTOMER\n  SUPER_ADMIN\n  ADMIN\n  STUFF\n}\n\nenum UserStatus {\n  ACTIVE\n  INACTIVE\n  SUSPENDED\n}\n\nenum AddressType {\n  HOME\n  OFFICE\n  OTHER\n}\n\nenum StockManagementType {\n  PURCHASE\n  SALE\n  RETURN\n  RESTOCK\n  ADJUSTMENT\n  RESERVED\n  RELEASED\n}\n\nenum ProductVariantStatus {\n  ACTIVE\n  INACTIVE\n  OUT_OF_STOCK\n}\n\nenum ProductStatus {\n  DRAFT\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum CategoryStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum BrandStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum ProductReviewStatus {\n  PENDING\n  APPROVED\n  REJECTED\n}\n\nenum CouponType {\n  PERCENTAGE\n  FIXED_AMOUNT\n}\n\nenum CouponStatus {\n  ACTIVE\n  INACTIVE\n  EXPIRES\n}\n\nenum OrderStatus {\n  PENDING\n  CONFIRMED\n  PROCESSING\n  READY_TO_SHIP\n  SHIPPED\n  OUT_FOR_DELIVERY\n  DELIVERED\n  CANCELLED\n  RETURNED\n  FAILED\n}\n\nenum ShippingStatus {\n  PENDING\n  CONFIRMED\n  PICKED_UP\n  IN_TRANSIT\n  OUT_FOR_DELIVERY\n  DELIVERED\n  FAILED\n  RETURNED\n}\n\nenum PaymentMethod {\n  CASH_ON\n  CARD\n  MOBILE_BANKING\n}\n\nenum PaymentStatus {\n  PENDING\n  PROCESSING\n  PAID\n  FAILED\n  CANCELLED\n  REFUNDED\n  PARTIALLY_REFUNDED\n}\n\nenum RefundStatus {\n  PENDING\n  APPROVED\n  PROCESSING\n  COMPLETED\n  REJECTED\n  FAILED\n  CANCELLED\n}\n\nenum GatewayProvider {\n  CASH_ON\n  BKASH\n  STRIPE\n  SSLCOMMERZ\n}\n\nenum BannerPosition {\n  HOME_HERO\n  HOME_MIDDLE\n  HOME_BOTTOM\n  CATEGORY\n}\n\nenum BannerStatus {\n  DRAFT\n  ARCHIVED\n  INACTIVE\n  ACTIVE\n}\n\nenum FaqStatus {\n  DRAFT\n  PUBLISHED\n  ARCHIVED\n}\n\nenum NotificationType {\n  ORDER\n  PAYMENT\n  SHIPPING\n  PROMOTION\n  ACCOUNT\n  SYSTEM\n}\n\nenum NotificationPriority {\n  LOW\n  NORMAL\n  HIGH\n  URGENT\n}\n\nenum NotificationChannels {\n  IN_APP\n  EMAIL\n  SMS\n  PUSH\n}\n\nenum ContactMessageCategory {\n  GENERAL\n  ORDER\n  PAYMENT\n  SHIPPING\n  RETURN_REFUND\n  PRODUCT\n  TECHNICAL\n  OTHER\n}\n\nenum ContactMessageStatus {\n  NEW\n  IN_PROGRESS\n  REPLIED\n  RESOLVED\n  SPAM\n}\n\nenum MeasurementUnit {\n  CM\n  INCH\n}\n\nmodel Faqs {\n  id           String    @id @default(uuid()) @db.Uuid\n  question     String    @db.VarChar(50)\n  answer       String    @db.VarChar(50)\n  category     String    @db.VarChar(30)\n  displayOrder Int       @db.SmallInt\n  status       FaqStatus @default(DRAFT)\n  createdAt    DateTime  @default(now())\n  updatedAt    DateTime  @updatedAt()\n\n  @@index([status, category])\n  @@index([displayOrder])\n}\n\nmodel Inventories {\n  id               String   @id @default(uuid()) @db.Uuid\n  variantId        String   @unique @db.Uuid\n  quantityOnHand   Int\n  quantityReserved Int\n  reOrderLevel     Int\n  createdAt        DateTime @default(now())\n  updatedAt        DateTime @updatedAt()\n\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  stocks StockManagements[]\n}\n\nmodel Notifications {\n  id            String               @id @default(uuid()) @db.Uuid\n  userId        String               @db.Uuid\n  title         String               @db.VarChar(30)\n  message       String               @db.VarChar(100)\n  type          NotificationType     @default(SYSTEM)\n  priority      NotificationPriority @default(NORMAL)\n  channel       NotificationChannels @default(IN_APP)\n  accountUrl    String               @db.Text()\n  metaData      Json                 @db.JsonB\n  isRead        Boolean              @default(false)\n  readAt        DateTime?\n  sentAt        DateTime?\n  failedAt      DateTime?\n  failureReason String?              @db.VarChar(200)\n  createdAt     DateTime             @default(now())\n  updatedAt     DateTime             @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id])\n\n  @@index([userId, isRead, createdAt])\n  @@index([type, createdAt])\n  @@index([channel, sentAt])\n}\n\nmodel Orders {\n  id             String      @id @default(uuid()) @db.Uuid\n  orderNumber    String      @db.VarChar(15)\n  userId         String      @db.Uuid\n  customerName   String      @db.VarChar(50)\n  customerEmail  String      @db.VarChar(50)\n  customerPhone  String      @db.VarChar(15)\n  payment        Payments?\n  shipping       Shippings?\n  status         OrderStatus @default(PENDING)\n  subtotal       Decimal     @db.Decimal(10, 2)\n  discountAmount Decimal     @db.Decimal(10, 2)\n  shippingCost   Decimal     @db.Decimal(10, 2)\n  taxAmount      Decimal     @db.Decimal(10, 2)\n  totalAmount    Decimal     @db.Decimal(10, 2)\n  customerNote   String?     @db.VarChar(200)\n  adminNote      String?     @db.VarChar(200)\n  confirmedAt    DateTime?\n  cancelledAt    DateTime?\n  createdAt      DateTime    @default(now())\n  updatedAt      DateTime    @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  couponUsages     CouponUsages?\n  refunds          Refunds?\n  shippingAddress  OrderAddresses?\n  items            OrderItems[]\n  stockManagements StockManagements[]\n\n  @@index([userId])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel OrderAddresses {\n  id                   String   @id @default(uuid()) @db.Uuid\n  orderId              String   @unique @db.Uuid\n  name                 String   @db.VarChar(50)\n  phone                String   @db.VarChar(15)\n  addressLine          String   @db.VarChar(100)\n  city                 String   @db.VarChar(30)\n  district             String   @db.VarChar(30)\n  postalCode           String   @db.VarChar(15)\n  country              String   @db.VarChar(30)\n  landmark             String   @db.Text()\n  deliveryInstructions String?  @db.VarChar(200)\n  createdAt            DateTime @default(now())\n  updatedAt            DateTime @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n}\n\nmodel OrderItems {\n  id             String   @id @default(uuid()) @db.Uuid\n  orderId        String   @db.Uuid\n  variantId      String   @db.Uuid\n  description    String?  @db.VarChar(255)\n  categories     String\n  productName    String   @db.VarChar(100)\n  productSlug    String   @db.VarChar(110)\n  productImage   String   @db.Text()\n  sku            String   @db.VarChar(50)\n  variantName    String   @db.VarChar(100)\n  quantity       Int\n  unitPrice      Decimal  @db.Decimal(10, 2)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  totalPrice     Decimal  @db.Decimal(10, 2)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  order   Orders          @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  stockManagements StockManagements[]\n\n  @@index([orderId])\n  @@index([variantId])\n}\n\nmodel PasswordReset {\n  id        String    @id @default(uuid()) @db.Uuid\n  userId    String    @db.Uuid\n  tokenHash String    @unique @db.Text()\n  expiresAt DateTime\n  usedAt    DateTime?\n  createdAt DateTime  @default(now())\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n}\n\nmodel Payments {\n  id          String        @id @default(uuid()) @db.Uuid\n  orderId     String        @unique @db.Uuid\n  method      PaymentMethod @default(CASH_ON)\n  status      PaymentStatus @default(PENDING)\n  description String?       @db.Text()\n  amount      Decimal       @db.Decimal(10, 2)\n  currency    String        @default("BDT")\n  gatewayInfo Json          @db.JsonB\n  createdAt   DateTime      @default(now())\n  updatedAt   DateTime      @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Restrict)\n\n  refunds Refunds?\n\n  @@index([orderId])\n  @@index([status])\n  @@index([method])\n}\n\nmodel Products {\n  id               String        @id @default(uuid()) @db.Uuid\n  brandId          String?       @db.Uuid\n  sizeChartId      String?       @db.Uuid\n  name             String        @db.VarChar(50)\n  slug             String        @unique @db.VarChar(60)\n  shortDescription String        @db.VarChar(100)\n  description      String        @db.Text()\n  price            Decimal       @db.Decimal(10, 2)\n  salePrice        Decimal?      @db.Decimal(10, 2)\n  image            String        @db.Text()\n  imagePublicId    String        @db.Text()\n  status           ProductStatus @default(DRAFT)\n  isFeatured       Boolean       @default(false)\n  isNewArrival     Boolean       @default(false)\n  isBestSeller     Boolean       @default(false)\n  metaTitle        String?       @db.Text()\n  metaDescription  String?       @db.Text()\n  isDeleted        Boolean       @default(false)\n  publishedAt      DateTime?\n  createdAt        DateTime      @default(now())\n  updatedAt        DateTime      @updatedAt()\n\n  sizeChart SizeCharts? @relation(fields: [sizeChartId], references: [id], onDelete: SetNull)\n  brand     Brands?     @relation(fields: [brandId], references: [id], onDelete: SetNull)\n\n  gallery          ProductImages[]\n  variant          ProductVariants[]\n  review           ProductReviews[]\n  wishlistItems    WishlistItems[]\n  categoryProducts CategoryProducts[]\n\n  @@index([brandId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([createdAt])\n}\n\nmodel ProductImages {\n  id            String   @id @default(uuid()) @db.Uuid\n  productId     String   @db.Uuid\n  url           String   @db.Text()\n  imagePublicId String   @db.Text()\n  alt           String?  @db.Text()\n  logo          String?  @db.Text()\n  isPrimary     Boolean  @default(false)\n  sortOrder     Int      @db.SmallInt\n  isDeleted     Boolean  @default(false)\n  createdAt     DateTime @default(now())\n  updatedAt     DateTime @updatedAt()\n\n  product Products @relation(fields: productId, references: [id], onDelete: Cascade)\n\n  @@index([productId])\n}\n\nmodel ProductReviews {\n  id                 String              @id @default(uuid()) @db.Uuid\n  productId          String              @db.Uuid\n  userId             String              @db.Uuid\n  rating             Int\n  title              String?\n  comment            String              @db.VarChar(100)\n  isVerifiedPurchase Boolean             @default(false)\n  status             ProductReviewStatus @default(PENDING)\n  helpfulContent     Int?\n  createdAt          DateTime            @default(now())\n  updatedAt          DateTime            @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n  user    Users    @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@unique([userId, productId])\n  @@index([productId, status])\n  @@index([userId])\n  @@index([rating])\n}\n\nmodel ProductVariants {\n  id                String               @id @default(uuid()) @db.Uuid\n  productId         String               @db.Uuid\n  sku               String               @db.VarChar(20)\n  barcode           String?              @db.Text()\n  color             String?              @db.VarChar(15)\n  size              String?              @db.VarChar(5)\n  colorCode         String?              @db.VarChar(10)\n  unit_cost         Decimal?             @db.Decimal(10, 2)\n  price             Decimal              @db.Decimal(10, 2)\n  salePrice         Decimal?             @db.Decimal(10, 2)\n  stock             Int\n  reservedStock     Int\n  lowStockThreshold Int\n  image             String               @db.Text()\n  imagePublicId     String               @db.Text()\n  status            ProductVariantStatus @default(INACTIVE)\n  isDeleted         Boolean              @default(false)\n  createdAt         DateTime             @default(now())\n  updatedAt         DateTime             @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  inventories Inventories?\n  cartItems   CartItems[]\n  orderItems  OrderItems[]\n\n  @@index([productId])\n  @@index([status])\n}\n\nmodel Refunds {\n  id                   String       @id @default(uuid()) @db.Uuid\n  orderId              String       @unique @db.Uuid\n  paymentId            String       @unique @db.Uuid\n  refundNumber         String       @db.VarChar(10)\n  amount               Decimal      @db.Decimal(10, 2)\n  currency             String       @db.VarChar(5)\n  description          String?      @db.VarChar(255)\n  status               RefundStatus @default(PENDING)\n  gatewayRefundId      String?      @db.Text()\n  transactionReference String?      @db.Text()\n  processedBy          String\n  processedAt          DateTime?\n  completedAt          DateTime?\n  createdAt            DateTime     @default(now())\n  updatedAt            DateTime     @updatedAt()\n\n  order   Orders   @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  payment Payments @relation(fields: [paymentId], references: [id], onDelete: Restrict)\n\n  @@index([orderId])\n  @@index([paymentId])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel Shippings {\n  id                String         @id @default(uuid()) @db.Uuid\n  orderId           String         @unique @db.Uuid\n  courierName       String?        @db.VarChar(30)\n  courierService    String?        @db.VarChar(30)\n  trackingNumber    String?        @unique @db.Text()\n  consignmentId     String?        @unique @db.Text()\n  status            ShippingStatus @default(PENDING)\n  estimatedDelivery DateTime?\n  shippingAt        DateTime?\n  deliveredAt       DateTime?\n  trackingUrl       String?        @db.Text()\n  deliveryNote      String?        @db.VarChar(200)\n  createdAt         DateTime       @default(now())\n  updatedAt         DateTime       @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@index([orderId])\n  @@index([status])\n  @@index([consignmentId])\n}\n\nmodel SiteSettings {\n  id          String   @id @default(uuid()) @db.Uuid\n  key         String   @db.VarChar(30)\n  value       Json     @db.Json\n  group       String   @db.VarChar(30)\n  label       String?  @db.VarChar(30)\n  description String?  @db.VarChar(200)\n  isPublic    Boolean  @default(false)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  @@index([group])\n  @@index([isPublic])\n}\n\nmodel SizeCharts {\n  id          String          @id @default(uuid()) @db.Uuid\n  name        String          @unique @db.VarChar(150)\n  description String?         @db.Text()\n  categoryId  String?         @db.Uuid\n  unit        MeasurementUnit @default(CM)\n  isActive    Boolean         @default(true)\n  isDeleted   Boolean?        @default(false)\n\n  category Categories? @relation(fields: [categoryId], references: [id])\n\n  measurements SizeChartMeasurements[]\n  products     Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n}\n\nmodel SizeChartMeasurements {\n  id           String  @id @default(uuid()) @db.Uuid\n  sizeChartId  String  @db.Uuid\n  size         String  @db.VarChar(20)\n  measurements Json    @db.JsonB\n  sortOrder    Int     @db.SmallInt\n  isActive     Boolean @default(true)\n\n  sizeChart SizeCharts @relation(fields: [sizeChartId], references: [id], onDelete: Cascade)\n\n  @@unique([sizeChartId, size])\n  @@index([sizeChartId, sortOrder])\n}\n\nmodel StockManagements {\n  id            String              @id @default(uuid()) @db.Uuid\n  inventoryId   String              @db.Uuid\n  orderId       String?             @db.Uuid\n  orderItemId   String?             @db.Uuid\n  performedById String              @db.Uuid\n  type          StockManagementType\n  quantity      Int\n  stockBefore   Int\n  stockAfter    Int\n  note          String?             @db.VarChar(255)\n  createdAt     DateTime            @default(now())\n  updatedAt     DateTime            @updatedAt()\n\n  inventory   Inventories @relation(fields: [inventoryId], references: [id], onDelete: Restrict)\n  order       Orders?     @relation(fields: [orderId], references: [id], onDelete: SetNull)\n  orderItem   OrderItems? @relation(fields: [orderItemId], references: [id], onDelete: SetNull)\n  performedBy Users       @relation(fields: [performedById], references: [id], onDelete: Restrict)\n\n  @@index([inventoryId, createdAt])\n  @@index([orderId])\n  @@index([orderItemId])\n  @@index([type])\n}\n\nmodel Users {\n  id              String     @id @default(uuid()) @db.Uuid\n  email           String     @unique @db.VarChar(50)\n  name            String     @db.VarChar(50)\n  password        String?    @db.Text()\n  googleId        String?    @unique @db.Text()\n  dateOfBirth     DateTime?\n  phone           String?    @unique @db.VarChar(15)\n  image           String?    @db.Text()\n  imagePublicId   String?    @db.Text()\n  role            UserRoles  @default(CUSTOMER)\n  status          UserStatus @default(ACTIVE)\n  emailVerifiedAt DateTime?\n  phoneVerifiedAt DateTime?\n  lastLoggedInAt  DateTime?\n  isDeleted       Boolean    @default(false)\n  tokenVersion    Int?       @default(0)\n  createdAt       DateTime   @default(now())\n  updatedAt       DateTime   @updatedAt()\n\n  carts            Carts?\n  wishlists        Wishlists?\n  addresses        Addresses[]\n  contactMessages  ContactMessages[]\n  couponUsages     CouponUsages[]\n  stockManagements StockManagements[]\n  productReviews   ProductReviews[]\n  notifications    Notifications[]\n  orders           Orders[]\n  passwordReset    PasswordReset[]\n  categories       Categories[]\n\n  @@index([role])\n  @@index([status])\n  @@index([createdAt])\n  @@index([isDeleted])\n}\n\nmodel Wishlists {\n  id        String   @id @default(uuid()) @db.Uuid\n  userId    String   @unique @db.Uuid\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items WishlistItems[]\n}\n\nmodel WishlistItems {\n  id         String   @id @default(uuid()) @db.Uuid\n  wishlistId String   @db.Uuid\n  productId  String   @db.Uuid\n  createdAt  DateTime @default(now())\n  updatedAt  DateTime @updatedAt()\n\n  wishlist Wishlists @relation(fields: [wishlistId], references: [id], onDelete: Cascade)\n  product  Products  @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  @@unique([wishlistId, productId])\n  @@index([productId])\n}\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n',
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
config2.runtimeDataModel = JSON.parse('{"models":{"Addresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressType","kind":"enum","type":"AddressType"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"isDefaultBilling","kind":"scalar","type":"Boolean"},{"name":"isDefaultShipping","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"AddressesToUsers"}],"dbName":null,"schema":null},"Banners":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"subtitle","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"mobileImage","kind":"scalar","type":"String"},{"name":"buttonText","kind":"scalar","type":"String"},{"name":"buttonLink","kind":"scalar","type":"String"},{"name":"position","kind":"enum","type":"BannerPosition"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"endsAt","kind":"scalar","type":"DateTime"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"BannerStatus"},{"name":"altText","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Brands":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"logoPublicId","kind":"scalar","type":"String"},{"name":"banner","kind":"scalar","type":"String"},{"name":"bannerPublicId","kind":"scalar","type":"String"},{"name":"website","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"BrandStatus"},{"name":"products","kind":"object","type":"Products","relationName":"BrandsToProducts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Carts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"CartsToUsers"},{"name":"items","kind":"object","type":"CartItems","relationName":"CartItemsToCarts"}],"dbName":null,"schema":null},"CartItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"cartId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"cart","kind":"object","type":"Carts","relationName":"CartItemsToCarts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"CartItemsToProductVariants"}],"dbName":null,"schema":null},"Categories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"creatorId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"parentId","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CategoryStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"createdBy","kind":"object","type":"Users","relationName":"CategoriesToUsers"},{"name":"parent","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"children","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"categoryProduct","kind":"object","type":"CategoryProducts","relationName":"CategoriesToCategoryProducts"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"CategoriesToSizeCharts"}],"dbName":null,"schema":null},"CategoryProducts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToCategoryProducts"},{"name":"product","kind":"object","type":"Products","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ContactMessages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"subject","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"category","kind":"enum","type":"ContactMessageCategory"},{"name":"status","kind":"enum","type":"ContactMessageStatus"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"repliedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"ContactMessagesToUsers"}],"dbName":null,"schema":null},"Coupons":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"code","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"CouponType"},{"name":"value","kind":"scalar","type":"Decimal"},{"name":"maxDiscount","kind":"scalar","type":"Decimal"},{"name":"minOrderAmount","kind":"scalar","type":"Decimal"},{"name":"usageLimit","kind":"scalar","type":"Int"},{"name":"usagePerUser","kind":"scalar","type":"Int"},{"name":"usedCount","kind":"scalar","type":"Int"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"firstOrderOnly","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CouponStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"usages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToCoupons"}],"dbName":null,"schema":null},"CouponUsages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"couponId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"couponCode","kind":"scalar","type":"String"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"coupon","kind":"object","type":"Coupons","relationName":"CouponUsagesToCoupons"},{"name":"user","kind":"object","type":"Users","relationName":"CouponUsagesToUsers"},{"name":"order","kind":"object","type":"Orders","relationName":"CouponUsagesToOrders"}],"dbName":null,"schema":null},"Faqs":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"question","kind":"scalar","type":"String"},{"name":"answer","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"FaqStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Inventories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantityOnHand","kind":"scalar","type":"Int"},{"name":"quantityReserved","kind":"scalar","type":"Int"},{"name":"reOrderLevel","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"InventoriesToProductVariants"},{"name":"stocks","kind":"object","type":"StockManagements","relationName":"InventoriesToStockManagements"}],"dbName":null,"schema":null},"Notifications":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"NotificationType"},{"name":"priority","kind":"enum","type":"NotificationPriority"},{"name":"channel","kind":"enum","type":"NotificationChannels"},{"name":"accountUrl","kind":"scalar","type":"String"},{"name":"metaData","kind":"scalar","type":"Json"},{"name":"isRead","kind":"scalar","type":"Boolean"},{"name":"readAt","kind":"scalar","type":"DateTime"},{"name":"sentAt","kind":"scalar","type":"DateTime"},{"name":"failedAt","kind":"scalar","type":"DateTime"},{"name":"failureReason","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"NotificationsToUsers"}],"dbName":null,"schema":null},"Orders":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderNumber","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"customerName","kind":"scalar","type":"String"},{"name":"customerEmail","kind":"scalar","type":"String"},{"name":"customerPhone","kind":"scalar","type":"String"},{"name":"payment","kind":"object","type":"Payments","relationName":"OrdersToPayments"},{"name":"shipping","kind":"object","type":"Shippings","relationName":"OrdersToShippings"},{"name":"status","kind":"enum","type":"OrderStatus"},{"name":"subtotal","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"shippingCost","kind":"scalar","type":"Decimal"},{"name":"taxAmount","kind":"scalar","type":"Decimal"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"customerNote","kind":"scalar","type":"String"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"confirmedAt","kind":"scalar","type":"DateTime"},{"name":"cancelledAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"OrdersToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToOrders"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"OrdersToRefunds"},{"name":"shippingAddress","kind":"object","type":"OrderAddresses","relationName":"OrderAddressesToOrders"},{"name":"items","kind":"object","type":"OrderItems","relationName":"OrderItemsToOrders"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrdersToStockManagements"}],"dbName":null,"schema":null},"OrderAddresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderAddressesToOrders"}],"dbName":null,"schema":null},"OrderItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categories","kind":"scalar","type":"String"},{"name":"productName","kind":"scalar","type":"String"},{"name":"productSlug","kind":"scalar","type":"String"},{"name":"productImage","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"variantName","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"unitPrice","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"totalPrice","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderItemsToOrders"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"OrderItemsToProductVariants"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrderItemsToStockManagements"}],"dbName":null,"schema":null},"PasswordReset":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"tokenHash","kind":"scalar","type":"String"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"PasswordResetToUsers"}],"dbName":null,"schema":null},"Payments":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"method","kind":"enum","type":"PaymentMethod"},{"name":"status","kind":"enum","type":"PaymentStatus"},{"name":"description","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"gatewayInfo","kind":"scalar","type":"Json"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToPayments"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"PaymentsToRefunds"}],"dbName":null,"schema":null},"Products":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"brandId","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"shortDescription","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductStatus"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"isNewArrival","kind":"scalar","type":"Boolean"},{"name":"isBestSeller","kind":"scalar","type":"Boolean"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"publishedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"ProductsToSizeCharts"},{"name":"brand","kind":"object","type":"Brands","relationName":"BrandsToProducts"},{"name":"gallery","kind":"object","type":"ProductImages","relationName":"ProductImagesToProducts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"ProductVariantsToProducts"},{"name":"review","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToProducts"},{"name":"wishlistItems","kind":"object","type":"WishlistItems","relationName":"ProductsToWishlistItems"},{"name":"categoryProducts","kind":"object","type":"CategoryProducts","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ProductImages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"url","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"alt","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"isPrimary","kind":"scalar","type":"Boolean"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductImagesToProducts"}],"dbName":null,"schema":null},"ProductReviews":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"title","kind":"scalar","type":"String"},{"name":"comment","kind":"scalar","type":"String"},{"name":"isVerifiedPurchase","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"ProductReviewStatus"},{"name":"helpfulContent","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductReviewsToProducts"},{"name":"user","kind":"object","type":"Users","relationName":"ProductReviewsToUsers"}],"dbName":null,"schema":null},"ProductVariants":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"barcode","kind":"scalar","type":"String"},{"name":"color","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"colorCode","kind":"scalar","type":"String"},{"name":"unit_cost","kind":"scalar","type":"Decimal"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"stock","kind":"scalar","type":"Int"},{"name":"reservedStock","kind":"scalar","type":"Int"},{"name":"lowStockThreshold","kind":"scalar","type":"Int"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductVariantStatus"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductVariantsToProducts"},{"name":"inventories","kind":"object","type":"Inventories","relationName":"InventoriesToProductVariants"},{"name":"cartItems","kind":"object","type":"CartItems","relationName":"CartItemsToProductVariants"},{"name":"orderItems","kind":"object","type":"OrderItems","relationName":"OrderItemsToProductVariants"}],"dbName":null,"schema":null},"Refunds":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"paymentId","kind":"scalar","type":"String"},{"name":"refundNumber","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"RefundStatus"},{"name":"gatewayRefundId","kind":"scalar","type":"String"},{"name":"transactionReference","kind":"scalar","type":"String"},{"name":"processedBy","kind":"scalar","type":"String"},{"name":"processedAt","kind":"scalar","type":"DateTime"},{"name":"completedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToRefunds"},{"name":"payment","kind":"object","type":"Payments","relationName":"PaymentsToRefunds"}],"dbName":null,"schema":null},"Shippings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"courierName","kind":"scalar","type":"String"},{"name":"courierService","kind":"scalar","type":"String"},{"name":"trackingNumber","kind":"scalar","type":"String"},{"name":"consignmentId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ShippingStatus"},{"name":"estimatedDelivery","kind":"scalar","type":"DateTime"},{"name":"shippingAt","kind":"scalar","type":"DateTime"},{"name":"deliveredAt","kind":"scalar","type":"DateTime"},{"name":"trackingUrl","kind":"scalar","type":"String"},{"name":"deliveryNote","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToShippings"}],"dbName":null,"schema":null},"SiteSettings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"key","kind":"scalar","type":"String"},{"name":"value","kind":"scalar","type":"Json"},{"name":"group","kind":"scalar","type":"String"},{"name":"label","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"isPublic","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeCharts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"unit","kind":"enum","type":"MeasurementUnit"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToSizeCharts"},{"name":"measurements","kind":"object","type":"SizeChartMeasurements","relationName":"SizeChartMeasurementsToSizeCharts"},{"name":"products","kind":"object","type":"Products","relationName":"ProductsToSizeCharts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeChartMeasurements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"measurements","kind":"scalar","type":"Json"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"SizeChartMeasurementsToSizeCharts"}],"dbName":null,"schema":null},"StockManagements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"inventoryId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"orderItemId","kind":"scalar","type":"String"},{"name":"performedById","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"StockManagementType"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"stockBefore","kind":"scalar","type":"Int"},{"name":"stockAfter","kind":"scalar","type":"Int"},{"name":"note","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"inventory","kind":"object","type":"Inventories","relationName":"InventoriesToStockManagements"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToStockManagements"},{"name":"orderItem","kind":"object","type":"OrderItems","relationName":"OrderItemsToStockManagements"},{"name":"performedBy","kind":"object","type":"Users","relationName":"StockManagementsToUsers"}],"dbName":null,"schema":null},"Users":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"googleId","kind":"scalar","type":"String"},{"name":"dateOfBirth","kind":"scalar","type":"DateTime"},{"name":"phone","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"UserRoles"},{"name":"status","kind":"enum","type":"UserStatus"},{"name":"emailVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"phoneVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"lastLoggedInAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"tokenVersion","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"carts","kind":"object","type":"Carts","relationName":"CartsToUsers"},{"name":"wishlists","kind":"object","type":"Wishlists","relationName":"UsersToWishlists"},{"name":"addresses","kind":"object","type":"Addresses","relationName":"AddressesToUsers"},{"name":"contactMessages","kind":"object","type":"ContactMessages","relationName":"ContactMessagesToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToUsers"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"StockManagementsToUsers"},{"name":"productReviews","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToUsers"},{"name":"notifications","kind":"object","type":"Notifications","relationName":"NotificationsToUsers"},{"name":"orders","kind":"object","type":"Orders","relationName":"OrdersToUsers"},{"name":"passwordReset","kind":"object","type":"PasswordReset","relationName":"PasswordResetToUsers"},{"name":"categories","kind":"object","type":"Categories","relationName":"CategoriesToUsers"}],"dbName":null,"schema":null},"Wishlists":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"UsersToWishlists"},{"name":"items","kind":"object","type":"WishlistItems","relationName":"WishlistItemsToWishlists"}],"dbName":null,"schema":null},"WishlistItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"wishlistId","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"wishlist","kind":"object","type":"Wishlists","relationName":"WishlistItemsToWishlists"},{"name":"product","kind":"object","type":"Products","relationName":"ProductsToWishlistItems"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config2.parameterizationSchema = {
  strings: JSON.parse('["where","user","orderBy","cursor","cart","createdBy","parent","children","category","product","categoryProduct","sizeChart","_count","measurements","products","brand","gallery","variant","review","items","wishlist","wishlistItems","categoryProducts","inventory","order","payment","refunds","shipping","usages","coupon","couponUsages","shippingAddress","stockManagements","orderItem","performedBy","stocks","inventories","cartItems","orderItems","carts","wishlists","addresses","contactMessages","productReviews","notifications","orders","passwordReset","categories","Addresses.findUnique","Addresses.findUniqueOrThrow","Addresses.findFirst","Addresses.findFirstOrThrow","Addresses.findMany","data","Addresses.createOne","Addresses.createMany","Addresses.createManyAndReturn","Addresses.updateOne","Addresses.updateMany","Addresses.updateManyAndReturn","create","update","Addresses.upsertOne","Addresses.deleteOne","Addresses.deleteMany","having","_min","_max","Addresses.groupBy","Addresses.aggregate","Banners.findUnique","Banners.findUniqueOrThrow","Banners.findFirst","Banners.findFirstOrThrow","Banners.findMany","Banners.createOne","Banners.createMany","Banners.createManyAndReturn","Banners.updateOne","Banners.updateMany","Banners.updateManyAndReturn","Banners.upsertOne","Banners.deleteOne","Banners.deleteMany","_avg","_sum","Banners.groupBy","Banners.aggregate","Brands.findUnique","Brands.findUniqueOrThrow","Brands.findFirst","Brands.findFirstOrThrow","Brands.findMany","Brands.createOne","Brands.createMany","Brands.createManyAndReturn","Brands.updateOne","Brands.updateMany","Brands.updateManyAndReturn","Brands.upsertOne","Brands.deleteOne","Brands.deleteMany","Brands.groupBy","Brands.aggregate","Carts.findUnique","Carts.findUniqueOrThrow","Carts.findFirst","Carts.findFirstOrThrow","Carts.findMany","Carts.createOne","Carts.createMany","Carts.createManyAndReturn","Carts.updateOne","Carts.updateMany","Carts.updateManyAndReturn","Carts.upsertOne","Carts.deleteOne","Carts.deleteMany","Carts.groupBy","Carts.aggregate","CartItems.findUnique","CartItems.findUniqueOrThrow","CartItems.findFirst","CartItems.findFirstOrThrow","CartItems.findMany","CartItems.createOne","CartItems.createMany","CartItems.createManyAndReturn","CartItems.updateOne","CartItems.updateMany","CartItems.updateManyAndReturn","CartItems.upsertOne","CartItems.deleteOne","CartItems.deleteMany","CartItems.groupBy","CartItems.aggregate","Categories.findUnique","Categories.findUniqueOrThrow","Categories.findFirst","Categories.findFirstOrThrow","Categories.findMany","Categories.createOne","Categories.createMany","Categories.createManyAndReturn","Categories.updateOne","Categories.updateMany","Categories.updateManyAndReturn","Categories.upsertOne","Categories.deleteOne","Categories.deleteMany","Categories.groupBy","Categories.aggregate","CategoryProducts.findUnique","CategoryProducts.findUniqueOrThrow","CategoryProducts.findFirst","CategoryProducts.findFirstOrThrow","CategoryProducts.findMany","CategoryProducts.createOne","CategoryProducts.createMany","CategoryProducts.createManyAndReturn","CategoryProducts.updateOne","CategoryProducts.updateMany","CategoryProducts.updateManyAndReturn","CategoryProducts.upsertOne","CategoryProducts.deleteOne","CategoryProducts.deleteMany","CategoryProducts.groupBy","CategoryProducts.aggregate","ContactMessages.findUnique","ContactMessages.findUniqueOrThrow","ContactMessages.findFirst","ContactMessages.findFirstOrThrow","ContactMessages.findMany","ContactMessages.createOne","ContactMessages.createMany","ContactMessages.createManyAndReturn","ContactMessages.updateOne","ContactMessages.updateMany","ContactMessages.updateManyAndReturn","ContactMessages.upsertOne","ContactMessages.deleteOne","ContactMessages.deleteMany","ContactMessages.groupBy","ContactMessages.aggregate","Coupons.findUnique","Coupons.findUniqueOrThrow","Coupons.findFirst","Coupons.findFirstOrThrow","Coupons.findMany","Coupons.createOne","Coupons.createMany","Coupons.createManyAndReturn","Coupons.updateOne","Coupons.updateMany","Coupons.updateManyAndReturn","Coupons.upsertOne","Coupons.deleteOne","Coupons.deleteMany","Coupons.groupBy","Coupons.aggregate","CouponUsages.findUnique","CouponUsages.findUniqueOrThrow","CouponUsages.findFirst","CouponUsages.findFirstOrThrow","CouponUsages.findMany","CouponUsages.createOne","CouponUsages.createMany","CouponUsages.createManyAndReturn","CouponUsages.updateOne","CouponUsages.updateMany","CouponUsages.updateManyAndReturn","CouponUsages.upsertOne","CouponUsages.deleteOne","CouponUsages.deleteMany","CouponUsages.groupBy","CouponUsages.aggregate","Faqs.findUnique","Faqs.findUniqueOrThrow","Faqs.findFirst","Faqs.findFirstOrThrow","Faqs.findMany","Faqs.createOne","Faqs.createMany","Faqs.createManyAndReturn","Faqs.updateOne","Faqs.updateMany","Faqs.updateManyAndReturn","Faqs.upsertOne","Faqs.deleteOne","Faqs.deleteMany","Faqs.groupBy","Faqs.aggregate","Inventories.findUnique","Inventories.findUniqueOrThrow","Inventories.findFirst","Inventories.findFirstOrThrow","Inventories.findMany","Inventories.createOne","Inventories.createMany","Inventories.createManyAndReturn","Inventories.updateOne","Inventories.updateMany","Inventories.updateManyAndReturn","Inventories.upsertOne","Inventories.deleteOne","Inventories.deleteMany","Inventories.groupBy","Inventories.aggregate","Notifications.findUnique","Notifications.findUniqueOrThrow","Notifications.findFirst","Notifications.findFirstOrThrow","Notifications.findMany","Notifications.createOne","Notifications.createMany","Notifications.createManyAndReturn","Notifications.updateOne","Notifications.updateMany","Notifications.updateManyAndReturn","Notifications.upsertOne","Notifications.deleteOne","Notifications.deleteMany","Notifications.groupBy","Notifications.aggregate","Orders.findUnique","Orders.findUniqueOrThrow","Orders.findFirst","Orders.findFirstOrThrow","Orders.findMany","Orders.createOne","Orders.createMany","Orders.createManyAndReturn","Orders.updateOne","Orders.updateMany","Orders.updateManyAndReturn","Orders.upsertOne","Orders.deleteOne","Orders.deleteMany","Orders.groupBy","Orders.aggregate","OrderAddresses.findUnique","OrderAddresses.findUniqueOrThrow","OrderAddresses.findFirst","OrderAddresses.findFirstOrThrow","OrderAddresses.findMany","OrderAddresses.createOne","OrderAddresses.createMany","OrderAddresses.createManyAndReturn","OrderAddresses.updateOne","OrderAddresses.updateMany","OrderAddresses.updateManyAndReturn","OrderAddresses.upsertOne","OrderAddresses.deleteOne","OrderAddresses.deleteMany","OrderAddresses.groupBy","OrderAddresses.aggregate","OrderItems.findUnique","OrderItems.findUniqueOrThrow","OrderItems.findFirst","OrderItems.findFirstOrThrow","OrderItems.findMany","OrderItems.createOne","OrderItems.createMany","OrderItems.createManyAndReturn","OrderItems.updateOne","OrderItems.updateMany","OrderItems.updateManyAndReturn","OrderItems.upsertOne","OrderItems.deleteOne","OrderItems.deleteMany","OrderItems.groupBy","OrderItems.aggregate","PasswordReset.findUnique","PasswordReset.findUniqueOrThrow","PasswordReset.findFirst","PasswordReset.findFirstOrThrow","PasswordReset.findMany","PasswordReset.createOne","PasswordReset.createMany","PasswordReset.createManyAndReturn","PasswordReset.updateOne","PasswordReset.updateMany","PasswordReset.updateManyAndReturn","PasswordReset.upsertOne","PasswordReset.deleteOne","PasswordReset.deleteMany","PasswordReset.groupBy","PasswordReset.aggregate","Payments.findUnique","Payments.findUniqueOrThrow","Payments.findFirst","Payments.findFirstOrThrow","Payments.findMany","Payments.createOne","Payments.createMany","Payments.createManyAndReturn","Payments.updateOne","Payments.updateMany","Payments.updateManyAndReturn","Payments.upsertOne","Payments.deleteOne","Payments.deleteMany","Payments.groupBy","Payments.aggregate","Products.findUnique","Products.findUniqueOrThrow","Products.findFirst","Products.findFirstOrThrow","Products.findMany","Products.createOne","Products.createMany","Products.createManyAndReturn","Products.updateOne","Products.updateMany","Products.updateManyAndReturn","Products.upsertOne","Products.deleteOne","Products.deleteMany","Products.groupBy","Products.aggregate","ProductImages.findUnique","ProductImages.findUniqueOrThrow","ProductImages.findFirst","ProductImages.findFirstOrThrow","ProductImages.findMany","ProductImages.createOne","ProductImages.createMany","ProductImages.createManyAndReturn","ProductImages.updateOne","ProductImages.updateMany","ProductImages.updateManyAndReturn","ProductImages.upsertOne","ProductImages.deleteOne","ProductImages.deleteMany","ProductImages.groupBy","ProductImages.aggregate","ProductReviews.findUnique","ProductReviews.findUniqueOrThrow","ProductReviews.findFirst","ProductReviews.findFirstOrThrow","ProductReviews.findMany","ProductReviews.createOne","ProductReviews.createMany","ProductReviews.createManyAndReturn","ProductReviews.updateOne","ProductReviews.updateMany","ProductReviews.updateManyAndReturn","ProductReviews.upsertOne","ProductReviews.deleteOne","ProductReviews.deleteMany","ProductReviews.groupBy","ProductReviews.aggregate","ProductVariants.findUnique","ProductVariants.findUniqueOrThrow","ProductVariants.findFirst","ProductVariants.findFirstOrThrow","ProductVariants.findMany","ProductVariants.createOne","ProductVariants.createMany","ProductVariants.createManyAndReturn","ProductVariants.updateOne","ProductVariants.updateMany","ProductVariants.updateManyAndReturn","ProductVariants.upsertOne","ProductVariants.deleteOne","ProductVariants.deleteMany","ProductVariants.groupBy","ProductVariants.aggregate","Refunds.findUnique","Refunds.findUniqueOrThrow","Refunds.findFirst","Refunds.findFirstOrThrow","Refunds.findMany","Refunds.createOne","Refunds.createMany","Refunds.createManyAndReturn","Refunds.updateOne","Refunds.updateMany","Refunds.updateManyAndReturn","Refunds.upsertOne","Refunds.deleteOne","Refunds.deleteMany","Refunds.groupBy","Refunds.aggregate","Shippings.findUnique","Shippings.findUniqueOrThrow","Shippings.findFirst","Shippings.findFirstOrThrow","Shippings.findMany","Shippings.createOne","Shippings.createMany","Shippings.createManyAndReturn","Shippings.updateOne","Shippings.updateMany","Shippings.updateManyAndReturn","Shippings.upsertOne","Shippings.deleteOne","Shippings.deleteMany","Shippings.groupBy","Shippings.aggregate","SiteSettings.findUnique","SiteSettings.findUniqueOrThrow","SiteSettings.findFirst","SiteSettings.findFirstOrThrow","SiteSettings.findMany","SiteSettings.createOne","SiteSettings.createMany","SiteSettings.createManyAndReturn","SiteSettings.updateOne","SiteSettings.updateMany","SiteSettings.updateManyAndReturn","SiteSettings.upsertOne","SiteSettings.deleteOne","SiteSettings.deleteMany","SiteSettings.groupBy","SiteSettings.aggregate","SizeCharts.findUnique","SizeCharts.findUniqueOrThrow","SizeCharts.findFirst","SizeCharts.findFirstOrThrow","SizeCharts.findMany","SizeCharts.createOne","SizeCharts.createMany","SizeCharts.createManyAndReturn","SizeCharts.updateOne","SizeCharts.updateMany","SizeCharts.updateManyAndReturn","SizeCharts.upsertOne","SizeCharts.deleteOne","SizeCharts.deleteMany","SizeCharts.groupBy","SizeCharts.aggregate","SizeChartMeasurements.findUnique","SizeChartMeasurements.findUniqueOrThrow","SizeChartMeasurements.findFirst","SizeChartMeasurements.findFirstOrThrow","SizeChartMeasurements.findMany","SizeChartMeasurements.createOne","SizeChartMeasurements.createMany","SizeChartMeasurements.createManyAndReturn","SizeChartMeasurements.updateOne","SizeChartMeasurements.updateMany","SizeChartMeasurements.updateManyAndReturn","SizeChartMeasurements.upsertOne","SizeChartMeasurements.deleteOne","SizeChartMeasurements.deleteMany","SizeChartMeasurements.groupBy","SizeChartMeasurements.aggregate","StockManagements.findUnique","StockManagements.findUniqueOrThrow","StockManagements.findFirst","StockManagements.findFirstOrThrow","StockManagements.findMany","StockManagements.createOne","StockManagements.createMany","StockManagements.createManyAndReturn","StockManagements.updateOne","StockManagements.updateMany","StockManagements.updateManyAndReturn","StockManagements.upsertOne","StockManagements.deleteOne","StockManagements.deleteMany","StockManagements.groupBy","StockManagements.aggregate","Users.findUnique","Users.findUniqueOrThrow","Users.findFirst","Users.findFirstOrThrow","Users.findMany","Users.createOne","Users.createMany","Users.createManyAndReturn","Users.updateOne","Users.updateMany","Users.updateManyAndReturn","Users.upsertOne","Users.deleteOne","Users.deleteMany","Users.groupBy","Users.aggregate","Wishlists.findUnique","Wishlists.findUniqueOrThrow","Wishlists.findFirst","Wishlists.findFirstOrThrow","Wishlists.findMany","Wishlists.createOne","Wishlists.createMany","Wishlists.createManyAndReturn","Wishlists.updateOne","Wishlists.updateMany","Wishlists.updateManyAndReturn","Wishlists.upsertOne","Wishlists.deleteOne","Wishlists.deleteMany","Wishlists.groupBy","Wishlists.aggregate","WishlistItems.findUnique","WishlistItems.findUniqueOrThrow","WishlistItems.findFirst","WishlistItems.findFirstOrThrow","WishlistItems.findMany","WishlistItems.createOne","WishlistItems.createMany","WishlistItems.createManyAndReturn","WishlistItems.updateOne","WishlistItems.updateMany","WishlistItems.updateManyAndReturn","WishlistItems.upsertOne","WishlistItems.deleteOne","WishlistItems.deleteMany","WishlistItems.groupBy","WishlistItems.aggregate","AND","OR","NOT","id","wishlistId","productId","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","userId","every","some","none","email","name","password","googleId","dateOfBirth","phone","image","imagePublicId","UserRoles","role","UserStatus","status","emailVerifiedAt","phoneVerifiedAt","lastLoggedInAt","isDeleted","tokenVersion","inventoryId","orderId","orderItemId","performedById","StockManagementType","type","quantity","stockBefore","stockAfter","note","sizeChartId","size","sortOrder","isActive","string_contains","string_starts_with","string_ends_with","array_starts_with","array_ends_with","array_contains","description","categoryId","MeasurementUnit","unit","key","value","group","label","isPublic","courierName","courierService","trackingNumber","consignmentId","ShippingStatus","estimatedDelivery","shippingAt","deliveredAt","trackingUrl","deliveryNote","paymentId","refundNumber","amount","currency","RefundStatus","gatewayRefundId","transactionReference","processedBy","processedAt","completedAt","sku","barcode","color","colorCode","unit_cost","price","salePrice","stock","reservedStock","lowStockThreshold","ProductVariantStatus","rating","title","comment","isVerifiedPurchase","ProductReviewStatus","helpfulContent","url","alt","logo","isPrimary","brandId","slug","shortDescription","ProductStatus","isFeatured","isNewArrival","isBestSeller","metaTitle","metaDescription","publishedAt","PaymentMethod","method","PaymentStatus","gatewayInfo","tokenHash","expiresAt","usedAt","variantId","productName","productSlug","productImage","variantName","unitPrice","discountAmount","totalPrice","addressLine","city","district","postalCode","country","landmark","deliveryInstructions","orderNumber","customerName","customerEmail","customerPhone","OrderStatus","subtotal","shippingCost","taxAmount","totalAmount","customerNote","adminNote","confirmedAt","cancelledAt","message","NotificationType","NotificationPriority","priority","NotificationChannels","channel","accountUrl","metaData","isRead","readAt","sentAt","failedAt","failureReason","quantityOnHand","quantityReserved","reOrderLevel","question","answer","displayOrder","FaqStatus","couponId","couponCode","code","CouponType","maxDiscount","minOrderAmount","usageLimit","usagePerUser","usedCount","startsAt","firstOrderOnly","CouponStatus","subject","ContactMessageCategory","ContactMessageStatus","repliedAt","creatorId","parentId","CategoryStatus","cartId","logoPublicId","banner","bannerPublicId","website","BrandStatus","subtitle","mobileImage","buttonText","buttonLink","BannerPosition","position","endsAt","BannerStatus","altText","AddressType","addressType","isDefaultBilling","isDefaultShipping","couponId_userId_orderId","wishlistId_productId","userId_productId","sizeChartId_size","cartId_variantId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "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_wUAAMoIACADAAAAMQAgAgAAMgAwAwAAMwAgCgkAAMkIACAUAADICAAgqAQAAMcIADCpBAAANQAQqgQAAMcIADCrBAEAqwcAIawEAQCrBwAhrQQBAKsHACGuBEAA6gYAIa8EQADqBgAhAgkAAKoOACAUAADfDAAgCwkAAMkIACAUAADICAAgqAQAAMcIADCpBAAANQAQqgQAAMcIADCrBAEAAAABrAQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACH-BQAAxggAIAMAAAA1ACACAAA2ADADAAA3ACADAAAANQAgAgAANgAwAwAANwAgAQAAADUAIAMAAAARACACAAASADADAAATACABAAAAKQAgAQAAAC0AIAEAAAAxACABAAAANQAgAQAAABEAIAwRAADwBwAgIwAAkAcAIKgEAADuBwAwqQQAAEEAEKoEAADuBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhpwUBAKsHACHQBQIA7wcAIdEFAgDvBwAh0gUCAO8HACEBAAAAQQAgExcAAMMIACAYAADECAAgIQAAxQgAICIAAOsGACCoBAAAwQgAMKkEAABDABCqBAAAwQgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIdAEAQCrBwAh0QQBALUIACHSBAEAtQgAIdMEAQCrBwAh1QQAAMII1QQi1gQCAO8HACHXBAIA7wcAIdgEAgDvBwAh2QQBAIUHACEHFwAAqA4AIBgAAIINACAhAACpDgAgIgAAgwkAINEEAACFCQAg0gQAAIUJACDZBAAAhQkAIBMXAADDCAAgGAAAxAgAICEAAMUIACAiAADrBgAgqAQAAMEIADCpBAAAQwAQqgQAAMEIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIdAEAQCrBwAh0QQBALUIACHSBAEAtQgAIdMEAQCrBwAh1QQAAMII1QQi1gQCAO8HACHXBAIA7wcAIdgEAgDvBwAh2QQBAIUHACEDAAAAQwAgAgAARAAwAwAARQAgHQEAAOsGACATAACvCAAgGQAAqwgAIBoAANoHACAbAACsCAAgHgAArQgAIB8AAK4IACAgAACQBwAgqAQAAKkIADCpBAAARwAQqgQAAKkIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIcoEAACqCLsFIq0FEAC9BwAhtgUBAIQHACG3BQEAhAcAIbgFAQCEBwAhuQUBAIQHACG7BRAAvQcAIbwFEAC9BwAhvQUQAL0HACG-BRAAvQcAIb8FAQCFBwAhwAUBAIUHACHBBUAAhgcAIcIFQACGBwAhAQAAAEcAIA8YAAC0BwAgGgAA2gcAIKgEAADXBwAwqQQAAEkAEKoEAADXBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhygQAANkHowUi0QQBAKsHACHkBAEAhQcAIfkEEAC9BwAh-gQBAIQHACGhBQAA2AehBSKjBQAArAcAIAEAAABJACAUGAAAtAcAIBkAAL8HACCoBAAAvAcAMKkEAABLABCqBAAAvAcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcoEAAC-B_wEItEEAQCrBwAh5AQBAIUHACH3BAEAqwcAIfgEAQCEBwAh-QQQAL0HACH6BAEAhAcAIfwEAQCFBwAh_QQBAIUHACH-BAEAhAcAIf8EQACGBwAhgAVAAIYHACEBAAAASwAgEhgAALQHACCoBAAAsgcAMKkEAABNABCqBAAAsgcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcoEAACzB_IEItEEAQCrBwAh7QQBAIUHACHuBAEAhQcAIe8EAQCFBwAh8AQBAIUHACHyBEAAhgcAIfMEQACGBwAh9ARAAIYHACH1BAEAhQcAIfYEAQCFBwAhAQAAAE0AIA8BAADrBgAgGAAAtAcAIB0AAMAIACCoBAAAvwgAMKkEAABPABCqBAAAvwgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAh0QQBAKsHACGmBUAA6gYAIa0FEAC9BwAh1wUBAKsHACHYBQEAhAcAIQEAAABPACADAQAAgwkAIBgAAIINACAdAACnDgAgEAEAAOsGACAYAAC0BwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIdEEAQAAAAGmBUAA6gYAIa0FEAC9BwAh1wUBAKsHACHYBQEAhAcAIf0FAAC-CAAgAwAAAE8AIAIAAFEAMAMAAFIAIAEAAABPACABAAAASwAgERgAALQHACCoBAAA3gcAMKkEAABWABCqBAAA3gcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxAQBAIQHACHRBAEAqwcAIa8FAQCEBwAhsAUBAIQHACGxBQEAhAcAIbIFAQCEBwAhswUBAIQHACG0BQEAhAcAIbUFAQCFBwAhAQAAAFYAIBYRAADwBwAgGAAAtAcAICAAAJAHACAvAQCEBwAhqAQAAL0IADCpBAAAWAAQqgQAAL0IADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHRBAEAqwcAIdYEAgDvBwAh5AQBAIUHACGBBQEAhAcAIacFAQCrBwAhqAUBAIQHACGpBQEAhAcAIaoFAQCEBwAhqwUBAIQHACGsBRAAvQcAIa0FEAC9BwAhrgUQAL0HACEEEQAAzQ0AIBgAAIINACAgAADjDAAg5AQAAIUJACAWEQAA8AcAIBgAALQHACAgAACQBwAgLwEAhAcAIagEAAC9CAAwqQQAAFgAEKoEAAC9CAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACHRBAEAqwcAIdYEAgDvBwAh5AQBAIUHACGBBQEAhAcAIacFAQCrBwAhqAUBAIQHACGpBQEAhAcAIaoFAQCEBwAhqwUBAIQHACGsBRAAvQcAIa0FEAC9BwAhrgUQAL0HACEDAAAAWAAgAgAAWQAwAwAAWgAgAwAAAEMAIAIAAEQAMAMAAEUAIAEAAABDACADAAAAQwAgAgAARAAwAwAARQAgAQAAAFgAIAEAAABDACABAAAAWAAgAQAAAEMAIAMAAAAFACACAAAGADADAAAHACADAAAAWAAgAgAAWQAwAwAAWgAgAQAAAAUAIAEAAABYACABAAAABQAgCQEAAOsGACATAADsBgAgqAQAAOkGADCpBAAAaAAQqgQAAOkGADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIQEAAABoACAUAQAA6wYAIKgEAAC6CAAwqQQAAGoAEKoEAAC6CAAwqwQBAKsHACGuBEAAhgcAIa8EQACGBwAhuwQBAKsHACHABAEAhAcAIcQEAQCEBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCEBwAhsgUBAIUHACGzBQEAhAcAIbQFAQCFBwAhtQUBAIQHACH6BQAAuwj6BSL7BSAAvAgAIfwFIAC8CAAhBwEAAIMJACCuBAAAhQkAIK8EAACFCQAgsgUAAIUJACC0BQAAhQkAIPsFAACFCQAg_AUAAIUJACADAAAAagAgAgAAawAwAwAAAQAgEQEAALgIACAIAAC2COUFIqgEAAC0CAAwqQQAAG0AEKoEAAC0CAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBALUIACG_BAEAhAcAIcAEAQCEBwAhxAQBAIUHACHKBAAAtwjmBSLABQEAhQcAIcMFAQCEBwAh4wUBAIQHACHmBUAAhgcAIQUBAACDCQAguwQAAIUJACDEBAAAhQkAIMAFAACFCQAg5gUAAIUJACARAQAAuAgAIAgAALYI5QUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIbsEAQC1CAAhvwQBAIQHACHABAEAhAcAIcQEAQCFBwAhygQAALcI5gUiwAUBAIUHACHDBQEAhAcAIeMFAQCEBwAh5gVAAIYHACEDAAAAbQAgAgAAbgAwAwAAbwAgIB4AAI8HACAgAACQBwAgJwAAiwcAICgAAIwHACApAACNBwAgKgAAjgcAICsAAJEHACAsAACSBwAgLQAAkwcAIC4AAJQHACAvAACVBwAgqAQAAIMHADCpBAAAcQAQqgQAAIMHADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG_BAEAhAcAIcAEAQCEBwAhwQQBAIUHACHCBAEAhQcAIcMEQACGBwAhxAQBAIUHACHFBAEAhQcAIcYEAQCFBwAhyAQAAIcHyAQiygQAAIgHygQiywRAAIYHACHMBEAAhgcAIc0EQACGBwAhzgQgAIkHACHPBAIAigcAIQEAAABxACADAAAATwAgAgAAUQAwAwAAUgAgAwAAAEMAIAIAAEQAMAMAAEUAIAMAAAAxACACAAAyADADAAAzACAUAQAA6wYAIKgEAACwCAAwqQQAAHYAEKoEAACwCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHVBAAAsQjFBSKNBQEAhAcAIcMFAQCEBwAhxgUAALIIxgUiyAUAALMIyAUiyQUBAIQHACHKBQAArAcAIMsFIACJBwAhzAVAAIYHACHNBUAAhgcAIc4FQACGBwAhzwUBAIUHACEFAQAAgwkAIMwFAACFCQAgzQUAAIUJACDOBQAAhQkAIM8FAACFCQAgFAEAAOsGACCoBAAAsAgAMKkEAAB2ABCqBAAAsAgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHVBAAAsQjFBSKNBQEAhAcAIcMFAQCEBwAhxgUAALIIxgUiyAUAALMIyAUiyQUBAIQHACHKBQAArAcAIMsFIACJBwAhzAVAAIYHACHNBUAAhgcAIc4FQACGBwAhzwUBAIUHACEDAAAAdgAgAgAAdwAwAwAAeAAgDAEAAIMJACATAACmDgAgGQAAiA0AIBoAAKoNACAbAACjDgAgHgAApA4AIB8AAKUOACAgAADjDAAgvwUAAIUJACDABQAAhQkAIMEFAACFCQAgwgUAAIUJACAdAQAA6wYAIBMAAK8IACAZAACrCAAgGgAA2gcAIBsAAKwIACAeAACtCAAgHwAArggAICAAAJAHACCoBAAAqQgAMKkEAABHABCqBAAAqQgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHKBAAAqgi7BSKtBRAAvQcAIbYFAQCEBwAhtwUBAIQHACG4BQEAhAcAIbkFAQCEBwAhuwUQAL0HACG8BRAAvQcAIb0FEAC9BwAhvgUQAL0HACG_BQEAhQcAIcAFAQCFBwAhwQVAAIYHACHCBUAAhgcAIQMAAABHACACAAB6ADADAAB7ACAKAQAA6wYAIKgEAACoCAAwqQQAAH0AEKoEAACoCAAwqwQBAKsHACGuBEAA6gYAIbsEAQCrBwAhpAUBAIQHACGlBUAA6gYAIaYFQACGBwAhAgEAAIMJACCmBQAAhQkAIAoBAADrBgAgqAQAAKgIADCpBAAAfQAQqgQAAKgIADCrBAEAAAABrgRAAOoGACG7BAEAqwcAIaQFAQAAAAGlBUAA6gYAIaYFQACGBwAhAwAAAH0AIAIAAH4AMAMAAH8AIAMAAAALACACAAAOADADAAAPACABAAAAagAgAQAAAG0AIAEAAABPACABAAAAQwAgAQAAADEAIAEAAAB2ACABAAAARwAgAQAAAH0AIAEAAAALACABAAAAAQAgAwAAAGoAIAIAAGsAMAMAAAEAIAMAAABqACACAABrADADAAABACADAAAAagAgAgAAawAwAwAAAQAgEQEAAKIOACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABwAQBAAAAAcQEAQAAAAGvBQEAAAABsAUBAAAAAbEFAQAAAAGyBQEAAAABswUBAAAAAbQFAQAAAAG1BQEAAAAB-gUAAAD6BQL7BSAAAAAB_AUgAAAAAQE1AACPAQAgEKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHABAEAAAABxAQBAAAAAa8FAQAAAAGwBQEAAAABsQUBAAAAAbIFAQAAAAGzBQEAAAABtAUBAAAAAbUFAQAAAAH6BQAAAPoFAvsFIAAAAAH8BSAAAAABATUAAJEBADABNQAAkQEAMBEBAAChDgAgqwQBAOoIACGuBEAAjAkAIa8EQACMCQAhuwQBAOoIACHABAEA6ggAIcQEAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAIsJACGzBQEA6ggAIbQFAQCLCQAhtQUBAOoIACH6BQAAuQz6BSL7BSAAtwkAIfwFIAC3CQAhAgAAAAEAIDUAAJQBACAQqwQBAOoIACGuBEAAjAkAIa8EQACMCQAhuwQBAOoIACHABAEA6ggAIcQEAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAIsJACGzBQEA6ggAIbQFAQCLCQAhtQUBAOoIACH6BQAAuQz6BSL7BSAAtwkAIfwFIAC3CQAhAgAAAGoAIDUAAJYBACACAAAAagAgNQAAlgEAIAMAAAABACA8AACPAQAgPQAAlAEAIAEAAAABACABAAAAagAgCQwAAJ4OACBCAACgDgAgQwAAnw4AIK4EAACFCQAgrwQAAIUJACCyBQAAhQkAILQFAACFCQAg-wUAAIUJACD8BQAAhQkAIBOoBAAApAgAMKkEAACdAQAQqgQAAKQIADCrBAEA4QYAIa4EQADwBgAhrwRAAPAGACG7BAEA4QYAIcAEAQDuBgAhxAQBAO4GACGvBQEA7gYAIbAFAQDuBgAhsQUBAO4GACGyBQEA7wYAIbMFAQDuBgAhtAUBAO8GACG1BQEA7gYAIfoFAAClCPoFIvsFIACkBwAh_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_Q0AIEIAAIAOACBDAAD_DQAgVAAA_g0AIFUAAIEOACAIqAQAAJAIADCpBAAA5gEAEKoEAACQCAAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAOEGACG-BRAAtgcAIQMAAAADACACAADlAQAwQQAA5gEAIAMAAAADACACAADUAQAwAwAA0QEAIAEAAAAHACABAAAABwAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAAAFACACAAAGADADAAAHACADAAAABQAgAgAABgAwAwAABwAgCAQAALUKACARAADRDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAacFAQAAAAHqBQEAAAABATUAAO4BACAGqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAacFAQAAAAHqBQEAAAABATUAAPABADABNQAA8AEAMAgEAACzCgAgEQAAzwwAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdYEAgDwCQAhpwUBAOoIACHqBQEA6ggAIQIAAAAHACA1AADzAQAgBqsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdYEAgDwCQAhpwUBAOoIACHqBQEA6ggAIQIAAAAFACA1AAD1AQAgAgAAAAUAIDUAAPUBACADAAAABwAgPAAA7gEAID0AAPMBACABAAAABwAgAQAAAAUAIAUMAAD4DQAgQgAA-w0AIEMAAPoNACBUAAD5DQAgVQAA_A0AIAmoBAAAjwgAMKkEAAD8AQAQqgQAAI8IADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHWBAIAmQcAIacFAQDhBgAh6gUBAOEGACEDAAAABQAgAgAA-wEAMEEAAPwBACADAAAABQAgAgAABgAwAwAABwAgAQAAAA8AIAEAAAAPACADAAAACwAgAgAADgAwAwAADwAgAwAAAAsAIAIAAA4AMAMAAA8AIAMAAAALACACAAAOADADAAAPACAVBQAAgwsAIAYAAIgLACAHAACECwAgCgAAhQsAIAsAAIYLACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOoFAs4EIAAAAAHkBAEAAAABlwUBAAAAAZoFIAAAAAGdBQEAAAABngUBAAAAAdUFAgAAAAHnBQEAAAAB6AUBAAAAAQE1AACEAgAgEKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6gUCzgQgAAAAAeQEAQAAAAGXBQEAAAABmgUgAAAAAZ0FAQAAAAGeBQEAAAAB1QUCAAAAAecFAQAAAAHoBQEAAAABATUAAIYCADABNQAAhgIAMAEAAAALACAVBQAAgQsAIAYAAKgJACAHAACpCQAgCgAAqgkAIAsAAKsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQCLCQAhxgQBAIsJACHKBAAApgnqBSLOBCAAjwkAIeQEAQCLCQAhlwUBAIsJACGaBSAAjwkAIZ0FAQCLCQAhngUBAIsJACHVBQIAkAkAIecFAQDqCAAh6AUBAIsJACECAAAADwAgNQAAigIAIBCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQCLCQAhxgQBAIsJACHKBAAApgnqBSLOBCAAjwkAIeQEAQCLCQAhlwUBAIsJACGaBSAAjwkAIZ0FAQCLCQAhngUBAIsJACHVBQIAkAkAIecFAQDqCAAh6AUBAIsJACECAAAACwAgNQAAjAIAIAIAAAALACA1AACMAgAgAQAAAAsAIAMAAAAPACA8AACEAgAgPQAAigIAIAEAAAAPACABAAAACwAgDQwAAPMNACBCAAD2DQAgQwAA9Q0AIFQAAPQNACBVAAD3DQAgxQQAAIUJACDGBAAAhQkAIOQEAACFCQAglwUAAIUJACCdBQAAhQkAIJ4FAACFCQAg1QUAAIUJACDoBQAAhQkAIBOoBAAAiwgAMKkEAACUAgAQqgQAAIsIADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHABAEA7gYAIcUEAQDvBgAhxgQBAO8GACHKBAAAjAjqBSLOBCAA8wYAIeQEAQDvBgAhlwUBAO8GACGaBSAA8wYAIZ0FAQDvBgAhngUBAO8GACHVBQIA9AYAIecFAQDhBgAh6AUBAJcHACEDAAAACwAgAgAAkwIAMEEAAJQCACADAAAACwAgAgAADgAwAwAADwAgAQAAABMAIAEAAAATACADAAAAEQAgAgAAEgAwAwAAEwAgAwAAABEAIAIAABIAMAMAABMAIAMAAAARACACAAASADADAAATACAFCAAA3AkAIAkAAPgKACCrBAEAAAABrQQBAAAAAeUEAQAAAAEBNQAAnAIAIAOrBAEAAAABrQQBAAAAAeUEAQAAAAEBNQAAngIAMAE1AACeAgAwBQgAANoJACAJAAD2CgAgqwQBAOoIACGtBAEA6ggAIeUEAQDqCAAhAgAAABMAIDUAAKECACADqwQBAOoIACGtBAEA6ggAIeUEAQDqCAAhAgAAABEAIDUAAKMCACACAAAAEQAgNQAAowIAIAMAAAATACA8AACcAgAgPQAAoQIAIAEAAAATACABAAAAEQAgAwwAAPANACBCAADyDQAgQwAA8Q0AIAaoBAAAiggAMKkEAACqAgAQqgQAAIoIADCrBAEA4QYAIa0EAQDhBgAh5QQBAOEGACEDAAAAEQAgAgAAqQIAMEEAAKoCACADAAAAEQAgAgAAEgAwAwAAEwAgAQAAAG8AIAEAAABvACADAAAAbQAgAgAAbgAwAwAAbwAgAwAAAG0AIAIAAG4AMAMAAG8AIAMAAABtACACAABuADADAABvACAOAQAA7w0AIAgAAADlBQKrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABvwQBAAAAAcAEAQAAAAHEBAEAAAABygQAAADmBQLABQEAAAABwwUBAAAAAeMFAQAAAAHmBUAAAAABATUAALICACANCAAAAOUFAqsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAG_BAEAAAABwAQBAAAAAcQEAQAAAAHKBAAAAOYFAsAFAQAAAAHDBQEAAAAB4wUBAAAAAeYFQAAAAAEBNQAAtAIAMAE1AAC0AgAwAQAAAHEAIA4BAADuDQAgCAAAqwzlBSKrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEAiwkAIb8EAQDqCAAhwAQBAOoIACHEBAEAiwkAIcoEAACsDOYFIsAFAQCLCQAhwwUBAOoIACHjBQEA6ggAIeYFQACMCQAhAgAAAG8AIDUAALgCACANCAAAqwzlBSKrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEAiwkAIb8EAQDqCAAhwAQBAOoIACHEBAEAiwkAIcoEAACsDOYFIsAFAQCLCQAhwwUBAOoIACHjBQEA6ggAIeYFQACMCQAhAgAAAG0AIDUAALoCACACAAAAbQAgNQAAugIAIAEAAABxACADAAAAbwAgPAAAsgIAID0AALgCACABAAAAbwAgAQAAAG0AIAcMAADrDQAgQgAA7Q0AIEMAAOwNACC7BAAAhQkAIMQEAACFCQAgwAUAAIUJACDmBQAAhQkAIBAIAACECOUFIqgEAACDCAAwqQQAAMICABCqBAAAgwgAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIbsEAQCXBwAhvwQBAO4GACHABAEA7gYAIcQEAQDvBgAhygQAAIUI5gUiwAUBAO8GACHDBQEA7gYAIeMFAQDuBgAh5gVAAPAGACEDAAAAbQAgAgAAwQIAMEEAAMICACADAAAAbQAgAgAAbgAwAwAAbwAgFRwAAI8HACCoBAAA_wcAMKkEAADIAgAQqgQAAP8HADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhygQAAIII4wUi1QQAAIAI2wUi5AQBAIUHACHpBBAAvQcAIaUFQACGBwAh2QUBAAAAAdsFEACBCAAh3AUQAIEIACHdBQIAigcAId4FAgCKBwAh3wUCAIoHACHgBUAAhgcAIeEFIACJBwAhAQAAAMUCACABAAAAxQIAIBUcAACPBwAgqAQAAP8HADCpBAAAyAIAEKoEAAD_BwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHKBAAAggjjBSLVBAAAgAjbBSLkBAEAhQcAIekEEAC9BwAhpQVAAIYHACHZBQEAhAcAIdsFEACBCAAh3AUQAIEIACHdBQIAigcAId4FAgCKBwAh3wUCAIoHACHgBUAAhgcAIeEFIACJBwAhCRwAAOIMACDkBAAAhQkAIKUFAACFCQAg2wUAAIUJACDcBQAAhQkAIN0FAACFCQAg3gUAAIUJACDfBQAAhQkAIOAFAACFCQAgAwAAAMgCACACAADJAgAwAwAAxQIAIAMAAADIAgAgAgAAyQIAMAMAAMUCACADAAAAyAIAIAIAAMkCADADAADFAgAgEhwAAOoNACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABygQAAADjBQLVBAAAANsFAuQEAQAAAAHpBBAAAAABpQVAAAAAAdkFAQAAAAHbBRAAAAAB3AUQAAAAAd0FAgAAAAHeBQIAAAAB3wUCAAAAAeAFQAAAAAHhBSAAAAABATUAAM0CACARqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcoEAAAA4wUC1QQAAADbBQLkBAEAAAAB6QQQAAAAAaUFQAAAAAHZBQEAAAAB2wUQAAAAAdwFEAAAAAHdBQIAAAAB3gUCAAAAAd8FAgAAAAHgBUAAAAAB4QUgAAAAAQE1AADPAgAwATUAAM8CADASHAAA4A0AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhygQAAN8N4wUi1QQAAN4N2wUi5AQBAIsJACHpBBAAxQkAIaUFQACMCQAh2QUBAOoIACHbBRAAxgkAIdwFEADGCQAh3QUCAJAJACHeBQIAkAkAId8FAgCQCQAh4AVAAIwJACHhBSAAjwkAIQIAAADFAgAgNQAA0gIAIBGrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcoEAADfDeMFItUEAADeDdsFIuQEAQCLCQAh6QQQAMUJACGlBUAAjAkAIdkFAQDqCAAh2wUQAMYJACHcBRAAxgkAId0FAgCQCQAh3gUCAJAJACHfBQIAkAkAIeAFQACMCQAh4QUgAI8JACECAAAAyAIAIDUAANQCACACAAAAyAIAIDUAANQCACADAAAAxQIAIDwAAM0CACA9AADSAgAgAQAAAMUCACABAAAAyAIAIA0MAADZDQAgQgAA3A0AIEMAANsNACBUAADaDQAgVQAA3Q0AIOQEAACFCQAgpQUAAIUJACDbBQAAhQkAINwFAACFCQAg3QUAAIUJACDeBQAAhQkAIN8FAACFCQAg4AUAAIUJACAUqAQAAPgHADCpBAAA2wIAEKoEAAD4BwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhwAQBAO4GACHKBAAA-gfjBSLVBAAA-QfbBSLkBAEA7wYAIekEEAC2BwAhpQVAAPAGACHZBQEA7gYAIdsFEADBBwAh3AUQAMEHACHdBQIA9AYAId4FAgD0BgAh3wUCAPQGACHgBUAA8AYAIeEFIADzBgAhAwAAAMgCACACAADaAgAwQQAA2wIAIAMAAADIAgAgAgAAyQIAMAMAAMUCACABAAAAUgAgAQAAAFIAIAMAAABPACACAABRADADAABSACADAAAATwAgAgAAUQAwAwAAUgAgAwAAAE8AIAIAAFEAMAMAAFIAIAwBAADRCwAgGAAAoAwAIB0AANALACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAAB0QQBAAAAAaYFQAAAAAGtBRAAAAAB1wUBAAAAAdgFAQAAAAEBNQAA4wIAIAmrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAAB0QQBAAAAAaYFQAAAAAGtBRAAAAAB1wUBAAAAAdgFAQAAAAEBNQAA5QIAMAE1AADlAgAwDAEAAM8LACAYAACeDAAgHQAAzgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAh0QQBAOoIACGmBUAA6wgAIa0FEADFCQAh1wUBAOoIACHYBQEA6ggAIQIAAABSACA1AADoAgAgCasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAh0QQBAOoIACGmBUAA6wgAIa0FEADFCQAh1wUBAOoIACHYBQEA6ggAIQIAAABPACA1AADqAgAgAgAAAE8AIDUAAOoCACADAAAAUgAgPAAA4wIAID0AAOgCACABAAAAUgAgAQAAAE8AIAUMAADUDQAgQgAA1w0AIEMAANYNACBUAADVDQAgVQAA2A0AIAyoBAAA9wcAMKkEAADxAgAQqgQAAPcHADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACG7BAEA4QYAIdEEAQDhBgAhpgVAAOIGACGtBRAAtgcAIdcFAQDhBgAh2AUBAO4GACEDAAAATwAgAgAA8AIAMEEAAPECACADAAAATwAgAgAAUQAwAwAAUgAgCwgBAIQHACGoBAAA9QcAMKkEAAD3AgAQqgQAAPUHADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcoEAAD2B9cFItMFAQCEBwAh1AUBAIQHACHVBQIA7wcAIQEAAAD0AgAgAQAAAPQCACALCAEAhAcAIagEAAD1BwAwqQQAAPcCABCqBAAA9QcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcoEAAD2B9cFItMFAQCEBwAh1AUBAIQHACHVBQIA7wcAIQADAAAA9wIAIAIAAPgCADADAAD0AgAgAwAAAPcCACACAAD4AgAwAwAA9AIAIAMAAAD3AgAgAgAA-AIAMAMAAPQCACAICAEAAAABqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAADXBQLTBQEAAAAB1AUBAAAAAdUFAgAAAAEBNQAA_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-wvGBSLIBQAA_AvIBSLJBQEA6ggAIcoFgAAAAAHLBSAAjwkAIcwFQACMCQAhzQVAAIwJACHOBUAAjAkAIc8FAQCLCQAhAgAAAHYAIDUAALEDACACAAAAdgAgNQAAsQMAIAMAAAB4ACA8AACqAwAgPQAArwMAIAEAAAB4ACABAAAAdgAgBwwAAMENACBCAADDDQAgQwAAwg0AIMwFAACFCQAgzQUAAIUJACDOBQAAhQkAIM8FAACFCQAgE6gEAADjBwAwqQQAALgDABCqBAAA4wcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIbsEAQDhBgAh1QQAAOQHxQUijQUBAO4GACHDBQEA7gYAIcYFAADlB8YFIsgFAADmB8gFIskFAQDuBgAhygUAAKAHACDLBSAA8wYAIcwFQADwBgAhzQVAAPAGACHOBUAA8AYAIc8FAQDvBgAhAwAAAHYAIAIAALcDADBBAAC4AwAgAwAAAHYAIAIAAHcAMAMAAHgAIAEAAAB7ACABAAAAewAgAwAAAEcAIAIAAHoAMAMAAHsAIAMAAABHACACAAB6ADADAAB7ACADAAAARwAgAgAAegAwAwAAewAgGgEAAMANACATAADuCwAgGQAA6QsAIBoAAOwLACAbAADqCwAgHgAA6wsAIB8AAO0LACAgAADvCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAcoEAAAAuwUCrQUQAAAAAbYFAQAAAAG3BQEAAAABuAUBAAAAAbkFAQAAAAG7BRAAAAABvAUQAAAAAb0FEAAAAAG-BRAAAAABvwUBAAAAAcAFAQAAAAHBBUAAAAABwgVAAAAAAQE1AADAAwAgEqsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHKBAAAALsFAq0FEAAAAAG2BQEAAAABtwUBAAAAAbgFAQAAAAG5BQEAAAABuwUQAAAAAbwFEAAAAAG9BRAAAAABvgUQAAAAAb8FAQAAAAHABQEAAAABwQVAAAAAAcIFQAAAAAEBNQAAwgMAMAE1AADCAwAwGgEAAL8NACATAACmCwAgGQAAoQsAIBoAAKQLACAbAACiCwAgHgAAowsAIB8AAKULACAgAACnCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAnwu7BSKtBRAAxQkAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIbkFAQDqCAAhuwUQAMUJACG8BRAAxQkAIb0FEADFCQAhvgUQAMUJACG_BQEAiwkAIcAFAQCLCQAhwQVAAIwJACHCBUAAjAkAIQIAAAB7ACA1AADFAwAgEqsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ8LuwUirQUQAMUJACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG5BQEA6ggAIbsFEADFCQAhvAUQAMUJACG9BRAAxQkAIb4FEADFCQAhvwUBAIsJACHABQEAiwkAIcEFQACMCQAhwgVAAIwJACECAAAARwAgNQAAxwMAIAIAAABHACA1AADHAwAgAwAAAHsAIDwAAMADACA9AADFAwAgAQAAAHsAIAEAAABHACAJDAAAug0AIEIAAL0NACBDAAC8DQAgVAAAuw0AIFUAAL4NACC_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_ACADAAAAfQAgAgAAfgAwAwAAfwAgAwAAAH0AIAIAAH4AMAMAAH8AIAMAAAB9ACACAAB-ADADAAB_ACAHAQAArw0AIKsEAQAAAAGuBEAAAAABuwQBAAAAAaQFAQAAAAGlBUAAAAABpgVAAAAAAQE1AACEBAAgBqsEAQAAAAGuBEAAAAABuwQBAAAAAaQFAQAAAAGlBUAAAAABpgVAAAAAAQE1AACGBAAwATUAAIYEADAHAQAArg0AIKsEAQDqCAAhrgRAAOsIACG7BAEA6ggAIaQFAQDqCAAhpQVAAOsIACGmBUAAjAkAIQIAAAB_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_BAAgAgAAAC0AIDUAAP8EACADAAAALwAgPAAA-AQAID0AAP0EACABAAAALwAgAQAAAC0AIAsMAACJDQAgQgAAjA0AIEMAAIsNACBUAACKDQAgVQAAjQ0AINsEAACFCQAgggUAAIUJACCDBQAAhQkAIIQFAACFCQAghQUAAIUJACCHBQAAhQkAIBaoBAAAwAcAMKkEAACGBQAQqgQAAMAHADCrBAEA4QYAIa0EAQDhBgAhrgRAAOIGACGvBEAA4gYAIcUEAQDuBgAhxgQBAO4GACHKBAAAwgeMBSLOBCAA8wYAIdsEAQDvBgAhgQUBAO4GACGCBQEA7wYAIYMFAQDvBgAhhAUBAO8GACGFBRAAwQcAIYYFEAC2BwAhhwUQAMEHACGIBQIAmQcAIYkFAgCZBwAhigUCAJkHACEDAAAALQAgAgAAhQUAMEEAAIYFACADAAAALQAgAgAALgAwAwAALwAgFBgAALQHACAZAAC_BwAgqAQAALwHADCpBAAASwAQqgQAALwHADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcoEAAC-B_wEItEEAQAAAAHkBAEAhQcAIfcEAQAAAAH4BAEAhAcAIfkEEAC9BwAh-gQBAIQHACH8BAEAhQcAIf0EAQCFBwAh_gQBAIQHACH_BEAAhgcAIYAFQACGBwAhAQAAAIkFACABAAAAiQUAIAcYAACCDQAgGQAAiA0AIOQEAACFCQAg_AQAAIUJACD9BAAAhQkAIP8EAACFCQAggAUAAIUJACADAAAASwAgAgAAjAUAMAMAAIkFACADAAAASwAgAgAAjAUAMAMAAIkFACADAAAASwAgAgAAjAUAMAMAAIkFACARGAAA5gsAIBkAAMgLACCrBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPwEAtEEAQAAAAHkBAEAAAAB9wQBAAAAAfgEAQAAAAH5BBAAAAAB-gQBAAAAAfwEAQAAAAH9BAEAAAAB_gQBAAAAAf8EQAAAAAGABUAAAAABATUAAJAFACAPqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAAD8BALRBAEAAAAB5AQBAAAAAfcEAQAAAAH4BAEAAAAB-QQQAAAAAfoEAQAAAAH8BAEAAAAB_QQBAAAAAf4EAQAAAAH_BEAAAAABgAVAAAAAAQE1AACSBQAwATUAAJIFADARGAAA5QsAIBkAAMcLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAAxgv8BCLRBAEA6ggAIeQEAQCLCQAh9wQBAOoIACH4BAEA6ggAIfkEEADFCQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhAgAAAIkFACA1AACVBQAgD6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADGC_wEItEEAQDqCAAh5AQBAIsJACH3BAEA6ggAIfgEAQDqCAAh-QQQAMUJACH6BAEA6ggAIfwEAQCLCQAh_QQBAIsJACH-BAEA6ggAIf8EQACMCQAhgAVAAIwJACECAAAASwAgNQAAlwUAIAIAAABLACA1AACXBQAgAwAAAIkFACA8AACQBQAgPQAAlQUAIAEAAACJBQAgAQAAAEsAIAoMAACDDQAgQgAAhg0AIEMAAIUNACBUAACEDQAgVQAAhw0AIOQEAACFCQAg_AQAAIUJACD9BAAAhQkAIP8EAACFCQAggAUAAIUJACASqAQAALUHADCpBAAAngUAEKoEAAC1BwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhygQAALcH_AQi0QQBAOEGACHkBAEA7wYAIfcEAQDhBgAh-AQBAO4GACH5BBAAtgcAIfoEAQDuBgAh_AQBAO8GACH9BAEA7wYAIf4EAQDuBgAh_wRAAPAGACGABUAA8AYAIQMAAABLACACAACdBQAwQQAAngUAIAMAAABLACACAACMBQAwAwAAiQUAIBIYAAC0BwAgqAQAALIHADCpBAAATQAQqgQAALIHADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcoEAACzB_IEItEEAQAAAAHtBAEAhQcAIe4EAQCFBwAh7wQBAAAAAfAEAQAAAAHyBEAAhgcAIfMEQACGBwAh9ARAAIYHACH1BAEAhQcAIfYEAQCFBwAhAQAAAKEFACABAAAAoQUAIAoYAACCDQAg7QQAAIUJACDuBAAAhQkAIO8EAACFCQAg8AQAAIUJACDyBAAAhQkAIPMEAACFCQAg9AQAAIUJACD1BAAAhQkAIPYEAACFCQAgAwAAAE0AIAIAAKQFADADAAChBQAgAwAAAE0AIAIAAKQFADADAAChBQAgAwAAAE0AIAIAAKQFADADAAChBQAgDxgAAIENACCrBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAtEEAQAAAAHtBAEAAAAB7gQBAAAAAe8EAQAAAAHwBAEAAAAB8gRAAAAAAfMEQAAAAAH0BEAAAAAB9QQBAAAAAfYEAQAAAAEBNQAAqAUAIA6rBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAtEEAQAAAAHtBAEAAAAB7gQBAAAAAe8EAQAAAAHwBAEAAAAB8gRAAAAAAfMEQAAAAAH0BEAAAAAB9QQBAAAAAfYEAQAAAAEBNQAAqgUAMAE1AACqBQAwDxgAAIANACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA1wvyBCLRBAEA6ggAIe0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQIAAAChBQAgNQAArQUAIA6rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA1wvyBCLRBAEA6ggAIe0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQIAAABNACA1AACvBQAgAgAAAE0AIDUAAK8FACADAAAAoQUAIDwAAKgFACA9AACtBQAgAQAAAKEFACABAAAATQAgDAwAAP0MACBCAAD_DAAgQwAA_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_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_BgAgsARAAAAAAbEEQAAAAAWyBEAAAAAFswRAAAAAAbQEQAAAAAG1BEAAAAABtgRAAAAAAbcEQAD-BgAhBwwAAOQGACBCAAD9BgAgQwAA_QYAILAEAAAAyAQCsQQAAADIBAiyBAAAAMgECLcEAAD8BsgEIgcMAADkBgAgQgAA-wYAIEMAAPsGACCwBAAAAMoEArEEAAAAygQIsgQAAADKBAi3BAAA-gbKBCIFDAAA5AYAIEIAAPkGACBDAAD5BgAgsAQgAAAAAbcEIAD4BgAhDQwAAPYGACBCAAD2BgAgQwAA9gYAIFQAAPcGACBVAAD2BgAgsAQCAAAAAbEEAgAAAAWyBAIAAAAFswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgD1BgAhDQwAAPYGACBCAAD2BgAgQwAA9gYAIFQAAPcGACBVAAD2BgAgsAQCAAAAAbEEAgAAAAWyBAIAAAAFswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgD1BgAhCLAEAgAAAAGxBAIAAAAFsgQCAAAABbMEAgAAAAG0BAIAAAABtQQCAAAAAbYEAgAAAAG3BAIA9gYAIQiwBAgAAAABsQQIAAAABbIECAAAAAWzBAgAAAABtAQIAAAAAbUECAAAAAG2BAgAAAABtwQIAPcGACEFDAAA5AYAIEIAAPkGACBDAAD5BgAgsAQgAAAAAbcEIAD4BgAhArAEIAAAAAG3BCAA-QYAIQcMAADkBgAgQgAA-wYAIEMAAPsGACCwBAAAAMoEArEEAAAAygQIsgQAAADKBAi3BAAA-gbKBCIEsAQAAADKBAKxBAAAAMoECLIEAAAAygQItwQAAPsGygQiBwwAAOQGACBCAAD9BgAgQwAA_QYAILAEAAAAyAQCsQQAAADIBAiyBAAAAMgECLcEAAD8BsgEIgSwBAAAAMgEArEEAAAAyAQIsgQAAADIBAi3BAAA_QbIBCILDAAA9gYAIEIAAP8GACBDAAD_BgAgsARAAAAAAbEEQAAAAAWyBEAAAAAFswRAAAAAAbQEQAAAAAG1BEAAAAABtgRAAAAAAbcEQAD-BgAhCLAEQAAAAAGxBEAAAAAFsgRAAAAABbMEQAAAAAG0BEAAAAABtQRAAAAAAbYEQAAAAAG3BEAA_wYAIQ4MAAD2BgAgQgAAgQcAIEMAAIEHACCwBAEAAAABsQQBAAAABbIEAQAAAAWzBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABtwQBAIAHACG4BAEAAAABuQQBAAAAAboEAQAAAAELsAQBAAAAAbEEAQAAAAWyBAEAAAAFswQBAAAAAbQEAQAAAAG1BAEAAAABtgQBAAAAAbcEAQCBBwAhuAQBAAAAAbkEAQAAAAG6BAEAAAABDgwAAOQGACBCAADnBgAgQwAA5wYAILAEAQAAAAGxBAEAAAAEsgQBAAAABLMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAggcAIbgEAQAAAAG5BAEAAAABugQBAAAAASAeAACPBwAgIAAAkAcAICcAAIsHACAoAACMBwAgKQAAjQcAICoAAI4HACArAACRBwAgLAAAkgcAIC0AAJMHACAuAACUBwAgLwAAlQcAIKgEAACDBwAwqQQAAHEAEKoEAACDBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhvwQBAIQHACHABAEAhAcAIcEEAQCFBwAhwgQBAIUHACHDBEAAhgcAIcQEAQCFBwAhxQQBAIUHACHGBAEAhQcAIcgEAACHB8gEIsoEAACIB8oEIssEQACGBwAhzARAAIYHACHNBEAAhgcAIc4EIACJBwAhzwQCAIoHACELsAQBAAAAAbEEAQAAAASyBAEAAAAEswQBAAAAAbQEAQAAAAG1BAEAAAABtgQBAAAAAbcEAQDnBgAhuAQBAAAAAbkEAQAAAAG6BAEAAAABC7AEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAgQcAIbgEAQAAAAG5BAEAAAABugQBAAAAAQiwBEAAAAABsQRAAAAABbIEQAAAAAWzBEAAAAABtARAAAAAAbUEQAAAAAG2BEAAAAABtwRAAP8GACEEsAQAAADIBAKxBAAAAMgECLIEAAAAyAQItwQAAP0GyAQiBLAEAAAAygQCsQQAAADKBAiyBAAAAMoECLcEAAD7BsoEIgKwBCAAAAABtwQgAPkGACEIsAQCAAAAAbEEAgAAAAWyBAIAAAAFswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgD2BgAhDAEAAOsGACATAACSCAAgqAQAAJEIADCpBAAAAwAQqgQAAJEIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIb4FEAC9BwAhggYAAAMAIIMGAAADACALAQAA6wYAIBMAAOwGACCoBAAA6QYAMKkEAABoABCqBAAA6QYAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAhggYAAGgAIIMGAABoACADvAQAAGoAIL0EAABqACC-BAAAagAgA7wEAABtACC9BAAAbQAgvgQAAG0AIAO8BAAATwAgvQQAAE8AIL4EAABPACADvAQAAEMAIL0EAABDACC-BAAAQwAgA7wEAAAxACC9BAAAMQAgvgQAADEAIAO8BAAAdgAgvQQAAHYAIL4EAAB2ACADvAQAAEcAIL0EAABHACC-BAAARwAgA7wEAAB9ACC9BAAAfQAgvgQAAH0AIAO8BAAACwAgvQQAAAsAIL4EAAALACAPqAQAAJYHADCpBAAAlwYAEKoEAACWBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAh0AQBAOEGACHRBAEAlwcAIdIEAQCXBwAh0wQBAOEGACHVBAAAmAfVBCLWBAIAmQcAIdcEAgCZBwAh2AQCAJkHACHZBAEA7wYAIQsMAAD2BgAgQgAAgQcAIEMAAIEHACCwBAEAAAABsQQBAAAABbIEAQAAAAWzBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABtwQBAJ4HACEHDAAA5AYAIEIAAJ0HACBDAACdBwAgsAQAAADVBAKxBAAAANUECLIEAAAA1QQItwQAAJwH1QQiDQwAAOQGACBCAADkBgAgQwAA5AYAIFQAAJsHACBVAADkBgAgsAQCAAAAAbEEAgAAAASyBAIAAAAEswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgCaBwAhDQwAAOQGACBCAADkBgAgQwAA5AYAIFQAAJsHACBVAADkBgAgsAQCAAAAAbEEAgAAAASyBAIAAAAEswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgCaBwAhCLAECAAAAAGxBAgAAAAEsgQIAAAABLMECAAAAAG0BAgAAAABtQQIAAAAAbYECAAAAAG3BAgAmwcAIQcMAADkBgAgQgAAnQcAIEMAAJ0HACCwBAAAANUEArEEAAAA1QQIsgQAAADVBAi3BAAAnAfVBCIEsAQAAADVBAKxBAAAANUECLIEAAAA1QQItwQAAJ0H1QQiCwwAAPYGACBCAACBBwAgQwAAgQcAILAEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAngcAIQkNAACgBwAgqAQAAJ8HADCpBAAA_QUAEKoEAACfBwAwqwQBAOEGACHaBAEA4QYAIdsEAQDuBgAh3AQCAJkHACHdBCAA8wYAIQ8MAADkBgAgQgAAoQcAIEMAAKEHACCwBIAAAAABswSAAAAAAbQEgAAAAAG1BIAAAAABtgSAAAAAAbcEgAAAAAHeBAEAAAAB3wQBAAAAAeAEAQAAAAHhBIAAAAAB4gSAAAAAAeMEgAAAAAEMsASAAAAAAbMEgAAAAAG0BIAAAAABtQSAAAAAAbYEgAAAAAG3BIAAAAAB3gQBAAAAAd8EAQAAAAHgBAEAAAAB4QSAAAAAAeIEgAAAAAHjBIAAAAABDKgEAACiBwAwqQQAAOcFABCqBAAAogcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcAEAQDuBgAhzgQgAKQHACHdBCAA8wYAIeQEAQDvBgAh5QQBAJcHACHnBAAAowfnBCIHDAAA5AYAIEIAAKgHACBDAACoBwAgsAQAAADnBAKxBAAAAOcECLIEAAAA5wQItwQAAKcH5wQiBQwAAPYGACBCAACmBwAgQwAApgcAILAEIAAAAAG3BCAApQcAIQUMAAD2BgAgQgAApgcAIEMAAKYHACCwBCAAAAABtwQgAKUHACECsAQgAAAAAbcEIACmBwAhBwwAAOQGACBCAACoBwAgQwAAqAcAILAEAAAA5wQCsQQAAADnBAiyBAAAAOcECLcEAACnB-cEIgSwBAAAAOcEArEEAAAA5wQIsgQAAADnBAi3BAAAqAfnBCIMqAQAAKkHADCpBAAAzwUAEKoEAACpBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAh5AQBAO8GACHoBAEA7gYAIekEAACgBwAg6gQBAO4GACHrBAEA7wYAIewEIADzBgAhDKgEAACqBwAwqQQAALwFABCqBAAAqgcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIeQEAQCFBwAh6AQBAIQHACHpBAAArAcAIOoEAQCEBwAh6wQBAIUHACHsBCAAiQcAIQiwBAEAAAABsQQBAAAABLIEAQAAAASzBAEAAAABtAQBAAAAAbUEAQAAAAG2BAEAAAABtwQBAK0HACEMsASAAAAAAbMEgAAAAAG0BIAAAAABtQSAAAAAAbYEgAAAAAG3BIAAAAAB3gQBAAAAAd8EAQAAAAHgBAEAAAAB4QSAAAAAAeIEgAAAAAHjBIAAAAABCLAEAQAAAAGxBAEAAAAEsgQBAAAABLMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEArQcAIRGoBAAArgcAMKkEAAC2BQAQqgQAAK4HADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHKBAAArwfyBCLRBAEA4QYAIe0EAQDvBgAh7gQBAO8GACHvBAEA7wYAIfAEAQDvBgAh8gRAAPAGACHzBEAA8AYAIfQEQADwBgAh9QQBAO8GACH2BAEA7wYAIQcMAADkBgAgQgAAsQcAIEMAALEHACCwBAAAAPIEArEEAAAA8gQIsgQAAADyBAi3BAAAsAfyBCIHDAAA5AYAIEIAALEHACBDAACxBwAgsAQAAADyBAKxBAAAAPIECLIEAAAA8gQItwQAALAH8gQiBLAEAAAA8gQCsQQAAADyBAiyBAAAAPIECLcEAACxB_IEIhIYAAC0BwAgqAQAALIHADCpBAAATQAQqgQAALIHADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHKBAAAswfyBCLRBAEAqwcAIe0EAQCFBwAh7gQBAIUHACHvBAEAhQcAIfAEAQCFBwAh8gRAAIYHACHzBEAAhgcAIfQEQACGBwAh9QQBAIUHACH2BAEAhQcAIQSwBAAAAPIEArEEAAAA8gQIsgQAAADyBAi3BAAAsQfyBCIfAQAA6wYAIBMAAK8IACAZAACrCAAgGgAA2gcAIBsAAKwIACAeAACtCAAgHwAArggAICAAAJAHACCoBAAAqQgAMKkEAABHABCqBAAAqQgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAhygQAAKoIuwUirQUQAL0HACG2BQEAhAcAIbcFAQCEBwAhuAUBAIQHACG5BQEAhAcAIbsFEAC9BwAhvAUQAL0HACG9BRAAvQcAIb4FEAC9BwAhvwUBAIUHACHABQEAhQcAIcEFQACGBwAhwgVAAIYHACGCBgAARwAggwYAAEcAIBKoBAAAtQcAMKkEAACeBQAQqgQAALUHADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHKBAAAtwf8BCLRBAEA4QYAIeQEAQDvBgAh9wQBAOEGACH4BAEA7gYAIfkEEAC2BwAh-gQBAO4GACH8BAEA7wYAIf0EAQDvBgAh_gQBAO4GACH_BEAA8AYAIYAFQADwBgAhDQwAAOQGACBCAAC7BwAgQwAAuwcAIFQAALsHACBVAAC7BwAgsAQQAAAAAbEEEAAAAASyBBAAAAAEswQQAAAAAbQEEAAAAAG1BBAAAAABtgQQAAAAAbcEEAC6BwAhBwwAAOQGACBCAAC5BwAgQwAAuQcAILAEAAAA_AQCsQQAAAD8BAiyBAAAAPwECLcEAAC4B_wEIgcMAADkBgAgQgAAuQcAIEMAALkHACCwBAAAAPwEArEEAAAA_AQIsgQAAAD8BAi3BAAAuAf8BCIEsAQAAAD8BAKxBAAAAPwECLIEAAAA_AQItwQAALkH_AQiDQwAAOQGACBCAAC7BwAgQwAAuwcAIFQAALsHACBVAAC7BwAgsAQQAAAAAbEEEAAAAASyBBAAAAAEswQQAAAAAbQEEAAAAAG1BBAAAAABtgQQAAAAAbcEEAC6BwAhCLAEEAAAAAGxBBAAAAAEsgQQAAAABLMEEAAAAAG0BBAAAAABtQQQAAAAAbYEEAAAAAG3BBAAuwcAIRQYAAC0BwAgGQAAvwcAIKgEAAC8BwAwqQQAAEsAEKoEAAC8BwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhygQAAL4H_AQi0QQBAKsHACHkBAEAhQcAIfcEAQCrBwAh-AQBAIQHACH5BBAAvQcAIfoEAQCEBwAh_AQBAIUHACH9BAEAhQcAIf4EAQCEBwAh_wRAAIYHACGABUAAhgcAIQiwBBAAAAABsQQQAAAABLIEEAAAAASzBBAAAAABtAQQAAAAAbUEEAAAAAG2BBAAAAABtwQQALsHACEEsAQAAAD8BAKxBAAAAPwECLIEAAAA_AQItwQAALkH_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_BwAgqAQAALwHADCpBAAASwAQqgQAALwHADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHKBAAAvgf8BCLRBAEAqwcAIeQEAQCFBwAh9wQBAKsHACH4BAEAhAcAIfkEEAC9BwAh-gQBAIQHACH8BAEAhQcAIf0EAQCFBwAh_gQBAIQHACH_BEAAhgcAIYAFQACGBwAhggYAAEsAIIMGAABLACAJqAQAANsHADCpBAAAkgQAEKoEAADbBwAwqwQBAOEGACGuBEAA4gYAIbsEAQDhBgAhpAUBAO4GACGlBUAA4gYAIaYFQADwBgAhEy8BAO4GACGoBAAA3AcAMKkEAAD8AwAQqgQAANwHADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHRBAEA4QYAIdYEAgCZBwAh5AQBAO8GACGBBQEA7gYAIacFAQDhBgAhqAUBAO4GACGpBQEA7gYAIaoFAQDuBgAhqwUBAO4GACGsBRAAtgcAIa0FEAC2BwAhrgUQALYHACEQqAQAAN0HADCpBAAA5gMAEKoEAADdBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhwAQBAO4GACHEBAEA7gYAIdEEAQDhBgAhrwUBAO4GACGwBQEA7gYAIbEFAQDuBgAhsgUBAO4GACGzBQEA7gYAIbQFAQDuBgAhtQUBAO8GACERGAAAtAcAIKgEAADeBwAwqQQAAFYAEKoEAADeBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHEBAEAhAcAIdEEAQCrBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCEBwAhsgUBAIQHACGzBQEAhAcAIbQFAQCEBwAhtQUBAIUHACEVqAQAAN8HADCpBAAAzgMAEKoEAADfBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAOEGACHKBAAA4Ae7BSKtBRAAtgcAIbYFAQDuBgAhtwUBAO4GACG4BQEA7gYAIbkFAQDuBgAhuwUQALYHACG8BRAAtgcAIb0FEAC2BwAhvgUQALYHACG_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_gcAIEMAAP4HACCwBAAAANsFArEEAAAA2wUIsgQAAADbBQi3BAAA_QfbBSIHDAAA5AYAIEIAAPwHACBDAAD8BwAgsAQAAADjBQKxBAAAAOMFCLIEAAAA4wUItwQAAPsH4wUiBwwAAOQGACBCAAD8BwAgQwAA_AcAILAEAAAA4wUCsQQAAADjBQiyBAAAAOMFCLcEAAD7B-MFIgSwBAAAAOMFArEEAAAA4wUIsgQAAADjBQi3BAAA_AfjBSIHDAAA5AYAIEIAAP4HACBDAAD-BwAgsAQAAADbBQKxBAAAANsFCLIEAAAA2wUItwQAAP0H2wUiBLAEAAAA2wUCsQQAAADbBQiyBAAAANsFCLcEAAD-B9sFIhUcAACPBwAgqAQAAP8HADCpBAAAyAIAEKoEAAD_BwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHKBAAAggjjBSLVBAAAgAjbBSLkBAEAhQcAIekEEAC9BwAhpQVAAIYHACHZBQEAhAcAIdsFEACBCAAh3AUQAIEIACHdBQIAigcAId4FAgCKBwAh3wUCAIoHACHgBUAAhgcAIeEFIACJBwAhBLAEAAAA2wUCsQQAAADbBQiyBAAAANsFCLcEAAD-B9sFIgiwBBAAAAABsQQQAAAABbIEEAAAAAWzBBAAAAABtAQQAAAAAbUEEAAAAAG2BBAAAAABtwQQAMYHACEEsAQAAADjBQKxBAAAAOMFCLIEAAAA4wUItwQAAPwH4wUiEAgAAIQI5QUiqAQAAIMIADCpBAAAwgIAEKoEAACDCAAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAJcHACG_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-AUItwQAAJ0I-AUiBwwAAOQGACBCAACeCAAgQwAAnggAILAEAAAA-AUCsQQAAAD4BQiyBAAAAPgFCLcEAACdCPgFIgSwBAAAAPgFArEEAAAA-AUIsgQAAAD4BQi3BAAAngj4BSIHDAAA5AYAIEIAAKAIACBDAACgCAAgsAQAAAD1BQKxBAAAAPUFCLIEAAAA9QUItwQAAJ8I9QUiBLAEAAAA9QUCsQQAAAD1BQiyBAAAAPUFCLcEAACgCPUFIhOoBAAAoQgAMKkEAACjAQAQqgQAAKEIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcoEAACjCPgFIuQEAQCFBwAhjQUBAIQHACHVBQIA7wcAIeAFQACGBwAh8AUBAIUHACHxBQEAhQcAIfIFAQCFBwAh8wUBAIUHACH1BQAAogj1BSL2BUAA6gYAIfgFAQCFBwAhBLAEAAAA9QUCsQQAAAD1BQiyBAAAAPUFCLcEAACgCPUFIgSwBAAAAPgFArEEAAAA-AUIsgQAAAD4BQi3BAAAngj4BSITqAQAAKQIADCpBAAAnQEAEKoEAACkCAAwqwQBAOEGACGuBEAA8AYAIa8EQADwBgAhuwQBAOEGACHABAEA7gYAIcQEAQDuBgAhrwUBAO4GACGwBQEA7gYAIbEFAQDuBgAhsgUBAO8GACGzBQEA7gYAIbQFAQDvBgAhtQUBAO4GACH6BQAApQj6BSL7BSAApAcAIfwFIACkBwAhBwwAAOQGACBCAACnCAAgQwAApwgAILAEAAAA-gUCsQQAAAD6BQiyBAAAAPoFCLcEAACmCPoFIgcMAADkBgAgQgAApwgAIEMAAKcIACCwBAAAAPoFArEEAAAA-gUIsgQAAAD6BQi3BAAApgj6BSIEsAQAAAD6BQKxBAAAAPoFCLIEAAAA-gUItwQAAKcI-gUiCgEAAOsGACCoBAAAqAgAMKkEAAB9ABCqBAAAqAgAMKsEAQCrBwAhrgRAAOoGACG7BAEAqwcAIaQFAQCEBwAhpQVAAOoGACGmBUAAhgcAIR0BAADrBgAgEwAArwgAIBkAAKsIACAaAADaBwAgGwAArAgAIB4AAK0IACAfAACuCAAgIAAAkAcAIKgEAACpCAAwqQQAAEcAEKoEAACpCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHKBAAAqgi7BSKtBRAAvQcAIbYFAQCEBwAhtwUBAIQHACG4BQEAhAcAIbkFAQCEBwAhuwUQAL0HACG8BRAAvQcAIb0FEAC9BwAhvgUQAL0HACG_BQEAhQcAIcAFAQCFBwAhwQVAAIYHACHCBUAAhgcAIQSwBAAAALsFArEEAAAAuwUIsgQAAAC7BQi3BAAA4ge7BSIRGAAAtAcAIBoAANoHACCoBAAA1wcAMKkEAABJABCqBAAA1wcAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcoEAADZB6MFItEEAQCrBwAh5AQBAIUHACH5BBAAvQcAIfoEAQCEBwAhoQUAANgHoQUiowUAAKwHACCCBgAASQAggwYAAEkAIBQYAAC0BwAgqAQAALIHADCpBAAATQAQqgQAALIHADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHKBAAAswfyBCLRBAEAqwcAIe0EAQCFBwAh7gQBAIUHACHvBAEAhQcAIfAEAQCFBwAh8gRAAIYHACHzBEAAhgcAIfQEQACGBwAh9QQBAIUHACH2BAEAhQcAIYIGAABNACCDBgAATQAgEQEAAOsGACAYAAC0BwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHRBAEAqwcAIaYFQADqBgAhrQUQAL0HACHXBQEAqwcAIdgFAQCEBwAhggYAAE8AIIMGAABPACATGAAAtAcAIKgEAADeBwAwqQQAAFYAEKoEAADeBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHEBAEAhAcAIdEEAQCrBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCEBwAhsgUBAIQHACGzBQEAhAcAIbQFAQCEBwAhtQUBAIUHACGCBgAAVgAggwYAAFYAIAO8BAAAWAAgvQQAAFgAIL4EAABYACAUAQAA6wYAIKgEAACwCAAwqQQAAHYAEKoEAACwCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHVBAAAsQjFBSKNBQEAhAcAIcMFAQCEBwAhxgUAALIIxgUiyAUAALMIyAUiyQUBAIQHACHKBQAArAcAIMsFIACJBwAhzAVAAIYHACHNBUAAhgcAIc4FQACGBwAhzwUBAIUHACEEsAQAAADFBQKxBAAAAMUFCLIEAAAAxQUItwQAAOwHxQUiBLAEAAAAxgUCsQQAAADGBQiyBAAAAMYFCLcEAADqB8YFIgSwBAAAAMgFArEEAAAAyAUIsgQAAADIBQi3BAAA6AfIBSIRAQAAuAgAIAgAALYI5QUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAtQgAIb8EAQCEBwAhwAQBAIQHACHEBAEAhQcAIcoEAAC3COYFIsAFAQCFBwAhwwUBAIQHACHjBQEAhAcAIeYFQACGBwAhCLAEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAuQgAIQSwBAAAAOUFArEEAAAA5QUIsgQAAADlBQi3BAAAiQjlBSIEsAQAAADmBQKxBAAAAOYFCLIEAAAA5gUItwQAAIcI5gUiIh4AAI8HACAgAACQBwAgJwAAiwcAICgAAIwHACApAACNBwAgKgAAjgcAICsAAJEHACAsAACSBwAgLQAAkwcAIC4AAJQHACAvAACVBwAgqAQAAIMHADCpBAAAcQAQqgQAAIMHADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG_BAEAhAcAIcAEAQCEBwAhwQQBAIUHACHCBAEAhQcAIcMEQACGBwAhxAQBAIUHACHFBAEAhQcAIcYEAQCFBwAhyAQAAIcHyAQiygQAAIgHygQiywRAAIYHACHMBEAAhgcAIc0EQACGBwAhzgQgAIkHACHPBAIAigcAIYIGAABxACCDBgAAcQAgCLAEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAuQgAIRQBAADrBgAgqAQAALoIADCpBAAAagAQqgQAALoIADCrBAEAqwcAIa4EQACGBwAhrwRAAIYHACG7BAEAqwcAIcAEAQCEBwAhxAQBAIQHACGvBQEAhAcAIbAFAQCEBwAhsQUBAIQHACGyBQEAhQcAIbMFAQCEBwAhtAUBAIUHACG1BQEAhAcAIfoFAAC7CPoFIvsFIAC8CAAh_AUgALwIACEEsAQAAAD6BQKxBAAAAPoFCLIEAAAA-gUItwQAAKcI-gUiArAEIAAAAAG3BCAApgcAIRYRAADwBwAgGAAAtAcAICAAAJAHACAvAQCEBwAhqAQAAL0IADCpBAAAWAAQqgQAAL0IADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHRBAEAqwcAIdYEAgDvBwAh5AQBAIUHACGBBQEAhAcAIacFAQCrBwAhqAUBAIQHACGpBQEAhAcAIaoFAQCEBwAhqwUBAIQHACGsBRAAvQcAIa0FEAC9BwAhrgUQAL0HACEDuwQBAAAAAdEEAQAAAAHXBQEAAAABDwEAAOsGACAYAAC0BwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHRBAEAqwcAIaYFQADqBgAhrQUQAL0HACHXBQEAqwcAIdgFAQCEBwAhFxwAAI8HACCoBAAA_wcAMKkEAADIAgAQqgQAAP8HADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIcoEAACCCOMFItUEAACACNsFIuQEAQCFBwAh6QQQAL0HACGlBUAAhgcAIdkFAQCEBwAh2wUQAIEIACHcBRAAgQgAId0FAgCKBwAh3gUCAIoHACHfBQIAigcAIeAFQACGBwAh4QUgAIkHACGCBgAAyAIAIIMGAADIAgAgExcAAMMIACAYAADECAAgIQAAxQgAICIAAOsGACCoBAAAwQgAMKkEAABDABCqBAAAwQgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIdAEAQCrBwAh0QQBALUIACHSBAEAtQgAIdMEAQCrBwAh1QQAAMII1QQi1gQCAO8HACHXBAIA7wcAIdgEAgDvBwAh2QQBAIUHACEEsAQAAADVBAKxBAAAANUECLIEAAAA1QQItwQAAJ0H1QQiDhEAAPAHACAjAACQBwAgqAQAAO4HADCpBAAAQQAQqgQAAO4HADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACGnBQEAqwcAIdAFAgDvBwAh0QUCAO8HACHSBQIA7wcAIYIGAABBACCDBgAAQQAgHwEAAOsGACATAACvCAAgGQAAqwgAIBoAANoHACAbAACsCAAgHgAArQgAIB8AAK4IACAgAACQBwAgqAQAAKkIADCpBAAARwAQqgQAAKkIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIcoEAACqCLsFIq0FEAC9BwAhtgUBAIQHACG3BQEAhAcAIbgFAQCEBwAhuQUBAIQHACG7BRAAvQcAIbwFEAC9BwAhvQUQAL0HACG-BRAAvQcAIb8FAQCFBwAhwAUBAIUHACHBBUAAhgcAIcIFQACGBwAhggYAAEcAIIMGAABHACAYEQAA8AcAIBgAALQHACAgAACQBwAgLwEAhAcAIagEAAC9CAAwqQQAAFgAEKoEAAC9CAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAh0QQBAKsHACHWBAIA7wcAIeQEAQCFBwAhgQUBAIQHACGnBQEAqwcAIagFAQCEBwAhqQUBAIQHACGqBQEAhAcAIasFAQCEBwAhrAUQAL0HACGtBRAAvQcAIa4FEAC9BwAhggYAAFgAIIMGAABYACACrAQBAAAAAa0EAQAAAAEKCQAAyQgAIBQAAMgIACCoBAAAxwgAMKkEAAA1ABCqBAAAxwgAMKsEAQCrBwAhrAQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACELAQAA6wYAIBMAAOwGACCoBAAA6QYAMKkEAABoABCqBAAA6QYAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAhggYAAGgAIIMGAABoACAhCwAA0wgAIA8AANQIACAQAADVCAAgEQAA1ggAIBIAAJEHACAVAADsBgAgFgAA1wgAIKgEAADRCAAwqQQAAB8AEKoEAADRCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHFBAEAhAcAIcYEAQCEBwAhygQAANIImgUizgQgAIkHACHaBAEAtQgAIeQEAQCEBwAhhgUQAL0HACGHBRAAgQgAIZYFAQC1CAAhlwUBAIQHACGYBQEAhAcAIZoFIACJBwAhmwUgAIkHACGcBSAAiQcAIZ0FAQCFBwAhngUBAIUHACGfBUAAhgcAIYIGAAAfACCDBgAAHwAgAq0EAQAAAAG7BAEAAAABEAEAAOsGACAJAADJCAAgqAQAAMsIADCpBAAAMQAQqgQAAMsIADCrBAEAqwcAIa0EAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAhygQAAMwIkQUijAUCAO8HACGNBQEAhQcAIY4FAQCEBwAhjwUgAIkHACGRBQIAigcAIQSwBAAAAJEFArEEAAAAkQUIsgQAAACRBQi3BAAAygeRBSIaCQAAyQgAICQAAM8IACAlAACSCAAgJgAArwgAIKgEAADNCAAwqQQAAC0AEKoEAADNCAAwqwQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcYEAQCEBwAhygQAAM4IjAUizgQgAIkHACHbBAEAhQcAIYEFAQCEBwAhggUBAIUHACGDBQEAhQcAIYQFAQCFBwAhhQUQAIEIACGGBRAAvQcAIYcFEACBCAAhiAUCAO8HACGJBQIA7wcAIYoFAgDvBwAhBLAEAAAAjAUCsQQAAACMBQiyBAAAAIwFCLcEAADEB4wFIg4RAADwBwAgIwAAkAcAIKgEAADuBwAwqQQAAEEAEKoEAADuBwAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhpwUBAKsHACHQBQIA7wcAIdEFAgDvBwAh0gUCAO8HACGCBgAAQQAggwYAAEEAIA8JAADJCAAgqAQAANAIADCpBAAAKQAQqgQAANAIADCrBAEAqwcAIa0EAQCrBwAhrgRAAOoGACGvBEAA6gYAIcYEAQCEBwAhzgQgAIkHACHcBAIA7wcAIZIFAQCEBwAhkwUBAIUHACGUBQEAhQcAIZUFIACJBwAhHwsAANMIACAPAADUCAAgEAAA1QgAIBEAANYIACASAACRBwAgFQAA7AYAIBYAANcIACCoBAAA0QgAMKkEAAAfABCqBAAA0QgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIQHACHGBAEAhAcAIcoEAADSCJoFIs4EIACJBwAh2gQBALUIACHkBAEAhAcAIYYFEAC9BwAhhwUQAIEIACGWBQEAtQgAIZcFAQCEBwAhmAUBAIQHACGaBSAAiQcAIZsFIACJBwAhnAUgAIkHACGdBQEAhQcAIZ4FAQCFBwAhnwVAAIYHACEEsAQAAACaBQKxBAAAAJoFCLIEAAAAmgUItwQAAM8HmgUiEQgAAN0IACANAADeCAAgDgAAmQgAIKgEAADbCAAwqQQAAAkAEKoEAADbCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHOBCAAvAgAId0EIACJBwAh5AQBAIUHACHlBAEAtQgAIecEAADcCOcEIoIGAAAJACCDBgAACQAgFg4AAJkIACCoBAAAlwgAMKkEAAAlABCqBAAAlwgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhygQAAJgI8AUi5AQBAIUHACGUBQEAhAcAIZcFAQCEBwAhmgUgAIkHACGdBQEAhQcAIZ4FAQCFBwAh1QUCAO8HACHrBQEAhAcAIewFAQCFBwAh7QUBAIUHACHuBQEAhQcAIYIGAAAlACCDBgAAJQAgA7wEAAApACC9BAAAKQAgvgQAACkAIAO8BAAALQAgvQQAAC0AIL4EAAAtACADvAQAABEAIL0EAAARACC-BAAAEQAgAtoEAQAAAAHbBAEAAAABCgsAANoIACANAACsBwAgqAQAANkIADCpBAAAGwAQqgQAANkIADCrBAEAqwcAIdoEAQCrBwAh2wQBAIQHACHcBAIA7wcAId0EIACJBwAhEQgAAN0IACANAADeCAAgDgAAmQgAIKgEAADbCAAwqQQAAAkAEKoEAADbCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHOBCAAvAgAId0EIACJBwAh5AQBAIUHACHlBAEAtQgAIecEAADcCOcEIoIGAAAJACCDBgAACQAgDwgAAN0IACANAADeCAAgDgAAmQgAIKgEAADbCAAwqQQAAAkAEKoEAADbCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHOBCAAvAgAId0EIACJBwAh5AQBAIUHACHlBAEAtQgAIecEAADcCOcEIgSwBAAAAOcEArEEAAAA5wQIsgQAAADnBAi3BAAAqAfnBCIaBQAA6wYAIAYAAN0IACAHAACVBwAgCgAA1wgAIAsAAOMIACCoBAAA4QgAMKkEAAALABCqBAAA4QgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIUHACHGBAEAhQcAIcoEAADiCOoFIs4EIACJBwAh5AQBAIUHACGXBQEAhQcAIZoFIACJBwAhnQUBAIUHACGeBQEAhQcAIdUFAgCKBwAh5wUBAKsHACHoBQEAtQgAIYIGAAALACCDBgAACwAgA7wEAAAbACC9BAAAGwAgvgQAABsAIAgIAADgCAAgCQAAyQgAIKgEAADfCAAwqQQAABEAEKoEAADfCAAwqwQBAKsHACGtBAEAqwcAIeUEAQCrBwAhGgUAAOsGACAGAADdCAAgBwAAlQcAIAoAANcIACALAADjCAAgqAQAAOEIADCpBAAACwAQqgQAAOEIADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIcUEAQCFBwAhxgQBAIUHACHKBAAA4gjqBSLOBCAAiQcAIeQEAQCFBwAhlwUBAIUHACGaBSAAiQcAIZ0FAQCFBwAhngUBAIUHACHVBQIAigcAIecFAQCrBwAh6AUBALUIACGCBgAACwAggwYAAAsAIBgFAADrBgAgBgAA3QgAIAcAAJUHACAKAADXCAAgCwAA4wgAIKgEAADhCAAwqQQAAAsAEKoEAADhCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHFBAEAhQcAIcYEAQCFBwAhygQAAOII6gUizgQgAIkHACHkBAEAhQcAIZcFAQCFBwAhmgUgAIkHACGdBQEAhQcAIZ4FAQCFBwAh1QUCAIoHACHnBQEAqwcAIegFAQC1CAAhBLAEAAAA6gUCsQQAAADqBQiyBAAAAOoFCLcEAACOCOoFIgO8BAAACQAgvQQAAAkAIL4EAAAJACACpwUBAAAAAeoFAQAAAAELBAAA5ggAIBEAAPAHACCoBAAA5QgAMKkEAAAFABCqBAAA5QgAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIdYEAgDvBwAhpwUBAKsHACHqBQEAqwcAIQwBAADrBgAgEwAAkggAIKgEAACRCAAwqQQAAAMAEKoEAACRCAAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACG-BRAAvQcAIYIGAAADACCDBgAAAwAgAAAAAYcGAQAAAAEBhwZAAAAAAQU8AACGEAAgPQAAjBAAIIQGAACHEAAghQYAAIsQACCKBgAAsgYAIAU8AACEEAAgPQAAiRAAIIQGAACFEAAghQYAAIgQACCKBgAAIQAgAzwAAIYQACCEBgAAhxAAIIoGAACyBgAgAzwAAIQQACCEBgAAhRAAIIoGAAAhACAAAAAFPAAA_g8AID0AAIIQACCEBgAA_w8AIIUGAACBEAAgigYAAJoGACALPAAA9QgAMD0AAPoIADCEBgAA9ggAMIUGAAD3CAAwhgYAAPgIACCHBgAA-QgAMIgGAAD5CAAwiQYAAPkIADCKBgAA-QgAMIsGAAD7CAAwjAYAAPwIADAFCQAA7wgAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAECAAAANwAgPAAAgAkAIAMAAAA3ACA8AACACQAgPQAA_wgAIAE1AACAEAAwCwkAAMkIACAUAADICAAgqAQAAMcIADCpBAAANQAQqgQAAMcIADCrBAEAAAABrAQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACH-BQAAxggAIAIAAAA3ACA1AAD_CAAgAgAAAP0IACA1AAD-CAAgCKgEAAD8CAAwqQQAAP0IABCqBAAA_AgAMKsEAQCrBwAhrAQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACEIqAQAAPwIADCpBAAA_QgAEKoEAAD8CAAwqwQBAKsHACGsBAEAqwcAIa0EAQCrBwAhrgRAAOoGACGvBEAA6gYAIQSrBAEA6ggAIa0EAQDqCAAhrgRAAOsIACGvBEAA6wgAIQUJAADtCAAgqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACEFCQAA7wgAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAEDPAAA_g8AIIQGAAD_DwAgigYAAJoGACAEPAAA9QgAMIQGAAD2CAAwhgYAAPgIACCKBgAA-QgAMBUeAADiDAAgIAAA4wwAICcAAN4MACAoAADfDAAgKQAA4AwAICoAAOEMACArAADkDAAgLAAA5QwAIC0AAOYMACAuAADnDAAgLwAA6AwAIMEEAACFCQAgwgQAAIUJACDDBAAAhQkAIMQEAACFCQAgxQQAAIUJACDGBAAAhQkAIMsEAACFCQAgzAQAAIUJACDNBAAAhQkAIM8EAACFCQAgAAAAAAAAAAGHBgEAAAABAYcGQAAAAAEBhwYAAADIBAIBhwYAAADKBAIBhwYgAAAAAQWHBgIAAAABjQYCAAAAAY4GAgAAAAGPBgIAAAABkAYCAAAAAQc8AADBDAAgPQAAxAwAIIQGAADCDAAghQYAAMMMACCIBgAAAwAgiQYAAAMAIIoGAADRAQAgBzwAALwMACA9AAC_DAAghAYAAL0MACCFBgAAvgwAIIgGAABoACCJBgAAaAAgigYAALIGACALPAAArwwAMD0AALQMADCEBgAAsAwAMIUGAACxDAAwhgYAALIMACCHBgAAswwAMIgGAACzDAAwiQYAALMMADCKBgAAswwAMIsGAAC1DAAwjAYAALYMADALPAAAoQwAMD0AAKYMADCEBgAAogwAMIUGAACjDAAwhgYAAKQMACCHBgAApQwAMIgGAAClDAAwiQYAAKUMADCKBgAApQwAMIsGAACnDAAwjAYAAKgMADALPAAAkwwAMD0AAJgMADCEBgAAlAwAMIUGAACVDAAwhgYAAJYMACCHBgAAlwwAMIgGAACXDAAwiQYAAJcMADCKBgAAlwwAMIsGAACZDAAwjAYAAJoMADALPAAAigwAMD0AAI4MADCEBgAAiwwAMIUGAACMDAAwhgYAAI0MACCHBgAAlgoAMIgGAACWCgAwiQYAAJYKADCKBgAAlgoAMIsGAACPDAAwjAYAAJkKADALPAAA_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_goAMIwGAACjCQAwCzwAAO4KADA9AADyCgAwhAYAAO8KADCFBgAA8AoAMIYGAADxCgAghwYAANMJADCIBgAA0wkAMIkGAADTCQAwigYAANMJADCLBgAA8woAMIwGAADWCQAwCzwAAKwJADA9AACxCQAwhAYAAK0JADCFBgAArgkAMIYGAACvCQAghwYAALAJADCIBgAAsAkAMIkGAACwCQAwigYAALAJADCLBgAAsgkAMIwGAACzCQAwCg0AAOwKACAOAADtCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAc4EIAAAAAHdBCAAAAAB5AQBAAAAAecEAAAA5wQCAgAAABYAIDwAAOsKACADAAAAFgAgPAAA6woAID0AALgJACABNQAA-Q8AMA8IAADdCAAgDQAA3ggAIA4AAJkIACCoBAAA2wgAMKkEAAAJABCqBAAA2wgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhwAQBAAAAAc4EIAC8CAAh3QQgAIkHACHkBAEAhQcAIeUEAQC1CAAh5wQAANwI5wQiAgAAABYAIDUAALgJACACAAAAtAkAIDUAALUJACAMqAQAALMJADCpBAAAtAkAEKoEAACzCQAwqwQBAKsHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHOBCAAvAgAId0EIACJBwAh5AQBAIUHACHlBAEAtQgAIecEAADcCOcEIgyoBAAAswkAMKkEAAC0CQAQqgQAALMJADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIc4EIAC8CAAh3QQgAIkHACHkBAEAhQcAIeUEAQC1CAAh5wQAANwI5wQiCKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhzgQgALcJACHdBCAAjwkAIeQEAQCLCQAh5wQAALYJ5wQiAYcGAAAA5wQCAYcGIAAAAAEKDQAAuQkAIA4AALoJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIc4EIAC3CQAh3QQgAI8JACHkBAEAiwkAIecEAAC2CecEIgs8AADfCgAwPQAA5AoAMIQGAADgCgAwhQYAAOEKADCGBgAA4goAIIcGAADjCgAwiAYAAOMKADCJBgAA4woAMIoGAADjCgAwiwYAAOUKADCMBgAA5goAMAs8AAC7CQAwPQAAwAkAMIQGAAC8CQAwhQYAAL0JADCGBgAAvgkAIIcGAAC_CQAwiAYAAL8JADCJBgAAvwkAMIoGAAC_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-gkAMIgGAAD6CQAwiQYAAPoJADCKBgAA-gkAMIsGAAD8CQAwjAYAAP0JADALPAAA5gkAMD0AAOsJADCEBgAA5wkAMIUGAADoCQAwhgYAAOkJACCHBgAA6gkAMIgGAADqCQAwiQYAAOoJADCKBgAA6gkAMIsGAADsCQAwjAYAAO0JADALPAAA3QkAMD0AAOEJADCEBgAA3gkAMIUGAADfCQAwhgYAAOAJACCHBgAA-QgAMIgGAAD5CAAwiQYAAPkIADCKBgAA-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_gkAIDUAAP8JACAWqAQAAP0JADCpBAAA_gkAEKoEAAD9CQAwqwQBAKsHACGtBAEAqwcAIa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcYEAQCEBwAhygQAAM4IjAUizgQgAIkHACHbBAEAhQcAIYEFAQCEBwAhggUBAIUHACGDBQEAhQcAIYQFAQCFBwAhhQUQAIEIACGGBRAAvQcAIYcFEACBCAAhiAUCAO8HACGJBQIA7wcAIYoFAgDvBwAhFqgEAAD9CQAwqQQAAP4JABCqBAAA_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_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_CgAgD6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCeoFIs4EIACPCQAh5AQBAIsJACGXBQEAiwkAIZoFIACPCQAhnQUBAIsJACGeBQEAiwkAIdUFAgCQCQAh5wUBAOoIACETBQAAgQsAIAcAAKkJACAKAACqCQAgCwAAqwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCeoFIs4EIACPCQAh5AQBAIsJACGXBQEAiwkAIZoFIACPCQAhnQUBAIsJACGeBQEAiwkAIdUFAgCQCQAh5wUBAOoIACEFPAAAtQ8AID0AALgPACCEBgAAtg8AIIUGAAC3DwAgigYAAJoGACATBQAAgwsAIAcAAIQLACAKAACFCwAgCwAAhgsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6gUCzgQgAAAAAeQEAQAAAAGXBQEAAAABmgUgAAAAAZ0FAQAAAAGeBQEAAAAB1QUCAAAAAecFAQAAAAEDPAAAtQ8AIIQGAAC2DwAgigYAAJoGACAEPAAA-QoAMIQGAAD6CgAwhgYAAPwKACCKBgAAoAkAMAQ8AADuCgAwhAYAAO8KADCGBgAA8QoAIIoGAADTCQAwBDwAAKwJADCEBgAArQkAMIYGAACvCQAgigYAALAJADATBgAAiAsAIAcAAIQLACAKAACFCwAgCwAAhgsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6gUCzgQgAAAAAeQEAQAAAAGXBQEAAAABmgUgAAAAAZ0FAQAAAAGeBQEAAAAB1QUCAAAAAegFAQAAAAEDPAAAsw8AIIQGAAC0DwAgigYAAA8AIAWrBAEAAAABrgRAAAAAAaQFAQAAAAGlBUAAAAABpgVAAAAAAQIAAAB_ACA8AACUCwAgAwAAAH8AIDwAAJQLACA9AACTCwAgATUAALIPADAKAQAA6wYAIKgEAACoCAAwqQQAAH0AEKoEAACoCAAwqwQBAAAAAa4EQADqBgAhuwQBAKsHACGkBQEAAAABpQVAAOoGACGmBUAAhgcAIQIAAAB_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-gQBAAAAAfwEAQAAAAH9BAEAAAAB_gQBAAAAAf8EQAAAAAGABUAAAAABAgAAAIkFACA8AADBCwAgAwAAAEsAIDwAAMELACA9AADFCwAgEQAAAEsAIBkAAMcLACA1AADFCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAAMYL_AQi5AQBAIsJACH3BAEA6ggAIfgEAQDqCAAh-QQQAMUJACH6BAEA6ggAIfwEAQCLCQAh_QQBAIsJACH-BAEA6ggAIf8EQACMCQAhgAVAAIwJACEPGQAAxwsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADGC_wEIuQEAQCLCQAh9wQBAOoIACH4BAEA6ggAIfkEEADFCQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhAYcGAAAA_AQCBTwAAKUPACA9AACoDwAghAYAAKYPACCFBgAApw8AIIoGAACVBAAgAzwAAKUPACCEBgAApg8AIIoGAACVBAAgCgEAANELACAdAADQCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAaYFQAAAAAGtBRAAAAAB1wUBAAAAAdgFAQAAAAECAAAAUgAgPAAAyQsAIAMAAABPACA8AADJCwAgPQAAzQsAIAwAAABPACABAADPCwAgHQAAzgsAIDUAAM0LACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIaYFQADrCAAhrQUQAMUJACHXBQEA6ggAIdgFAQDqCAAhCgEAAM8LACAdAADOCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACGmBUAA6wgAIa0FEADFCQAh1wUBAOoIACHYBQEA6ggAIQU8AACdDwAgPQAAow8AIIQGAACeDwAghQYAAKIPACCKBgAAxQIAIAU8AACbDwAgPQAAoA8AIIQGAACcDwAghQYAAJ8PACCKBgAAmgYAIAM8AACdDwAghAYAAJ4PACCKBgAAxQIAIAM8AACbDwAghAYAAJwPACCKBgAAmgYAIA2rBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAu0EAQAAAAHuBAEAAAAB7wQBAAAAAfAEAQAAAAHyBEAAAAAB8wRAAAAAAfQEQAAAAAH1BAEAAAAB9gQBAAAAAQIAAAChBQAgPAAA0gsAIAMAAABNACA8AADSCwAgPQAA1gsAIA8AAABNACA1AADWCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAANcL8gQi7QQBAIsJACHuBAEAiwkAIe8EAQCLCQAh8AQBAIsJACHyBEAAjAkAIfMEQACMCQAh9ARAAIwJACH1BAEAiwkAIfYEAQCLCQAhDasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADXC_IEIu0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQGHBgAAAPIEAgoaAADnCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACjBQLkBAEAAAAB-QQQAAAAAfoEAQAAAAGhBQAAAKEFAqMFgAAAAAECAAAAlQQAIDwAANgLACADAAAASQAgPAAA2AsAID0AANwLACAMAAAASQAgGgAA3wsAIDUAANwLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA3gujBSLkBAEAiwkAIfkEEADFCQAh-gQBAOoIACGhBQAA3QuhBSKjBYAAAAABChoAAN8LACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA3gujBSLkBAEAiwkAIfkEEADFCQAh-gQBAOoIACGhBQAA3QuhBSKjBYAAAAABAYcGAAAAoQUCAYcGAAAAowUCBzwAAOALACA9AADjCwAghAYAAOELACCFBgAA4gsAIIgGAABLACCJBgAASwAgigYAAIkFACAPGAAA5gsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcoEAAAA_AQC0QQBAAAAAeQEAQAAAAH4BAEAAAAB-QQQAAAAAfoEAQAAAAH8BAEAAAAB_QQBAAAAAf4EAQAAAAH_BEAAAAABgAVAAAAAAQIAAACJBQAgPAAA4AsAIAMAAABLACA8AADgCwAgPQAA5AsAIBEAAABLACAYAADlCwAgNQAA5AsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADGC_wEItEEAQDqCAAh5AQBAIsJACH4BAEA6ggAIfkEEADFCQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhDxgAAOULACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAAxgv8BCLRBAEA6ggAIeQEAQCLCQAh-AQBAOoIACH5BBAAxQkAIfoEAQDqCAAh_AQBAIsJACH9BAEAiwkAIf4EAQDqCAAh_wRAAIwJACGABUAAjAkAIQU8AACWDwAgPQAAmQ8AIIQGAACXDwAghQYAAJgPACCKBgAAewAgAzwAAJYPACCEBgAAlw8AIIoGAAB7ACADPAAA4AsAIIQGAADhCwAgigYAAIkFACAYEwAA7gsAIBkAAOkLACAaAADsCwAgGwAA6gsAIB4AAOsLACAfAADtCwAgIAAA7wsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcoEAAAAuwUCrQUQAAAAAbYFAQAAAAG3BQEAAAABuAUBAAAAAbkFAQAAAAG7BRAAAAABvAUQAAAAAb0FEAAAAAG-BRAAAAABvwUBAAAAAcAFAQAAAAHBBUAAAAABwgVAAAAAAQM8AADYCwAghAYAANkLACCKBgAAlQQAIAM8AADSCwAghAYAANMLACCKBgAAoQUAIAM8AADJCwAghAYAAMoLACCKBgAAUgAgAzwAAMELACCEBgAAwgsAIIoGAACJBQAgAzwAALwLACCEBgAAvQsAIIoGAADRAwAgBDwAALELADCEBgAAsgsAMIYGAAC0CwAgigYAAIkKADAEPAAAqAsAMIQGAACpCwAwhgYAAKsLACCKBgAAlgoAMA-rBAEAAAABrgRAAAAAAa8EQAAAAAHVBAAAAMUFAo0FAQAAAAHDBQEAAAABxgUAAADGBQLIBQAAAMgFAskFAQAAAAHKBYAAAAABywUgAAAAAcwFQAAAAAHNBUAAAAABzgVAAAAAAc8FAQAAAAECAAAAeAAgPAAA_gsAIAMAAAB4ACA8AAD-CwAgPQAA_QsAIAE1AACVDwAwFAEAAOsGACCoBAAAsAgAMKkEAAB2ABCqBAAAsAgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHVBAAAsQjFBSKNBQEAhAcAIcMFAQCEBwAhxgUAALIIxgUiyAUAALMIyAUiyQUBAIQHACHKBQAArAcAIMsFIACJBwAhzAVAAIYHACHNBUAAhgcAIc4FQACGBwAhzwUBAIUHACECAAAAeAAgNQAA_QsAIAIAAAD4CwAgNQAA-QsAIBOoBAAA9wsAMKkEAAD4CwAQqgQAAPcLADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIdUEAACxCMUFIo0FAQCEBwAhwwUBAIQHACHGBQAAsgjGBSLIBQAAswjIBSLJBQEAhAcAIcoFAACsBwAgywUgAIkHACHMBUAAhgcAIc0FQACGBwAhzgVAAIYHACHPBQEAhQcAIROoBAAA9wsAMKkEAAD4CwAQqgQAAPcLADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIdUEAACxCMUFIo0FAQCEBwAhwwUBAIQHACHGBQAAsgjGBSLIBQAAswjIBSLJBQEAhAcAIcoFAACsBwAgywUgAIkHACHMBUAAhgcAIc0FQACGBwAhzgVAAIYHACHPBQEAhQcAIQ-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHVBAAA-gvFBSKNBQEA6ggAIcMFAQDqCAAhxgUAAPsLxgUiyAUAAPwLyAUiyQUBAOoIACHKBYAAAAABywUgAI8JACHMBUAAjAkAIc0FQACMCQAhzgVAAIwJACHPBQEAiwkAIQGHBgAAAMUFAgGHBgAAAMYFAgGHBgAAAMgFAg-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHVBAAA-gvFBSKNBQEA6ggAIcMFAQDqCAAhxgUAAPsLxgUiyAUAAPwLyAUiyQUBAOoIACHKBYAAAAABywUgAI8JACHMBUAAjAkAIc0FQACMCQAhzgVAAIwJACHPBQEAiwkAIQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHVBAAAAMUFAo0FAQAAAAHDBQEAAAABxgUAAADGBQLIBQAAAMgFAskFAQAAAAHKBYAAAAABywUgAAAAAcwFQAAAAAHNBUAAAAABzgVAAAAAAc8FAQAAAAELCQAAiQwAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAJEFAowFAgAAAAGNBQEAAAABjgUBAAAAAY8FIAAAAAGRBQIAAAABAgAAADMAIDwAAIgMACADAAAAMwAgPAAAiAwAID0AAIYMACABNQAAlA8AMAIAAAAzACA1AACGDAAgAgAAAO4JACA1AACFDAAgCqsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAAPEJkQUijAUCAPAJACGNBQEAiwkAIY4FAQDqCAAhjwUgAI8JACGRBQIAkAkAIQsJAACHDAAgqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA8QmRBSKMBQIA8AkAIY0FAQCLCQAhjgUBAOoIACGPBSAAjwkAIZEFAgCQCQAhBTwAAI8PACA9AACSDwAghAYAAJAPACCFBgAAkQ8AIIoGAAAhACALCQAAiQwAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAJEFAowFAgAAAAGNBQEAAAABjgUBAAAAAY8FIAAAAAGRBQIAAAABAzwAAI8PACCEBgAAkA8AIIoGAAAhACAOFwAAogoAIBgAAKMKACAhAADGCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAAB0AQBAAAAAdEEAQAAAAHSBAEAAAAB1QQAAADVBALWBAIAAAAB1wQCAAAAAdgEAgAAAAHZBAEAAAABAgAAAEUAIDwAAJIMACADAAAARQAgPAAAkgwAID0AAJEMACABNQAAjg8AMAIAAABFACA1AACRDAAgAgAAAJoKACA1AACQDAAgC6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdAEAQDqCAAh0QQBAIsJACHSBAEAiwkAIdUEAACcCtUEItYEAgDwCQAh1wQCAPAJACHYBAIA8AkAIdkEAQCLCQAhDhcAAJ4KACAYAACfCgAgIQAAxAoAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdAEAQDqCAAh0QQBAIsJACHSBAEAiwkAIdUEAACcCtUEItYEAgDwCQAh1wQCAPAJACHYBAIA8AkAIdkEAQCLCQAhDhcAAKIKACAYAACjCgAgIQAAxgoAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdAEAQAAAAHRBAEAAAAB0gQBAAAAAdUEAAAA1QQC1gQCAAAAAdcEAgAAAAHYBAIAAAAB2QQBAAAAAQoYAACgDAAgHQAA0AsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdEEAQAAAAGmBUAAAAABrQUQAAAAAdcFAQAAAAHYBQEAAAABAgAAAFIAIDwAAJ8MACADAAAAUgAgPAAAnwwAID0AAJ0MACABNQAAjQ8AMBABAADrBgAgGAAAtAcAIB0AAMAIACCoBAAAvwgAMKkEAABPABCqBAAAvwgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBAKsHACHRBAEAAAABpgVAAOoGACGtBRAAvQcAIdcFAQCrBwAh2AUBAIQHACH9BQAAvggAIAIAAABSACA1AACdDAAgAgAAAJsMACA1AACcDAAgDKgEAACaDAAwqQQAAJsMABCqBAAAmgwAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCrBwAh0QQBAKsHACGmBUAA6gYAIa0FEAC9BwAh1wUBAKsHACHYBQEAhAcAIQyoBAAAmgwAMKkEAACbDAAQqgQAAJoMADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAqwcAIdEEAQCrBwAhpgVAAOoGACGtBRAAvQcAIdcFAQCrBwAh2AUBAIQHACEIqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh0QQBAOoIACGmBUAA6wgAIa0FEADFCQAh1wUBAOoIACHYBQEA6ggAIQoYAACeDAAgHQAAzgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdEEAQDqCAAhpgVAAOsIACGtBRAAxQkAIdcFAQDqCAAh2AUBAOoIACEFPAAAiA8AID0AAIsPACCEBgAAiQ8AIIUGAACKDwAgigYAAHsAIAoYAACgDAAgHQAA0AsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdEEAQAAAAGmBUAAAAABrQUQAAAAAdcFAQAAAAHYBQEAAAABAzwAAIgPACCEBgAAiQ8AIIoGAAB7ACAMCAAAAOUFAqsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABxAQBAAAAAcoEAAAA5gUCwAUBAAAAAcMFAQAAAAHjBQEAAAAB5gVAAAAAAQIAAABvACA8AACuDAAgAwAAAG8AIDwAAK4MACA9AACtDAAgATUAAIcPADARAQAAuAgAIAgAALYI5QUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIbsEAQC1CAAhvwQBAIQHACHABAEAhAcAIcQEAQCFBwAhygQAALcI5gUiwAUBAIUHACHDBQEAhAcAIeMFAQCEBwAh5gVAAIYHACECAAAAbwAgNQAArQwAIAIAAACpDAAgNQAAqgwAIBAIAAC2COUFIqgEAACoDAAwqQQAAKkMABCqBAAAqAwAMKsEAQCrBwAhrgRAAOoGACGvBEAA6gYAIbsEAQC1CAAhvwQBAIQHACHABAEAhAcAIcQEAQCFBwAhygQAALcI5gUiwAUBAIUHACHDBQEAhAcAIeMFAQCEBwAh5gVAAIYHACEQCAAAtgjlBSKoBAAAqAwAMKkEAACpDAAQqgQAAKgMADCrBAEAqwcAIa4EQADqBgAhrwRAAOoGACG7BAEAtQgAIb8EAQCEBwAhwAQBAIQHACHEBAEAhQcAIcoEAAC3COYFIsAFAQCFBwAhwwUBAIQHACHjBQEAhAcAIeYFQACGBwAhDAgAAKsM5QUiqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcQEAQCLCQAhygQAAKwM5gUiwAUBAIsJACHDBQEA6ggAIeMFAQDqCAAh5gVAAIwJACEBhwYAAADlBQIBhwYAAADmBQIMCAAAqwzlBSKrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhxAQBAIsJACHKBAAArAzmBSLABQEAiwkAIcMFAQDqCAAh4wUBAOoIACHmBUAAjAkAIQwIAAAA5QUCqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHEBAEAAAABygQAAADmBQLABQEAAAABwwUBAAAAAeMFAQAAAAHmBUAAAAABD6sEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHEBAEAAAABrwUBAAAAAbAFAQAAAAGxBQEAAAABsgUBAAAAAbMFAQAAAAG0BQEAAAABtQUBAAAAAfoFAAAA-gUC-wUgAAAAAfwFIAAAAAECAAAAAQAgPAAAuwwAIAMAAAABACA8AAC7DAAgPQAAugwAIAE1AACGDwAwFAEAAOsGACCoBAAAuggAMKkEAABqABCqBAAAuggAMKsEAQAAAAGuBEAAhgcAIa8EQACGBwAhuwQBAKsHACHABAEAhAcAIcQEAQCEBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCEBwAhsgUBAIUHACGzBQEAhAcAIbQFAQCFBwAhtQUBAIQHACH6BQAAuwj6BSL7BSAAvAgAIfwFIAC8CAAhAgAAAAEAIDUAALoMACACAAAAtwwAIDUAALgMACATqAQAALYMADCpBAAAtwwAEKoEAAC2DAAwqwQBAKsHACGuBEAAhgcAIa8EQACGBwAhuwQBAKsHACHABAEAhAcAIcQEAQCEBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCEBwAhsgUBAIUHACGzBQEAhAcAIbQFAQCFBwAhtQUBAIQHACH6BQAAuwj6BSL7BSAAvAgAIfwFIAC8CAAhE6gEAAC2DAAwqQQAALcMABCqBAAAtgwAMKsEAQCrBwAhrgRAAIYHACGvBEAAhgcAIbsEAQCrBwAhwAQBAIQHACHEBAEAhAcAIa8FAQCEBwAhsAUBAIQHACGxBQEAhAcAIbIFAQCFBwAhswUBAIQHACG0BQEAhQcAIbUFAQCEBwAh-gUAALsI-gUi-wUgALwIACH8BSAAvAgAIQ-rBAEA6ggAIa4EQACMCQAhrwRAAIwJACHABAEA6ggAIcQEAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAIsJACGzBQEA6ggAIbQFAQCLCQAhtQUBAOoIACH6BQAAuQz6BSL7BSAAtwkAIfwFIAC3CQAhAYcGAAAA-gUCD6sEAQDqCAAhrgRAAIwJACGvBEAAjAkAIcAEAQDqCAAhxAQBAOoIACGvBQEA6ggAIbAFAQDqCAAhsQUBAOoIACGyBQEAiwkAIbMFAQDqCAAhtAUBAIsJACG1BQEA6ggAIfoFAAC5DPoFIvsFIAC3CQAh_AUgALcJACEPqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcQEAQAAAAGvBQEAAAABsAUBAAAAAbEFAQAAAAGyBQEAAAABswUBAAAAAbQFAQAAAAG1BQEAAAAB-gUAAAD6BQL7BSAAAAAB_AUgAAAAAQQTAACCCQAgqwQBAAAAAa4EQAAAAAGvBEAAAAABAgAAALIGACA8AAC8DAAgAwAAAGgAIDwAALwMACA9AADADAAgBgAAAGgAIBMAAPQIACA1AADADAAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhBBMAAPQIACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACEFEwAA0gwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb4FEAAAAAECAAAA0QEAIDwAAMEMACADAAAAAwAgPAAAwQwAID0AAMUMACAHAAAAAwAgEwAAxgwAIDUAAMUMACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG-BRAAxQkAIQUTAADGDAAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvgUQAMUJACELPAAAxwwAMD0AAMsMADCEBgAAyAwAMIUGAADJDAAwhgYAAMoMACCHBgAArAoAMIgGAACsCgAwiQYAAKwKADCKBgAArAoAMIsGAADMDAAwjAYAAK8KADAGEQAA0QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdYEAgAAAAGnBQEAAAABAgAAAAcAIDwAANAMACADAAAABwAgPAAA0AwAID0AAM4MACABNQAAhQ8AMAIAAAAHACA1AADODAAgAgAAALAKACA1AADNDAAgBasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdYEAgDwCQAhpwUBAOoIACEGEQAAzwwAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdYEAgDwCQAhpwUBAOoIACEFPAAAgA8AID0AAIMPACCEBgAAgQ8AIIUGAACCDwAgigYAAC8AIAYRAADRDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAacFAQAAAAEDPAAAgA8AIIQGAACBDwAgigYAAC8AIAQ8AADHDAAwhAYAAMgMADCGBgAAygwAIIoGAACsCgAwAzwAAMEMACCEBgAAwgwAIIoGAADRAQAgAzwAALwMACCEBgAAvQwAIIoGAACyBgAgBDwAAK8MADCEBgAAsAwAMIYGAACyDAAgigYAALMMADAEPAAAoQwAMIQGAACiDAAwhgYAAKQMACCKBgAApQwAMAQ8AACTDAAwhAYAAJQMADCGBgAAlgwAIIoGAACXDAAwBDwAAIoMADCEBgAAiwwAMIYGAACNDAAgigYAAJYKADAEPAAA_wsAMIQGAACADAAwhgYAAIIMACCKBgAA6gkAMAQ8AADwCwAwhAYAAPELADCGBgAA8wsAIIoGAAD0CwAwBDwAAJULADCEBgAAlgsAMIYGAACYCwAgigYAAJkLADAEPAAAiQsAMIQGAACKCwAwhgYAAIwLACCKBgAAjQsAMAQ8AACcCQAwhAYAAJ0JADCGBgAAnwkAIIoGAACgCQAwAgEAAIMJACATAACEDgAgAgEAAIMJACATAACECQAgAAAAAAAAAAAAAAAAAAAAAAAAAAU8AAD7DgAgPQAA_g4AIIQGAAD8DgAghQYAAP0OACCKBgAAFgAgAzwAAPsOACCEBgAA_A4AIIoGAAAWACAAAAAHPAAA9g4AID0AAPkOACCEBgAA9w4AIIUGAAD4DgAgiAYAAAsAIIkGAAALACCKBgAADwAgAzwAAPYOACCEBgAA9w4AIIoGAAAPACAAAAAAAAAFPAAA8Q4AID0AAPQOACCEBgAA8g4AIIUGAADzDgAgigYAAHsAIAM8AADxDgAghAYAAPIOACCKBgAAewAgDAEAAIMJACATAACmDgAgGQAAiA0AIBoAAKoNACAbAACjDgAgHgAApA4AIB8AAKUOACAgAADjDAAgvwUAAIUJACDABQAAhQkAIMEFAACFCQAgwgUAAIUJACAAAAAAAAMYAACCDQAgGgAAqg0AIOQEAACFCQAgAAAAAAAFPAAA7A4AID0AAO8OACCEBgAA7Q4AIIUGAADuDgAgigYAACEAIAM8AADsDgAghAYAAO0OACCKBgAAIQAgAAAAAAAAAAAAAAU8AADnDgAgPQAA6g4AIIQGAADoDgAghQYAAOkOACCKBgAAIQAgAzwAAOcOACCEBgAA6A4AIIoGAAAhACAAAAAAAAc8AADiDgAgPQAA5Q4AIIQGAADjDgAghQYAAOQOACCIBgAACQAgiQYAAAkAIIoGAAAWACADPAAA4g4AIIQGAADjDgAgigYAABYAIAAAAAAABTwAAN0OACA9AADgDgAghAYAAN4OACCFBgAA3w4AIIoGAAB7ACADPAAA3Q4AIIQGAADeDgAgigYAAHsAIAcYAACCDQAgGQAAiA0AIOQEAACFCQAg_AQAAIUJACD9BAAAhQkAIP8EAACFCQAggAUAAIUJACAAAAAFPAAA2A4AID0AANsOACCEBgAA2Q4AIIUGAADaDgAgigYAAJoGACADPAAA2A4AIIQGAADZDgAgigYAAJoGACAAAAAAAAAAAAU8AADTDgAgPQAA1g4AIIQGAADUDgAghQYAANUOACCKBgAAewAgAzwAANMOACCEBgAA1A4AIIoGAAB7ACAAAAAAAAU8AADODgAgPQAA0Q4AIIQGAADPDgAghQYAANAOACCKBgAAmgYAIAM8AADODgAghAYAAM8OACCKBgAAmgYAIAAAAAU8AADJDgAgPQAAzA4AIIQGAADKDgAghQYAAMsOACCKBgAAmgYAIAM8AADJDgAghAYAAMoOACCKBgAAmgYAIAAAAAAABTwAAMQOACA9AADHDgAghAYAAMUOACCFBgAAxg4AIIoGAAAvACADPAAAxA4AIIQGAADFDgAgigYAAC8AIAoJAACqDgAgJAAAqA4AICUAAIQOACAmAACmDgAg2wQAAIUJACCCBQAAhQkAIIMFAACFCQAghAUAAIUJACCFBQAAhQkAIIcFAACFCQAgAAAAAAABhwYAAADXBQIAAAAAAAAAAAAAAYcGAAAA2wUCAYcGAAAA4wUCCzwAAOENADA9AADlDQAwhAYAAOINADCFBgAA4w0AMIYGAADkDQAghwYAAJcMADCIBgAAlwwAMIkGAACXDAAwigYAAJcMADCLBgAA5g0AMIwGAACaDAAwCgEAANELACAYAACgDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAdEEAQAAAAGmBUAAAAABrQUQAAAAAdgFAQAAAAECAAAAUgAgPAAA6Q0AIAMAAABSACA8AADpDQAgPQAA6A0AIAE1AADDDgAwAgAAAFIAIDUAAOgNACACAAAAmwwAIDUAAOcNACAIqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHRBAEA6ggAIaYFQADrCAAhrQUQAMUJACHYBQEA6ggAIQoBAADPCwAgGAAAngwAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAh0QQBAOoIACGmBUAA6wgAIa0FEADFCQAh2AUBAOoIACEKAQAA0QsAIBgAAKAMACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAAB0QQBAAAAAaYFQAAAAAGtBRAAAAAB2AUBAAAAAQQ8AADhDQAwhAYAAOINADCGBgAA5A0AIIoGAACXDAAwAAAABzwAAL4OACA9AADBDgAghAYAAL8OACCFBgAAwA4AIIgGAABxACCJBgAAcQAgigYAAJoGACADPAAAvg4AIIQGAAC_DgAgigYAAJoGACAAAAAAAAAAAAAAAAAAAAAAAAAFPAAAuQ4AID0AALwOACCEBgAAug4AIIUGAAC7DgAgigYAAJoGACADPAAAuQ4AIIQGAAC6DgAgigYAAJoGACAAAAAAAAABhwYAAADwBQILPAAAjA4AMD0AAJAOADCEBgAAjQ4AMIUGAACODgAwhgYAAI8OACCHBgAAvwkAMIgGAAC_CQAwiQYAAL8JADCKBgAAvwkAMIsGAACRDgAwjAYAAMIJADAaCwAAog0AIBAAANoKACARAADbCgAgEgAA3AoAIBUAAN0KACAWAADeCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHGBAEAAAABygQAAACaBQLOBCAAAAAB2gQBAAAAAeQEAQAAAAGGBRAAAAABhwUQAAAAAZcFAQAAAAGYBQEAAAABmgUgAAAAAZsFIAAAAAGcBSAAAAABnQUBAAAAAZ4FAQAAAAGfBUAAAAABAgAAACEAIDwAAJQOACADAAAAIQAgPAAAlA4AID0AAJMOACABNQAAuA4AMAIAAAAhACA1AACTDgAgAgAAAMMJACA1AACSDgAgFKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAOoIACHGBAEA6ggAIcoEAADHCZoFIs4EIACPCQAh2gQBAIsJACHkBAEA6ggAIYYFEADFCQAhhwUQAMYJACGXBQEA6ggAIZgFAQDqCAAhmgUgAI8JACGbBSAAjwkAIZwFIACPCQAhnQUBAIsJACGeBQEAiwkAIZ8FQACMCQAhGgsAAKENACAQAADKCQAgEQAAywkAIBIAAMwJACAVAADNCQAgFgAAzgkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAOoIACHGBAEA6ggAIcoEAADHCZoFIs4EIACPCQAh2gQBAIsJACHkBAEA6ggAIYYFEADFCQAhhwUQAMYJACGXBQEA6ggAIZgFAQDqCAAhmgUgAI8JACGbBSAAjwkAIZwFIACPCQAhnQUBAIsJACGeBQEAiwkAIZ8FQACMCQAhGgsAAKINACAQAADaCgAgEQAA2woAIBIAANwKACAVAADdCgAgFgAA3goAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAAmgUCzgQgAAAAAdoEAQAAAAHkBAEAAAABhgUQAAAAAYcFEAAAAAGXBQEAAAABmAUBAAAAAZoFIAAAAAGbBSAAAAABnAUgAAAAAZ0FAQAAAAGeBQEAAAABnwVAAAAAAQQ8AACMDgAwhAYAAI0OADCGBgAAjw4AIIoGAAC_CQAwAAAAAAAAAYcGAAAA9QUCAYcGAAAA-AUCAAAABTwAALMOACA9AAC2DgAghAYAALQOACCFBgAAtQ4AIIoGAACaBgAgAzwAALMOACCEBgAAtA4AIIoGAACaBgAgChgAAIINACDtBAAAhQkAIO4EAACFCQAg7wQAAIUJACDwBAAAhQkAIPIEAACFCQAg8wQAAIUJACD0BAAAhQkAIPUEAACFCQAg9gQAAIUJACADAQAAgwkAIBgAAIINACAdAACnDgAgAhgAAIINACC1BQAAhQkAIAAJHAAA4gwAIOQEAACFCQAgpQUAAIUJACDbBQAAhQkAINwFAACFCQAg3QUAAIUJACDeBQAAhQkAIN8FAACFCQAg4AUAAIUJACACEQAAzQ0AICMAAOMMACAEEQAAzQ0AIBgAAIINACAgAADjDAAg5AQAAIUJACANCwAAqw4AIA8AAKwOACAQAACtDgAgEQAArg4AIBIAAOQMACAVAACECQAgFgAArw4AINoEAACFCQAghwUAAIUJACCWBQAAhQkAIJ0FAACFCQAgngUAAIUJACCfBQAAhQkAIAYIAACwDgAgDQAAsQ4AIA4AAJYOACDOBAAAhQkAIOQEAACFCQAg5QQAAIUJACAHDgAAlg4AIOQEAACFCQAgnQUAAIUJACCeBQAAhQkAIOwFAACFCQAg7QUAAIUJACDuBQAAhQkAIAAAAA0FAACDCQAgBgAAsA4AIAcAAOgMACAKAACvDgAgCwAAsg4AIMUEAACFCQAgxgQAAIUJACDkBAAAhQkAIJcFAACFCQAgnQUAAIUJACCeBQAAhQkAINUFAACFCQAg6AUAAIUJACAAABweAADXDAAgIAAA2AwAICcAANMMACAoAADUDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAALMOACADAAAAcQAgPAAAsw4AID0AALcOACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAALcOACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEUqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHGBAEAAAABygQAAACaBQLOBCAAAAAB2gQBAAAAAeQEAQAAAAGGBRAAAAABhwUQAAAAAZcFAQAAAAGYBQEAAAABmgUgAAAAAZsFIAAAAAGcBSAAAAABnQUBAAAAAZ4FAQAAAAGfBUAAAAABHB4AANcMACAgAADYDAAgKAAA1AwAICkAANUMACAqAADWDAAgKwAA2QwAICwAANoMACAtAADbDAAgLgAA3AwAIC8AAN0MACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAAuQ4AIAMAAABxACA8AAC5DgAgPQAAvQ4AIB4AAABxACAeAACVCQAgIAAAlgkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgNQAAvQ4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAICwAAJgJACAtAACZCQAgLgAAmgkAIC8AAJsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAADXDAAgIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAAL4OACADAAAAcQAgPAAAvg4AID0AAMIOACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAMIOACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEIqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAdEEAQAAAAGmBUAAAAABrQUQAAAAAdgFAQAAAAEWCQAAjw0AICUAAMoKACAmAADLCgAgqwQBAAAAAa0EAQAAAAGuBEAAAAABrwRAAAAAAcUEAQAAAAHGBAEAAAABygQAAACMBQLOBCAAAAAB2wQBAAAAAYEFAQAAAAGCBQEAAAABgwUBAAAAAYQFAQAAAAGFBRAAAAABhgUQAAAAAYcFEAAAAAGIBQIAAAABiQUCAAAAAYoFAgAAAAECAAAALwAgPAAAxA4AIAMAAAAtACA8AADEDgAgPQAAyA4AIBgAAAAtACAJAACODQAgJQAAgwoAICYAAIQKACA1AADIDgAgqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcYEAQDqCAAhygQAAIAKjAUizgQgAI8JACHbBAEAiwkAIYEFAQDqCAAhggUBAIsJACGDBQEAiwkAIYQFAQCLCQAhhQUQAMYJACGGBRAAxQkAIYcFEADGCQAhiAUCAPAJACGJBQIA8AkAIYoFAgDwCQAhFgkAAI4NACAlAACDCgAgJgAAhAoAIKsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhxQQBAOoIACHGBAEA6ggAIcoEAACACowFIs4EIACPCQAh2wQBAIsJACGBBQEA6ggAIYIFAQCLCQAhgwUBAIsJACGEBQEAiwkAIYUFEADGCQAhhgUQAMUJACGHBRAAxgkAIYgFAgDwCQAhiQUCAPAJACGKBQIA8AkAIRweAADXDAAgIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACArAADZDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAAMkOACADAAAAcQAgPAAAyQ4AID0AAM0OACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAM0OACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEcHgAA1wwAICAAANgMACAnAADTDAAgKAAA1AwAICkAANUMACAqAADWDAAgKwAA2QwAICwAANoMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AADODgAgAwAAAHEAIDwAAM4OACA9AADSDgAgHgAAAHEAIB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLgAAmgkAIC8AAJsJACA1AADSDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEcHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAICwAAJgJACAuAACaCQAgLwAAmwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhGQEAAMANACATAADuCwAgGQAA6QsAIBoAAOwLACAbAADqCwAgHgAA6wsAICAAAO8LACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABygQAAAC7BQKtBRAAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABuQUBAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FEAAAAAG_BQEAAAABwAUBAAAAAcEFQAAAAAHCBUAAAAABAgAAAHsAIDwAANMOACADAAAARwAgPAAA0w4AID0AANcOACAbAAAARwAgAQAAvw0AIBMAAKYLACAZAAChCwAgGgAApAsAIBsAAKILACAeAACjCwAgIAAApwsAIDUAANcOACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIcoEAACfC7sFIq0FEADFCQAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhuQUBAOoIACG7BRAAxQkAIbwFEADFCQAhvQUQAMUJACG-BRAAxQkAIb8FAQCLCQAhwAUBAIsJACHBBUAAjAkAIcIFQACMCQAhGQEAAL8NACATAACmCwAgGQAAoQsAIBoAAKQLACAbAACiCwAgHgAAowsAICAAAKcLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIcoEAACfC7sFIq0FEADFCQAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhuQUBAOoIACG7BRAAxQkAIbwFEADFCQAhvQUQAMUJACG-BRAAxQkAIb8FAQCLCQAhwAUBAIsJACHBBUAAjAkAIcIFQACMCQAhHB4AANcMACAgAADYDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC8AAN0MACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAA2A4AIAMAAABxACA8AADYDgAgPQAA3A4AIB4AAABxACAeAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAvAACbCQAgNQAA3A4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC8AAJsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRkBAADADQAgEwAA7gsAIBoAAOwLACAbAADqCwAgHgAA6wsAIB8AAO0LACAgAADvCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAcoEAAAAuwUCrQUQAAAAAbYFAQAAAAG3BQEAAAABuAUBAAAAAbkFAQAAAAG7BRAAAAABvAUQAAAAAb0FEAAAAAG-BRAAAAABvwUBAAAAAcAFAQAAAAHBBUAAAAABwgVAAAAAAQIAAAB7ACA8AADdDgAgAwAAAEcAIDwAAN0OACA9AADhDgAgGwAAAEcAIAEAAL8NACATAACmCwAgGgAApAsAIBsAAKILACAeAACjCwAgHwAApQsAICAAAKcLACA1AADhDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAnwu7BSKtBRAAxQkAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIbkFAQDqCAAhuwUQAMUJACG8BRAAxQkAIb0FEADFCQAhvgUQAMUJACG_BQEAiwkAIcAFAQCLCQAhwQVAAIwJACHCBUAAjAkAIRkBAAC_DQAgEwAApgsAIBoAAKQLACAbAACiCwAgHgAAowsAIB8AAKULACAgAACnCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAnwu7BSKtBRAAxQkAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIbkFAQDqCAAhuwUQAMUJACG8BRAAxQkAIb0FEADFCQAhvgUQAMUJACG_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_BQEAiwkAIcAFAQCLCQAhwQVAAIwJACHCBUAAjAkAIRkBAAC_DQAgEwAApgsAIBkAAKELACAaAACkCwAgHgAAowsAIB8AAKULACAgAACnCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAnwu7BSKtBRAAxQkAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIbkFAQDqCAAhuwUQAMUJACG8BRAAxQkAIb0FEADFCQAhvgUQAMUJACG_BQEAiwkAIcAFAQCLCQAhwQVAAIwJACHCBUAAjAkAIRQFAACDCwAgBgAAiAsAIAcAAIQLACAKAACFCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHGBAEAAAABygQAAADqBQLOBCAAAAAB5AQBAAAAAZcFAQAAAAGaBSAAAAABnQUBAAAAAZ4FAQAAAAHVBQIAAAAB5wUBAAAAAegFAQAAAAECAAAADwAgPAAA9g4AIAMAAAALACA8AAD2DgAgPQAA-g4AIBYAAAALACAFAACBCwAgBgAAqAkAIAcAAKkJACAKAACqCQAgNQAA-g4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCeoFIs4EIACPCQAh5AQBAIsJACGXBQEAiwkAIZoFIACPCQAhnQUBAIsJACGeBQEAiwkAIdUFAgCQCQAh5wUBAOoIACHoBQEAiwkAIRQFAACBCwAgBgAAqAkAIAcAAKkJACAKAACqCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEAiwkAIcYEAQCLCQAhygQAAKYJ6gUizgQgAI8JACHkBAEAiwkAIZcFAQCLCQAhmgUgAI8JACGdBQEAiwkAIZ4FAQCLCQAh1QUCAJAJACHnBQEA6ggAIegFAQCLCQAhCwgAAPkMACAOAADtCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAc4EIAAAAAHdBCAAAAAB5AQBAAAAAeUEAQAAAAHnBAAAAOcEAgIAAAAWACA8AAD7DgAgAwAAAAkAIDwAAPsOACA9AAD_DgAgDQAAAAkAIAgAAPgMACAOAAC6CQAgNQAA_w4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhzgQgALcJACHdBCAAjwkAIeQEAQCLCQAh5QQBAIsJACHnBAAAtgnnBCILCAAA-AwAIA4AALoJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIc4EIAC3CQAh3QQgAI8JACHkBAEAiwkAIeUEAQCLCQAh5wQAALYJ5wQiFgkAAI8NACAkAADJCgAgJgAAywoAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAHFBAEAAAABxgQBAAAAAcoEAAAAjAUCzgQgAAAAAdsEAQAAAAGBBQEAAAABggUBAAAAAYMFAQAAAAGEBQEAAAABhQUQAAAAAYYFEAAAAAGHBRAAAAABiAUCAAAAAYkFAgAAAAGKBQIAAAABAgAAAC8AIDwAAIAPACADAAAALQAgPAAAgA8AID0AAIQPACAYAAAALQAgCQAAjg0AICQAAIIKACAmAACECgAgNQAAhA8AIKsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhxQQBAOoIACHGBAEA6ggAIcoEAACACowFIs4EIACPCQAh2wQBAIsJACGBBQEA6ggAIYIFAQCLCQAhgwUBAIsJACGEBQEAiwkAIYUFEADGCQAhhgUQAMUJACGHBRAAxgkAIYgFAgDwCQAhiQUCAPAJACGKBQIA8AkAIRYJAACODQAgJAAAggoAICYAAIQKACCrBAEA6ggAIa0EAQDqCAAhrgRAAOsIACGvBEAA6wgAIcUEAQDqCAAhxgQBAOoIACHKBAAAgAqMBSLOBCAAjwkAIdsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAAxgkAIYYFEADFCQAhhwUQAMYJACGIBQIA8AkAIYkFAgDwCQAhigUCAPAJACEFqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAacFAQAAAAEPqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcQEAQAAAAGvBQEAAAABsAUBAAAAAbEFAQAAAAGyBQEAAAABswUBAAAAAbQFAQAAAAG1BQEAAAAB-gUAAAD6BQL7BSAAAAAB_AUgAAAAAQwIAAAA5QUCqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHEBAEAAAABygQAAADmBQLABQEAAAABwwUBAAAAAeMFAQAAAAHmBUAAAAABGQEAAMANACATAADuCwAgGQAA6QsAIBoAAOwLACAbAADqCwAgHwAA7QsAICAAAO8LACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABygQAAAC7BQKtBRAAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABuQUBAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FEAAAAAG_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_DQAgEwAApgsAIBkAAKELACAbAACiCwAgHgAAowsAIB8AAKULACAgAACnCwAgNQAAmg8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ8LuwUirQUQAMUJACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG5BQEA6ggAIbsFEADFCQAhvAUQAMUJACG9BRAAxQkAIb4FEADFCQAhvwUBAIsJACHABQEAiwkAIcEFQACMCQAhwgVAAIwJACEZAQAAvw0AIBMAAKYLACAZAAChCwAgGwAAogsAIB4AAKMLACAfAAClCwAgIAAApwsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ8LuwUirQUQAMUJACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG5BQEA6ggAIbsFEADFCQAhvAUQAMUJACG9BRAAxQkAIb4FEADFCQAhvwUBAIsJACHABQEAiwkAIcEFQACMCQAhwgVAAIwJACEcIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACArAADZDAAgLAAA2gwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AACbDwAgEasEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHKBAAAAOMFAtUEAAAA2wUC5AQBAAAAAekEEAAAAAGlBUAAAAAB2QUBAAAAAdsFEAAAAAHcBRAAAAAB3QUCAAAAAd4FAgAAAAHfBQIAAAAB4AVAAAAAAeEFIAAAAAECAAAAxQIAIDwAAJ0PACADAAAAcQAgPAAAmw8AID0AAKEPACAeAAAAcQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAKEPACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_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_BQEAAAABwAUBAAAAAcEFQAAAAAHCBUAAAAABBasEAQAAAAGuBEAAAAABpAUBAAAAAaUFQAAAAAGmBUAAAAABFAUAAIMLACAGAACICwAgCgAAhQsAIAsAAIYLACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOoFAs4EIAAAAAHkBAEAAAABlwUBAAAAAZoFIAAAAAGdBQEAAAABngUBAAAAAdUFAgAAAAHnBQEAAAAB6AUBAAAAAQIAAAAPACA8AACzDwAgHB4AANcMACAgAADYDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAAtQ8AIAMAAABxACA8AAC1DwAgPQAAuQ8AIB4AAABxACAeAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgNQAAuQ8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOoFAs4EIAAAAAHkBAEAAAABlwUBAAAAAZoFIAAAAAGdBQEAAAABngUBAAAAAdUFAgAAAAHnBQEAAAABGwsAAKINACAPAADZCgAgEAAA2goAIBEAANsKACASAADcCgAgFQAA3QoAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAAmgUCzgQgAAAAAdoEAQAAAAHkBAEAAAABhgUQAAAAAYcFEAAAAAGWBQEAAAABlwUBAAAAAZgFAQAAAAGaBSAAAAABmwUgAAAAAZwFIAAAAAGdBQEAAAABngUBAAAAAZ8FQAAAAAECAAAAIQAgPAAAuw8AIAMAAAAfACA8AAC7DwAgPQAAvw8AIB0AAAAfACALAAChDQAgDwAAyQkAIBAAAMoJACARAADLCQAgEgAAzAkAIBUAAM0JACA1AAC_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_BQEAAAABwAUBAAAAAcEFQAAAAAHCBUAAAAABAgAAAHsAIDwAANEPACAcHgAA1wwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACArAADZDAAgLAAA2gwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AADTDwAgGQEAAMANACATAADuCwAgGQAA6QsAIBoAAOwLACAbAADqCwAgHgAA6wsAIB8AAO0LACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABygQAAAC7BQKtBRAAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABuQUBAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FEAAAAAG_BQEAAAABwAUBAAAAAcEFQAAAAAHCBUAAAAABAgAAAHsAIDwAANUPACAIEQAAzA0AIKsEAQAAAAGuBEAAAAABrwRAAAAAAacFAQAAAAHQBQIAAAAB0QUCAAAAAdIFAgAAAAECAAAAjQMAIDwAANcPACADAAAAcQAgPAAA0w8AID0AANsPACAeAAAAcQAgHgAAlQkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAANsPACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEDAAAARwAgPAAA1Q8AID0AAN4PACAbAAAARwAgAQAAvw0AIBMAAKYLACAZAAChCwAgGgAApAsAIBsAAKILACAeAACjCwAgHwAApQsAIDUAAN4PACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIcoEAACfC7sFIq0FEADFCQAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhuQUBAOoIACG7BRAAxQkAIbwFEADFCQAhvQUQAMUJACG-BRAAxQkAIb8FAQCLCQAhwAUBAIsJACHBBUAAjAkAIcIFQACMCQAhGQEAAL8NACATAACmCwAgGQAAoQsAIBoAAKQLACAbAACiCwAgHgAAowsAIB8AAKULACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIcoEAACfC7sFIq0FEADFCQAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhuQUBAOoIACG7BRAAxQkAIbwFEADFCQAhvQUQAMUJACG-BRAAxQkAIb8FAQCLCQAhwAUBAIsJACHBBUAAjAkAIcIFQACMCQAhAwAAAEEAIDwAANcPACA9AADhDwAgCgAAAEEAIBEAAMsNACA1AADhDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhpwUBAOoIACHQBQIA8AkAIdEFAgDwCQAh0gUCAPAJACEIEQAAyw0AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIacFAQDqCAAh0AUCAPAJACHRBQIA8AkAIdIFAgDwCQAhC6sEAQAAAAGuBEAAAAABrwRAAAAAAdAEAQAAAAHRBAEAAAAB0wQBAAAAAdUEAAAA1QQC1gQCAAAAAdcEAgAAAAHYBAIAAAAB2QQBAAAAAQMAAABHACA8AADRDwAgPQAA5Q8AIBsAAABHACABAAC_DQAgGQAAoQsAIBoAAKQLACAbAACiCwAgHgAAowsAIB8AAKULACAgAACnCwAgNQAA5Q8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ8LuwUirQUQAMUJACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG5BQEA6ggAIbsFEADFCQAhvAUQAMUJACG9BRAAxQkAIb4FEADFCQAhvwUBAIsJACHABQEAiwkAIcEFQACMCQAhwgVAAIwJACEZAQAAvw0AIBkAAKELACAaAACkCwAgGwAAogsAIB4AAKMLACAfAAClCwAgIAAApwsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ8LuwUirQUQAMUJACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG5BQEA6ggAIbsFEADFCQAhvAUQAMUJACG9BRAAxQkAIb4FEADFCQAhvwUBAIsJACHABQEAiwkAIcEFQACMCQAhwgVAAIwJACEPLwEAAAABqwQBAAAAAa4EQAAAAAGvBEAAAAAB0QQBAAAAAdYEAgAAAAHkBAEAAAABgQUBAAAAAagFAQAAAAGpBQEAAAABqgUBAAAAAasFAQAAAAGsBRAAAAABrQUQAAAAAa4FEAAAAAESqwQBAAAAAa4EQAAAAAGvBEAAAAABxQQBAAAAAcYEAQAAAAHKBAAAAIwFAs4EIAAAAAHbBAEAAAABgQUBAAAAAYIFAQAAAAGDBQEAAAABhAUBAAAAAYUFEAAAAAGGBRAAAAABhwUQAAAAAYgFAgAAAAGJBQIAAAABigUCAAAAARweAADXDAAgIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACAsAADaDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAAOgPACADAAAAcQAgPAAA6A8AID0AAOwPACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAOwPACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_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_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAA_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-ABU_ABZAAAMMACIRAAUjRhYEFwAVGEgXIWEfIgACCQEAAgwAIRNbHxlKGBpVGRtOGh5QGx9XHiBeFgIYABcaTBkCGAAXGQAYARgAFwMBAAIYABcdABwCDAAdHFMbARxUAAEYABcEDAAgEQAFGAAXIFwWASBdAAITXwAgYAABI2IAAiVlACZmAAETZwABAXICAQEAAgEBAAIJHoQBACCFAQApggEAKoMBACuGAQAshwEALYgBAC6JAQAvigEAAAEBAAIBAQACAwwALUIALkMALwAAAAMMAC1CAC5DAC8AAAAFDAA1QgA4QwA5VAA2VQA3AAAAAAAFDAA1QgA4QwA5VAA2VQA3AAAFDAA-QgBBQwBCVAA_VQBAAAAAAAAFDAA-QgBBQwBCVAA_VQBAAQEAAgEBAAIFDABHQgBKQwBLVABIVQBJAAAAAAAFDABHQgBKQwBLVABIVQBJAgQAAxEABQIEAAMRAAUFDABQQgBTQwBUVABRVQBSAAAAAAAFDABQQgBTQwBUVABRVQBSAgUAAgaJAggCBQACBo8CCAUMAFlCAFxDAF1UAFpVAFsAAAAAAAUMAFlCAFxDAF1UAFpVAFsCCAAICQAGAggACAkABgMMAGJCAGNDAGQAAAADDABiQgBjQwBkAQG3AgIBAb0CAgMMAGlCAGpDAGsAAAADDABpQgBqQwBrAAAFDABwQgBzQwB0VABxVQByAAAAAAAFDABwQgBzQwB0VABxVQByAwEAAhgAFx0AHAMBAAIYABcdABwFDAB5QgB8QwB9VAB6VQB7AAAAAAAFDAB5QgB8QwB9VAB6VQB7AAAABQwAgwFCAIYBQwCHAVQAhAFVAIUBAAAAAAAFDACDAUIAhgFDAIcBVACEAVUAhQEBEQAFAREABQUMAIwBQgCPAUMAkAFUAI0BVQCOAQAAAAAABQwAjAFCAI8BQwCQAVQAjQFVAI4BAQEAAgEBAAIDDACVAUIAlgFDAJcBAAAAAwwAlQFCAJYBQwCXAQEBAAIBAQACBQwAnAFCAJ8BQwCgAVQAnQFVAJ4BAAAAAAAFDACcAUIAnwFDAKABVACdAVUAngEBGAAXARgAFwMMAKUBQgCmAUMApwEAAAADDAClAUIApgFDAKcBAhEABRgAFwIRAAUYABcFDACsAUIArwFDALABVACtAVUArgEAAAAAAAUMAKwBQgCvAUMAsAFUAK0BVQCuAQEBAAIBAQACAwwAtQFCALYBQwC3AQAAAAMMALUBQgC2AUMAtwEBGAAXARgAFwUMALwBQgC_AUMAwAFUAL0BVQC-AQAAAAAABQwAvAFCAL8BQwDAAVQAvQFVAL4BAgu3BAcPuAQNAgu-BAcPvwQNBQwAxQFCAMgBQwDJAVQAxgFVAMcBAAAAAAAFDADFAUIAyAFDAMkBVADGAVUAxwEBCQAGAQkABgUMAM4BQgDRAUMA0gFUAM8BVQDQAQAAAAAABQwAzgFCANEBQwDSAVQAzwFVANABAgEAAgkABgIBAAIJAAYFDADXAUIA2gFDANsBVADYAVUA2QEAAAAAAAUMANcBQgDaAUMA2wFUANgBVQDZAQEJAAYBCQAGBQwA4AFCAOMBQwDkAVQA4QFVAOIBAAAAAAAFDADgAUIA4wFDAOQBVADhAVUA4gECGAAXGQAYAhgAFxkAGAUMAOkBQgDsAUMA7QFUAOoBVQDrAQAAAAAABQwA6QFCAOwBQwDtAVQA6gFVAOsBARgAFwEYABcDDADyAUIA8wFDAPQBAAAAAwwA8gFCAPMBQwD0AQAAAAMMAPoBQgD7AUMA_AEAAAADDAD6AUIA-wFDAPwBAQjcBQgBCOIFCAMMAIECQgCCAkMAgwIAAAADDACBAkIAggJDAIMCAQsABwELAAcFDACIAkIAiwJDAIwCVACJAlUAigIAAAAAAAUMAIgCQgCLAkMAjAJUAIkCVQCKAgQXABUYigYXIYsGHyIAAgQXABUYkQYXIZIGHyIAAgUMAJECQgCUAkMAlQJUAJICVQCTAgAAAAAABQwAkQJCAJQCQwCVAlQAkgJVAJMCAAAFDACaAkIAnQJDAJ4CVACbAlUAnAIAAAAAAAUMAJoCQgCdAkMAngJUAJsCVQCcAgEBAAIBAQACAwwAowJCAKQCQwClAgAAAAMMAKMCQgCkAkMApQICCQAGFAASAgkABhQAEgMMAKoCQgCrAkMArAIAAAADDACqAkIAqwJDAKwCMAIBMYsBATKMAQEzjQEBNI4BATaQAQE3kgEpOJMBKjmVAQE6lwEpO5gBKz6ZAQE_mgEBQJsBKUSeASxFnwEwRqEBMUeiATFIpQExSaYBMUqnATFLqQExTKsBKU2sATJOrgExT7ABKVCxATNRsgExUrMBMVO0ASlWtwE0V7gBOli6AQ1ZuwENWr0BDVu-AQ1cvwENXcEBDV7DASlfxAE7YMYBDWHIASliyQE8Y8oBDWTLAQ1lzAEpZs8BPWfQAUNo0gEDadMBA2rVAQNr1gEDbNcBA23ZAQNu2wEpb9wBRHDeAQNx4AEpcuEBRXPiAQN04wEDdeQBKXbnAUZ36AFMeOkBBHnqAQR66wEEe-wBBHztAQR97wEEfvEBKX_yAU2AAfQBBIEB9gEpggH3AU6DAfgBBIQB-QEEhQH6ASmGAf0BT4cB_gFViAH_AQiJAYACCIoBgQIIiwGCAgiMAYMCCI0BhQIIjgGHAimPAYgCVpABiwIIkQGNAimSAY4CV5MBkAIIlAGRAgiVAZICKZYBlQJYlwGWAl6YAZcCCZkBmAIJmgGZAgmbAZoCCZwBmwIJnQGdAgmeAZ8CKZ8BoAJfoAGiAgmhAaQCKaIBpQJgowGmAgmkAacCCaUBqAIppgGrAmGnAawCZagBrQIlqQGuAiWqAa8CJasBsAIlrAGxAiWtAbMCJa4BtQIprwG2AmawAbkCJbEBuwIpsgG8AmezAb4CJbQBvwIltQHAAim2AcMCaLcBxAJsuAHGAhy5AccCHLoBygIcuwHLAhy8AcwCHL0BzgIcvgHQAim_AdECbcAB0wIcwQHVAinCAdYCbsMB1wIcxAHYAhzFAdkCKcYB3AJvxwHdAnXIAd4CG8kB3wIbygHgAhvLAeECG8wB4gIbzQHkAhvOAeYCKc8B5wJ20AHpAhvRAesCKdIB7AJ30wHtAhvUAe4CG9UB7wIp1gHyAnjXAfMCftgB9QJ_2QH2An_aAfkCf9sB-gJ_3AH7An_dAf0Cf94B_wIp3wGAA4AB4AGCA3_hAYQDKeIBhQOBAeMBhgN_5AGHA3_lAYgDKeYBiwOCAecBjAOIAegBjgMV6QGPAxXqAZEDFesBkgMV7AGTAxXtAZUDFe4BlwMp7wGYA4kB8AGaAxXxAZwDKfIBnQOKAfMBngMV9AGfAxX1AaADKfYBowOLAfcBpAORAfgBpQMm-QGmAyb6AacDJvsBqAMm_AGpAyb9AasDJv4BrQMp_wGuA5IBgAKwAyaBArIDKYICswOTAYMCtAMmhAK1AyaFArYDKYYCuQOUAYcCugOYAYgCuwMXiQK8AxeKAr0DF4sCvgMXjAK_AxeNAsEDF44CwwMpjwLEA5kBkALGAxeRAsgDKZICyQOaAZMCygMXlALLAxeVAswDKZYCzwObAZcC0AOhAZgC0gMemQLTAx6aAtUDHpsC1gMenALXAx6dAtkDHp4C2wMpnwLcA6IBoALeAx6hAuADKaIC4QOjAaMC4gMepALjAx6lAuQDKaYC5wOkAacC6AOoAagC6QMfqQLqAx-qAusDH6sC7AMfrALtAx-tAu8DH64C8QMprwLyA6kBsAL0Ax-xAvYDKbIC9wOqAbMC-AMftAL5Ax-1AvoDKbYC_QOrAbcC_gOxAbgC_wMnuQKABCe6AoEEJ7sCggQnvAKDBCe9AoUEJ74ChwQpvwKIBLIBwAKKBCfBAowEKcICjQSzAcMCjgQnxAKPBCfFApAEKcYCkwS0AccClAS4AcgClgQYyQKXBBjKApkEGMsCmgQYzAKbBBjNAp0EGM4CnwQpzwKgBLkB0AKiBBjRAqQEKdICpQS6AdMCpgQY1AKnBBjVAqgEKdYCqwS7AdcCrATBAdgCrQQG2QKuBAbaAq8EBtsCsAQG3AKxBAbdArMEBt4CtQQp3wK2BMIB4AK6BAbhArwEKeICvQTDAeMCwAQG5ALBBAblAsIEKeYCxQTEAecCxgTKAegCxwQP6QLIBA_qAskED-sCygQP7ALLBA_tAs0ED-4CzwQp7wLQBMsB8ALSBA_xAtQEKfIC1QTMAfMC1gQP9ALXBA_1AtgEKfYC2wTNAfcC3ATTAfgC3QQQ-QLeBBD6At8EEPsC4AQQ_ALhBBD9AuMEEP4C5QQp_wLmBNQBgAPoBBCBA-oEKYID6wTVAYMD7AQQhAPtBBCFA-4EKYYD8QTWAYcD8gTcAYgD8wQFiQP0BAWKA_UEBYsD9gQFjAP3BAWNA_kEBY4D-wQpjwP8BN0BkAP-BAWRA4AFKZIDgQXeAZMDggUFlAODBQWVA4QFKZYDhwXfAZcDiAXlAZgDigUZmQOLBRmaA40FGZsDjgUZnAOPBRmdA5EFGZ4DkwUpnwOUBeYBoAOWBRmhA5gFKaIDmQXnAaMDmgUZpAObBRmlA5wFKaYDnwXoAacDoAXuAagDogUaqQOjBRqqA6UFGqsDpgUarAOnBRqtA6kFGq4DqwUprwOsBe8BsAOuBRqxA7AFKbIDsQXwAbMDsgUatAOzBRq1A7QFKbYDtwXxAbcDuAX1AbgDugX2AbkDuwX2AboDvgX2AbsDvwX2AbwDwAX2Ab0DwgX2Ab4DxAUpvwPFBfcBwAPHBfYBwQPJBSnCA8oF-AHDA8sF9gHEA8wF9gHFA80FKcYD0AX5AccD0QX9AcgD0gUHyQPTBQfKA9QFB8sD1QUHzAPWBQfNA9gFB84D2gUpzwPbBf4B0APeBQfRA-AFKdID4QX_AdMD4wUH1APkBQfVA-UFKdYD6AWAAtcD6QWEAtgD6gUL2QPrBQvaA-wFC9sD7QUL3APuBQvdA_AFC94D8gUp3wPzBYUC4AP1BQvhA_cFKeID-AWGAuMD-QUL5AP6BQvlA_sFKeYD_gWHAucD_wWNAugDgAYW6QOBBhbqA4IGFusDgwYW7AOEBhbtA4YGFu4DiAYp7wOJBo4C8AONBhbxA48GKfIDkAaPAvMDkwYW9AOUBhb1A5UGKfYDmAaQAvcDmQaWAvgDmwYC-QOcBgL6A54GAvsDnwYC_AOgBgL9A6IGAv4DpAYp_wOlBpcCgASnBgKBBKkGKYIEqgaYAoMEqwYChASsBgKFBK0GKYYEsAaZAocEsQafAogEswYSiQS0BhKKBLYGEosEtwYSjAS4BhKNBLoGEo4EvAYpjwS9BqACkAS_BhKRBMEGKZIEwgahApMEwwYSlATEBhKVBMUGKZYEyAaiApcEyQamApgEygYRmQTLBhGaBMwGEZsEzQYRnATOBhGdBNAGEZ4E0gYpnwTTBqcCoATVBhGhBNcGKaIE2AaoAqME2QYRpATaBhGlBNsGKaYE3gapAqcE3watAg"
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
  TransactionIsolationLevel: () => TransactionIsolationLevel,
  UsersScalarFieldEnum: () => UsersScalarFieldEnum,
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
  Users: "Users",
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
  isDeleted: "isDeleted",
  status: "status",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var CategoryProductsScalarFieldEnum = {
  id: "id",
  productId: "productId",
  categoryId: "categoryId"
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
  quantityOnHand: "quantityOnHand",
  quantityReserved: "quantityReserved",
  reOrderLevel: "reOrderLevel",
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
  processedAt: "processedAt",
  completedAt: "completedAt",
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
  note: "note",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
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
import httpStatus18 from "http-status";

// src/modules/product/product.service.ts
import httpStatus17 from "http-status";
import { randomUUID } from "crypto";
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
      throw new appError_default(httpStatus17.UNAUTHORIZED, "Authentication Required!");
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
      throw new appError_default(httpStatus17.NOT_FOUND, "User not found!");
    }
    if (performer.status !== "ACTIVE" || performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN") {
      throw new appError_default(
        httpStatus17.FORBIDDEN,
        "You do not have permission to create a product!"
      );
    }
    if (!name?.trim() || !shortDescription?.trim() || !Number.isFinite(price) || price <= 0) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Please provide valid information to create product!"
      );
    }
    if (salePrice !== void 0 && (!Number.isFinite(salePrice) || salePrice <= 0 || salePrice > price)) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Sale price must be greater than zero and equal to or lower than the original price!"
      );
    }
    const validSlug = slug?.trim().toLowerCase() || name.trim().toLowerCase().replace(/\s+/g, "-");
    if (!mainProductImage?.buffer?.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Main product image is required!"
      );
    }
    if (variants?.length) {
      if (variantImages.length !== variants.length) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
          "Variant images count does not match variants count!"
        );
      }
      if (variantImages.some((image) => !image?.buffer?.length)) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
          "One or more variant images are missing!"
        );
      }
    }
    if (gallery?.length) {
      if (galleryImages.length !== gallery.length) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
          "Gallery images count does not match gallery items count!"
        );
      }
      if (galleryImages.some((image) => !image?.buffer?.length)) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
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
        httpStatus17.CONFLICT,
        "Product with this slug already exists!"
      );
    }
    if (brandId && !targetedBrand) {
      throw new appError_default(httpStatus17.NOT_FOUND, "Please assign a valid brand!");
    }
    if (sizeChartId && !targetedSizeChart) {
      throw new appError_default(
        httpStatus17.NOT_FOUND,
        "Please assign a valid size chart!"
      );
    }
    if (existingCategories.length !== uniqueCategoryIds.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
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
        throw new appError_default(httpStatus17.INTERNAL_SERVER_ERROR, errorMessage);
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
            httpStatus17.BAD_REQUEST,
            `Variant image at index ${index} is missing!`
          );
        }
        return () => uploadImage(file, "variant-img", "Variant image upload failed!");
      }),
      ...(gallery ?? []).map((_, index) => {
        const file = galleryImages[index];
        if (!file) {
          throw new appError_default(
            httpStatus17.BAD_REQUEST,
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
        httpStatus17.INTERNAL_SERVER_ERROR,
        "Product image upload failed!"
      );
    }
    variantData = (variants ?? []).map((variant, index) => {
      const uploadedImage = uploadedImages[index + 1];
      if (!uploadedImage) {
        throw new appError_default(
          httpStatus17.INTERNAL_SERVER_ERROR,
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
          httpStatus17.INTERNAL_SERVER_ERROR,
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
            id: randomUUID(),
            productId: product2.id,
            categoryId
          }))
        });
      }
      if (variantData.length) {
        await tx.productVariants.createMany({
          data: variantData.map((variant) => ({
            ...variant,
            productId: product2.id
          }))
        });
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
    throw new appError_default(httpStatus17.UNAUTHORIZED, "Authentication is required.");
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
    throw new appError_default(httpStatus17.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus17.FORBIDDEN,
      "You do not have permission to manage products."
    );
  }
};
var uploadImagesInBatches = async (tasks, batchSize = 3) => {
  for (let offset = 0; offset < tasks.length; offset += batchSize) {
    await uploadImagesSafely(tasks.slice(offset, offset + batchSize));
  }
};
var updateProductOnDB = async (performerId, productId, payload, images) => {
  const uploadedPublicIds = [];
  try {
    await verifyProductManager(performerId);
    if (!isValidProductId(productId)) {
      throw new appError_default(httpStatus17.BAD_REQUEST, "Invalid product ID.");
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
        httpStatus17.BAD_REQUEST,
        "Provide at least one product field, relationship, or replacement image."
      );
    }
    if ((images?.image?.length ?? 0) > 1) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Only one main product image can be uploaded."
      );
    }
    if (mainImage && !mainImage.buffer.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "The replacement product image is empty."
      );
    }
    if (variants === void 0 && variantImages.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Variant images require a variants array."
      );
    }
    if (gallery === void 0 && galleryImages.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Gallery images require a gallery array."
      );
    }
    if (variantImages.length && variantImages.length !== (variants?.length ?? 0)) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Variant image count must match the supplied variants."
      );
    }
    if (variantImages.some((file) => !file?.buffer?.length)) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "One or more variant images are empty."
      );
    }
    if (galleryImages.length && galleryImages.length !== (gallery?.length ?? 0)) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "Gallery image count must match the supplied gallery items."
      );
    }
    if (galleryImages.some((file) => !file?.buffer?.length)) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "One or more gallery images are empty."
      );
    }
    if ((variants ?? []).some((variant) => !variant.id) && !variantImages.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "New variants require an image."
      );
    }
    if ((gallery ?? []).some((item) => !item.id) && !galleryImages.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "New gallery items require an image."
      );
    }
    const variantIds = (variants ?? []).map((variant) => variant.id).filter((id) => id !== void 0);
    const galleryIds = (gallery ?? []).map((item) => item.id).filter((id) => id !== void 0);
    if (new Set(variantIds).size !== variantIds.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
        "A variant can only appear once in the update."
      );
    }
    if (new Set(galleryIds).size !== galleryIds.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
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
            reservedStock: true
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
      throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
    }
    const requestedPrice = productFields.price ?? Number(targetedProduct.price);
    const requestedSalePrice = productFields.salePrice === void 0 ? targetedProduct.salePrice === null ? null : Number(targetedProduct.salePrice) : productFields.salePrice;
    if (requestedSalePrice !== null && requestedSalePrice >= requestedPrice) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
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
        httpStatus17.BAD_REQUEST,
        "One or more variants do not belong to this product."
      );
    }
    if (galleryIds.some((id) => !existingGalleryIds.has(id))) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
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
          httpStatus17.BAD_REQUEST,
          "Variant sale price must be lower than its regular price."
        );
      }
      if (nextReservedStock > nextStock) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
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
        httpStatus17.CONFLICT,
        "A product with this slug already exists."
      );
    }
    if (productFields.brandId !== void 0 && productFields.brandId !== null && !targetedBrand) {
      throw new appError_default(httpStatus17.NOT_FOUND, "Brand not found.");
    }
    if (productFields.sizeChartId !== void 0 && productFields.sizeChartId !== null && !targetedSizeChart) {
      throw new appError_default(httpStatus17.NOT_FOUND, "Size chart not found.");
    }
    if (categories !== void 0 && existingCategories.length !== uniqueCategoryIds.length) {
      throw new appError_default(
        httpStatus17.BAD_REQUEST,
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
          httpStatus17.INTERNAL_SERVER_ERROR,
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
          httpStatus17.BAD_REQUEST,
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
          httpStatus17.BAD_REQUEST,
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
              reservedStock: true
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
        throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
      }
      const nextPrice = productFields.price ?? Number(currentProduct.price);
      const nextSalePrice = productFields.salePrice === void 0 ? currentProduct.salePrice === null ? null : Number(currentProduct.salePrice) : productFields.salePrice;
      if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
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
          httpStatus17.BAD_REQUEST,
          "One or more variants do not belong to this product."
        );
      }
      if (galleryIds.some((id) => !currentGalleryIds.has(id))) {
        throw new appError_default(
          httpStatus17.BAD_REQUEST,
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
        throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
      }
      if (categories !== void 0) {
        await tx.categoryProducts.deleteMany({ where: { productId } });
        if (uniqueCategoryIds.length) {
          await tx.categoryProducts.createMany({
            data: uniqueCategoryIds.map((categoryId) => ({
              id: randomUUID(),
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
                httpStatus17.BAD_REQUEST,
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
                httpStatus17.BAD_REQUEST,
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
                httpStatus17.BAD_REQUEST,
                "A variant does not belong to this product."
              );
            }
            const nextVariantPrice = variant.price ?? Number(existing.price);
            const nextVariantSalePrice = variant.salePrice === void 0 ? existing.salePrice === null ? null : Number(existing.salePrice) : variant.salePrice;
            const nextVariantStock = variant.stock ?? existing.stock;
            const nextVariantReserved = variant.reservedStock ?? existing.reservedStock;
            if (nextVariantSalePrice !== null && nextVariantSalePrice >= nextVariantPrice) {
              throw new appError_default(
                httpStatus17.BAD_REQUEST,
                "Variant sale price must be lower than its regular price."
              );
            }
            if (nextVariantReserved > nextVariantStock) {
              throw new appError_default(
                httpStatus17.BAD_REQUEST,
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
              ...variant.stock !== void 0 && { stock: variant.stock },
              ...variant.reservedStock !== void 0 && {
                reservedStock: variant.reservedStock
              },
              ...variant.lowStockThreshold !== void 0 && {
                lowStockThreshold: variant.lowStockThreshold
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
          } else {
            if (!uploadedImage || variant.sku === void 0 || variant.price === void 0 || variant.stock === void 0) {
              throw new appError_default(
                httpStatus17.BAD_REQUEST,
                "New variants require an image, SKU, price, and stock."
              );
            }
            const salePrice = variant.salePrice;
            await tx.productVariants.create({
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
              }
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
        httpStatus17.CONFLICT,
        "A product with this slug already exists."
      );
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
    }
    throw error;
  }
};
var deleteProductFromDB = async (performerId, productId) => {
  await verifyProductManager(performerId);
  if (!isValidProductId(productId)) {
    throw new appError_default(httpStatus17.BAD_REQUEST, "Invalid product ID.");
  }
  const updated = await prisma.products.updateMany({
    where: { id: productId, isDeleted: false },
    data: { isDeleted: true }
  });
  if (!updated.count) {
    const existingProduct = await prisma.products.findUnique({
      where: { id: productId },
      select: { isDeleted: true }
    });
    if (!existingProduct) {
      throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
    }
    throw new appError_default(
      httpStatus17.CONFLICT,
      "Product has already been deleted."
    );
  }
  return prisma.products.findUnique({
    where: { id: productId },
    select: {
      id: true,
      name: true,
      slug: true,
      isDeleted: true
    }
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
    throw new appError_default(httpStatus17.BAD_REQUEST, "Invalid product ID.");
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
    throw new appError_default(httpStatus17.NOT_FOUND, "Product not found.");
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
    throw new appError_default(httpStatus18.BAD_REQUEST, "Invalid product ID.");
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
      statusCode: httpStatus18.CREATED,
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
      statusCode: httpStatus18.OK,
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
      statusCode: httpStatus18.OK,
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
      statusCode: httpStatus18.OK,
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
      statusCode: httpStatus18.OK,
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
import httpStatus20 from "http-status";

// src/modules/productImage/productImage.service.ts
import httpStatus19 from "http-status";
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
    throw new appError_default(httpStatus19.BAD_REQUEST, `Invalid ${label}.`);
  }
};
var verifyProductImageManager = async (performerId) => {
  if (!performerId) {
    throw new appError_default(httpStatus19.UNAUTHORIZED, "Authentication is required.");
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
    throw new appError_default(httpStatus19.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus19.FORBIDDEN,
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
    throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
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
      httpStatus19.BAD_REQUEST,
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
        httpStatus19.INTERNAL_SERVER_ERROR,
        "Product image upload failed."
      );
    }
    return await prisma.$transaction(async (tx) => {
      const product = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true }
      });
      if (!product) {
        throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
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
      throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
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
    throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
  }
  if (!image) {
    throw new appError_default(httpStatus19.NOT_FOUND, "Product image not found.");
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
        httpStatus19.BAD_REQUEST,
        "Provide image metadata or a replacement image."
      );
    }
    if (file && !isValidImageFile(file)) {
      throw new appError_default(
        httpStatus19.BAD_REQUEST,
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
      throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
    }
    if (!currentImage) {
      throw new appError_default(httpStatus19.NOT_FOUND, "Product image not found.");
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
          httpStatus19.INTERNAL_SERVER_ERROR,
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
        throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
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
            httpStatus19.NOT_FOUND,
            "Product image not found."
          );
        }
        throw new appError_default(
          httpStatus19.CONFLICT,
          "Product image changed during the update. Please retry."
        );
      }
      const updated = await tx.productImages.findFirst({
        where: { id: imageId, productId, isDeleted: false },
        select: publicProductImageSelect
      });
      if (!updated) {
        throw new appError_default(httpStatus19.NOT_FOUND, "Product image not found.");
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
      throw new appError_default(httpStatus19.NOT_FOUND, "Product not found.");
    }
    const image = await tx.productImages.findFirst({
      where: { id: imageId, productId },
      select: { id: true, isDeleted: true }
    });
    if (!image) {
      throw new appError_default(httpStatus19.NOT_FOUND, "Product image not found.");
    }
    if (image.isDeleted) {
      throw new appError_default(
        httpStatus19.CONFLICT,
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
        httpStatus19.CONFLICT,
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
    throw new appError_default(httpStatus20.BAD_REQUEST, `Invalid ${name}.`);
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
      throw new appError_default(httpStatus20.BAD_REQUEST, "Invalid product ID.");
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
      statusCode: httpStatus20.CREATED,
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
    statusCode: httpStatus20.OK,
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
      statusCode: httpStatus20.OK,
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
    statusCode: httpStatus20.OK,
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
    statusCode: httpStatus20.OK,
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
import httpStatus22 from "http-status";

// src/modules/productVariant/productVariant.service.ts
import httpStatus21 from "http-status";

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
    throw new appError_default(httpStatus21.BAD_REQUEST, `Invalid ${label}.`);
  }
};
var verifyVariantManager = async (performerId) => {
  if (!performerId) {
    throw new appError_default(httpStatus21.UNAUTHORIZED, "Authentication is required.");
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
    throw new appError_default(httpStatus21.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE" || performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus21.FORBIDDEN,
      "You do not have permission to manage product variants."
    );
  }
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
    await verifyVariantManager(performerId);
    assertUuid2(payload.productId, "product ID");
    if (files.length !== payload.variants.length) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
        "Upload exactly one image for each variant."
      );
    }
    if (files.some((file) => !isValidImageFile2(file))) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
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
        httpStatus21.NOT_FOUND,
        "An active product with this ID was not found."
      );
    }
    const skus = payload.variants.map((variant) => variant.sku);
    if (new Set(skus).size !== skus.length) {
      throw new appError_default(
        httpStatus21.CONFLICT,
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
        httpStatus21.CONFLICT,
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
            httpStatus21.INTERNAL_SERVER_ERROR,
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
          httpStatus21.NOT_FOUND,
          "An active product with this ID was not found."
        );
      }
      await tx.productVariants.createMany({
        data: payload.variants.map((variant, index) => {
          const uploadedImage = uploadedImages[index];
          if (!uploadedImage) {
            throw new appError_default(
              httpStatus21.INTERNAL_SERVER_ERROR,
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
      return tx.productVariants.findMany({
        where: {
          productId: payload.productId,
          sku: { in: skus },
          isDeleted: false
        },
        select: publicProductVariantSelect,
        orderBy: { createdAt: "asc" }
      });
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
        httpStatus21.CONFLICT,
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
    throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
  }
  return variant;
};
var updateProductVariantOnDB = async (performerId, variantId, payload, file) => {
  let uploadedPublicId;
  try {
    await verifyVariantManager(performerId);
    assertUuid2(variantId, "product variant ID");
    if (!Object.keys(payload).length && !file) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
        "Provide variant fields to update or a replacement image."
      );
    }
    if (file && !isValidImageFile2(file)) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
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
        imagePublicId: true,
        product: {
          select: { isDeleted: true }
        }
      }
    });
    if (!currentVariant || currentVariant.product.isDeleted) {
      throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
    }
    const nextPrice = payload.price ?? Number(currentVariant.price);
    const nextSalePrice = payload.salePrice === void 0 ? currentVariant.salePrice === null ? null : Number(currentVariant.salePrice) : payload.salePrice;
    const nextStock = payload.stock ?? currentVariant.stock;
    const nextReservedStock = payload.reservedStock ?? currentVariant.reservedStock;
    if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
        "Sale price must be lower than the regular price."
      );
    }
    if (nextReservedStock > nextStock) {
      throw new appError_default(
        httpStatus21.BAD_REQUEST,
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
          httpStatus21.CONFLICT,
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
      ...payload.stock !== void 0 && { stock: payload.stock },
      ...payload.reservedStock !== void 0 && {
        reservedStock: payload.reservedStock
      },
      ...payload.lowStockThreshold !== void 0 && {
        lowStockThreshold: payload.lowStockThreshold
      },
      ...payload.status !== void 0 && { status: payload.status }
    };
    let uploadedImage;
    if (file) {
      uploadedImage = await uploadCloudinary_default(file, "variant-img");
      uploadedPublicId = uploadedImage.public_id;
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new appError_default(
          httpStatus21.INTERNAL_SERVER_ERROR,
          "Variant image upload failed."
        );
      }
      data.image = uploadedImage.secure_url;
      data.imagePublicId = uploadedImage.public_id;
    }
    const updatedVariant = await prisma.$transaction(async (tx) => {
      const updateResult = await tx.productVariants.updateMany({
        where: {
          id: variantId,
          isDeleted: false,
          ...file && { imagePublicId: currentVariant.imagePublicId }
        },
        data
      });
      if (!updateResult.count) {
        const stillExists = await tx.productVariants.findFirst({
          where: { id: variantId, isDeleted: false },
          select: { id: true }
        });
        if (stillExists) {
          throw new appError_default(
            httpStatus21.CONFLICT,
            "The variant changed during the update. Please retry."
          );
        }
        throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
      }
      return tx.productVariants.findFirst({
        where: { id: variantId, isDeleted: false },
        select: publicProductVariantSelect
      });
    });
    if (!updatedVariant) {
      throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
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
        httpStatus21.CONFLICT,
        "A variant with this SKU already exists."
      );
    }
    if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError && error.code === "P2025") {
      throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
    }
    throw error;
  }
};
var deleteProductVariantFromDB = async (performerId, variantId) => {
  await verifyVariantManager(performerId);
  assertUuid2(variantId, "product variant ID");
  const variant = await prisma.productVariants.findFirst({
    where: { id: variantId, isDeleted: false },
    select: {
      id: true,
      sku: true
    }
  });
  if (!variant) {
    throw new appError_default(httpStatus21.NOT_FOUND, "Product variant not found.");
  }
  const result = await prisma.productVariants.updateMany({
    where: { id: variantId, isDeleted: false },
    data: { isDeleted: true }
  });
  if (!result.count) {
    throw new appError_default(
      httpStatus21.CONFLICT,
      "Product variant has already been deleted."
    );
  }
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
    throw new appError_default(httpStatus22.BAD_REQUEST, `Invalid ${name}.`);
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
    statusCode: httpStatus22.CREATED,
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
      statusCode: httpStatus22.OK,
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
      statusCode: httpStatus22.OK,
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
    statusCode: httpStatus22.OK,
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
    statusCode: httpStatus22.OK,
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
import httpStatus24 from "http-status";

// src/modules/productReview/productReview.service.ts
import httpStatus23 from "http-status";
var createProductReviewOnDB = async (performerId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus23.UNAUTHORIZED, "Authentication is required.");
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
    throw new appError_default(httpStatus23.NOT_FOUND, "User not found.");
  }
  if (reviewer.status !== "ACTIVE" || reviewer.role !== "CUSTOMER") {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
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
      httpStatus23.NOT_FOUND,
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
        httpStatus23.CONFLICT,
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
    throw new appError_default(httpStatus23.BAD_REQUEST, "Invalid product review ID.");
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
    throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
  }
  return review;
};
var updateProductReviewOnDB = async (performerId, reviewId, payload) => {
  if (!performerId) {
    throw new appError_default(httpStatus23.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus23.BAD_REQUEST, "Invalid product review ID.");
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
    throw new appError_default(httpStatus23.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus23.FORBIDDEN, "Your account is not active.");
  }
  const isAdministrator = performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
      "You do not have permission to update product reviews."
    );
  }
  if (!review || review.product.isDeleted) {
    throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
  }
  if (!isAdministrator && review.userId !== performerId) {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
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
      throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
    }
    throw error;
  }
};
var deleteProductReviewFromDB = async (performerId, reviewId) => {
  if (!performerId) {
    throw new appError_default(httpStatus23.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus23.BAD_REQUEST, "Invalid product review ID.");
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
    throw new appError_default(httpStatus23.NOT_FOUND, "User not found.");
  }
  if (performer.status !== "ACTIVE") {
    throw new appError_default(httpStatus23.FORBIDDEN, "Your account is not active.");
  }
  const isAdministrator = performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
      "You do not have permission to delete product reviews."
    );
  }
  if (!review) {
    throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
  }
  if (!isAdministrator && review.userId !== performerId) {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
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
      throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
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
    throw new appError_default(httpStatus23.BAD_REQUEST, "Invalid product ID.");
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
      httpStatus23.NOT_FOUND,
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
    throw new appError_default(httpStatus23.UNAUTHORIZED, "Authentication is required.");
  }
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    reviewId
  )) {
    throw new appError_default(httpStatus23.BAD_REQUEST, "Invalid product review ID.");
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
    throw new appError_default(httpStatus23.NOT_FOUND, "User not found.");
  }
  if (moderator.status !== "ACTIVE" || moderator.role !== "ADMIN" && moderator.role !== "SUPER_ADMIN") {
    throw new appError_default(
      httpStatus23.FORBIDDEN,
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
    throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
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
      throw new appError_default(httpStatus23.NOT_FOUND, "Product review not found.");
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
    throw new appError_default(httpStatus24.BAD_REQUEST, `Invalid ${name}.`);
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
    statusCode: httpStatus24.CREATED,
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
    statusCode: httpStatus24.OK,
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
      statusCode: httpStatus24.OK,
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
    statusCode: httpStatus24.OK,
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
    statusCode: httpStatus24.OK,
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
      statusCode: httpStatus24.OK,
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
      statusCode: httpStatus24.OK,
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
      statusCode: httpStatus24.OK,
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
import httpStatus27 from "http-status";

// src/modules/cartItems/cartItems.service.ts
import httpStatus26 from "http-status";

// src/modules/cart/cart.service.ts
import httpStatus25 from "http-status";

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
    throw new appError_default(httpStatus25.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var assertCartUuid = (id, label) => {
  if (!cartUuidPattern.test(id)) {
    throw new appError_default(httpStatus25.BAD_REQUEST, `Invalid ${label}.`);
  }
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
    throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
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
      httpStatus25.BAD_REQUEST,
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
    throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
  }
  await recalculateCartTotal(tx, cartId);
  const result = await tx.carts.findUnique({
    where: { id: cartId },
    select: cartDetailSelect
  });
  if (!result) {
    throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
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
        httpStatus25.INTERNAL_SERVER_ERROR,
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
      throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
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
      throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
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
    throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
  }
  return { id: cartId, deleted: true };
};
var clearCartItemsFromDB = async (userId, cartId) => {
  const ownerId = requireUserId(userId);
  assertCartUuid(cartId, "cart ID");
  return prisma.$transaction(async (tx) => {
    const cart = await tx.carts.findFirst({
      where: { id: cartId, userId: ownerId },
      select: { id: true }
    });
    if (!cart) {
      throw new appError_default(httpStatus25.NOT_FOUND, "Cart not found.");
    }
    await tx.cartItems.deleteMany({ where: { cartId: cart.id } });
    return readCartByIdInTransaction(tx, cart.id);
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
    throw new appError_default(httpStatus26.UNAUTHORIZED, "Authentication is required.");
  }
  return userId;
};
var addItemSubtotal = (item) => ({
  ...item,
  ...calculateCartItemSubtotal(item)
});
var verifyAvailableStock = async (tx, variantId, quantity) => {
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
      httpStatus26.NOT_FOUND,
      "An active product variant for an active product was not found."
    );
  }
  const availableStock = Math.max(0, variant.stock - variant.reservedStock);
  if (quantity > availableStock) {
    throw new appError_default(
      httpStatus26.CONFLICT,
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
        httpStatus26.INTERNAL_SERVER_ERROR,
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
    throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
  }
  return addItemSubtotal(item);
};
var updateCartItemOnDB = async (userId, itemId, payload) => {
  const ownerId = requireUserId2(userId);
  assertCartUuid(itemId, "cart item ID");
  return prisma.$transaction(async (tx) => {
    const currentItem = await tx.cartItems.findFirst({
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
    if (!currentItem) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
    }
    if (payload.quantity > currentItem.quantity) {
      await verifyAvailableStock(tx, currentItem.variantId, payload.quantity);
    }
    const updated = await tx.cartItems.updateMany({
      where: { id: itemId, cartId: currentItem.cartId },
      data: { quantity: payload.quantity }
    });
    if (!updated.count) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
    }
    const cartTotal = await recalculateCartTotal(tx, currentItem.cartId);
    const item = await tx.cartItems.findFirst({
      where: { id: itemId, cartId: currentItem.cartId },
      select: cartItemSelect
    });
    if (!item) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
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
    const item = await tx.cartItems.findFirst({
      where: {
        id: itemId,
        cart: { userId: ownerId }
      },
      select: { id: true, cartId: true }
    });
    if (!item) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
    }
    const deleted = await tx.cartItems.deleteMany({
      where: { id: item.id, cartId: item.cartId }
    });
    if (!deleted.count) {
      throw new appError_default(httpStatus26.NOT_FOUND, "Cart item not found.");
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
    throw new appError_default(httpStatus27.BAD_REQUEST, `Invalid ${name}.`);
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
    statusCode: result.created ? httpStatus27.CREATED : httpStatus27.OK,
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
    statusCode: httpStatus27.OK,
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
    statusCode: httpStatus27.OK,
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
    statusCode: httpStatus27.OK,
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
    statusCode: httpStatus27.OK,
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

// src/modules/cart/cart.routes.ts
import { Router as Router13 } from "express";

// src/modules/cart/cart.controller.ts
import httpStatus28 from "http-status";
var getRouteParam5 = (req, name) => {
  const value = req.params[name];
  if (typeof value !== "string") {
    throw new appError_default(httpStatus28.BAD_REQUEST, `Invalid ${name}.`);
  }
  return value;
};
var createCart = catchAsync_default(async (req, res) => {
  const result = await CartServices.createCartOnDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: result.created ? "Cart created successfully." : "Cart retrieved successfully.",
    statusCode: result.created ? httpStatus28.CREATED : httpStatus28.OK,
    data: result.cart
  });
});
var getMyCart = catchAsync_default(async (req, res) => {
  const result = await CartServices.getMyCartFromDB(req.user?.id);
  sendResponse(res, {
    success: true,
    message: "Cart retrieved successfully.",
    statusCode: httpStatus28.OK,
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
    statusCode: httpStatus28.OK,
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
    statusCode: httpStatus28.OK,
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
    statusCode: httpStatus28.OK,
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
import { z as z16 } from "zod";
var cartIdParamsSchema = z16.object({
  id: z16.string().uuid("Invalid cart ID.")
}).strict();

// src/modules/cart/cart.routes.ts
var router13 = Router13();
router13.post("/", auth(), CartController.createCart);
router13.get("/", auth(), CartController.getMyCart);
router13.get(
  "/:id",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.getCartById
);
router13.delete(
  "/:id/items",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.clearCartItems
);
router13.delete(
  "/:id",
  auth(),
  validateRequest_default({ params: cartIdParamsSchema }),
  CartController.deleteCart
);
var cartRoutes = router13;

// src/routes/index.ts
var router14 = Router14();
router14.use("/auth", authRoutes);
router14.use("/user", userRoutes);
router14.use("/address", addressRoutes);
router14.use("/category", categoryRoutes);
router14.use("/brand", brandRoutes);
router14.use("/size-chart", sizeChartRoutes);
router14.use("/size-chart-measurement", sizeChartMeasurementRoutes);
router14.use("/product", productRoutes);
router14.use("/product-image", productImageRoutes);
router14.use("/product-variants", productVariantRoutes);
router14.use("/product-review", productReviewRoutes);
router14.use("/cart", cartRoutes);
router14.use("/cart-item", cartItemRoutes);
var routes_default = router14;

// src/middlewares/globalErrorHandler.ts
import httpStatus29 from "http-status";
import { ZodError } from "zod";
var globalErrorHandler = (error, req, res, next) => {
  let statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
  let message = "Something went wrong!";
  let errorName = "InternalServerError";
  let errors = [];
  if (error instanceof appError_default) {
    statusCode = error.statusCode;
    message = error.message;
    errorName = error.name;
  } else if (error instanceof ZodError) {
    statusCode = httpStatus29.BAD_REQUEST;
    message = "Validation failed!";
    errorName = "ZodError";
    errors = error.issues.map((issue) => ({
      field: issue.path.length ? issue.path.join(".") : "unknown",
      message: issue.message
    }));
  } else if (error instanceof prismaNamespace_exports.PrismaClientValidationError) {
    statusCode = httpStatus29.BAD_REQUEST;
    message = "Invalid database query. Please check the provided data.";
    errorName = "PrismaValidationError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError) {
    errorName = "PrismaKnownRequestError";
    switch (error.code) {
      case "P2000":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "The provided value is too long for this database column.";
        break;
      case "P2001":
        statusCode = httpStatus29.NOT_FOUND;
        message = "The requested record does not exist.";
        break;
      case "P2002":
        statusCode = httpStatus29.CONFLICT;
        message = "A record with this value already exists.";
        break;
      case "P2003":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "Foreign key constraint failed.";
        break;
      case "P2004":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "A database constraint failed.";
        break;
      case "P2011":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "A required database field cannot be null.";
        break;
      case "P2012":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "A required value is missing.";
        break;
      case "P2014":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "The requested change violates a relation constraint.";
        break;
      case "P2015":
      case "P2018":
        statusCode = httpStatus29.NOT_FOUND;
        message = "A related record could not be found.";
        break;
      case "P2025":
        statusCode = httpStatus29.NOT_FOUND;
        message = "The requested record was not found.";
        break;
      case "P2023":
        statusCode = httpStatus29.BAD_REQUEST;
        message = "Invalid data provided for a database field.";
        break;
      default:
        statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
        message = "A database operation failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientInitializationError) {
    errorName = "PrismaInitializationError";
    switch (error.errorCode) {
      case "P1000":
        statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
        message = "Database authentication failed.";
        break;
      case "P1001":
        statusCode = httpStatus29.SERVICE_UNAVAILABLE;
        message = "Unable to connect to the database server.";
        break;
      case "P1002":
        statusCode = httpStatus29.SERVICE_UNAVAILABLE;
        message = "Database connection timed out.";
        break;
      case "P1003":
        statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
        message = "The requested database does not exist.";
        break;
      default:
        statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
        message = "Database initialization failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientUnknownRequestError) {
    statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
    message = "An unknown database query error occurred.";
    errorName = "PrismaUnknownRequestError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientRustPanicError) {
    statusCode = httpStatus29.INTERNAL_SERVER_ERROR;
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