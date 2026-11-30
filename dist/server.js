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
import { Router as Router7 } from "express";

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
  "inlineSchema": 'model Addresses {\n  id                   String      @id @default(uuid()) @db.Uuid\n  userId               String      @db.Uuid\n  name                 String      @db.VarChar(50)\n  phone                String      @db.VarChar(15)\n  addressType          AddressType\n  addressLine          String      @db.VarChar(100)\n  city                 String      @db.VarChar(30)\n  district             String      @db.VarChar(30)\n  postalCode           String?     @db.VarChar(6)\n  country              String      @db.VarChar(30)\n  landmark             String?     @db.Text()\n  deliveryInstructions String      @db.VarChar(150)\n  isDefaultBilling     Boolean?    @default(false)\n  isDefaultShipping    Boolean?    @default(false)\n  createdAt            DateTime?   @default(now())\n  updatedAt            DateTime?   @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([userId, isDefaultBilling])\n  @@index([userId, isDefaultShipping])\n}\n\nmodel Banners {\n  id           String         @id @default(uuid()) @db.Uuid\n  title        String         @db.VarChar(30)\n  subtitle     String?        @db.VarChar(50)\n  description  String?        @db.VarChar(100)\n  image        String         @db.Text()\n  mobileImage  String?        @db.Text()\n  buttonText   String?        @db.VarChar(20)\n  buttonLink   String?        @db.Text()\n  position     BannerPosition @default(HOME_HERO)\n  startsAt     DateTime?\n  endsAt       DateTime\n  displayOrder Int            @db.SmallInt\n  status       BannerStatus   @default(DRAFT)\n  altText      String?        @db.VarChar(50)\n  createdAt    DateTime       @default(now())\n  updatedAt    DateTime       @updatedAt()\n\n  @@index([status, position])\n  @@index([displayOrder])\n  @@index([startsAt, endsAt])\n}\n\nmodel Brands {\n  id              String      @id @default(uuid()) @db.Uuid\n  name            String      @unique @db.VarChar(50)\n  slug            String      @unique @db.VarChar(60)\n  description     String?     @db.VarChar(255)\n  logo            String      @db.Text()\n  logoPublicId    String      @db.Text()\n  banner          String?     @db.Text()\n  bannerPublicId  String?     @db.Text()\n  website         String?     @db.Text()\n  isFeatured      Boolean     @default(false)\n  displayOrder    Int         @db.SmallInt\n  metaTitle       String?     @db.Text()\n  metaDescription String?     @db.Text()\n  status          BrandStatus @default(INACTIVE)\n\n  products Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel Carts {\n  id          String   @id @default(uuid()) @db.Uuid\n  userId      String   @unique @db.Uuid\n  totalAmount Decimal  @db.Decimal(10, 2)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items CartItems[]\n}\n\nmodel CartItems {\n  id        String   @id @default(uuid()) @db.Uuid\n  cartId    String   @db.Uuid\n  variantId String   @db.Uuid\n  quantity  Int\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  cart    Carts           @relation(fields: [cartId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  @@unique([cartId, variantId])\n  @@index([variantId])\n}\n\nmodel Categories {\n  id              String         @id @default(uuid()) @db.Uuid\n  creatorId       String         @db.Uuid\n  name            String         @unique @db.VarChar(25)\n  slug            String?        @unique @db.VarChar(30)\n  description     String?        @db.VarChar(255)\n  image           String?        @db.Text()\n  imagePublicId   String?        @db.Text()\n  parentId        String?        @db.Uuid\n  isFeatured      Boolean        @default(false)\n  displayOrder    Int?           @db.SmallInt\n  metaTitle       String?        @db.Text()\n  metaDescription String?        @db.Text()\n  isDeleted       Boolean        @default(false)\n  status          CategoryStatus @default(INACTIVE)\n  createdAt       DateTime       @default(now())\n  updatedAt       DateTime       @updatedAt()\n\n  createdBy       Users              @relation(fields: [creatorId], references: [id])\n  parent          Categories?        @relation("CategoryHierarchy", fields: [parentId], references: [id], onDelete: SetNull)\n  children        Categories[]       @relation("CategoryHierarchy")\n  categoryProduct CategoryProducts[]\n  sizeChart       SizeCharts[]\n\n  @@index([parentId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([displayOrder])\n}\n\nmodel CategoryProducts {\n  id         String @id @db.Uuid\n  productId  String @db.Uuid\n  categoryId String @db.Uuid\n\n  category Categories @relation(fields: [categoryId], references: [id])\n  product  Products   @relation(fields: [productId], references: [id])\n}\n\nmodel ContactMessages {\n  id        String                 @id @default(uuid()) @db.Uuid\n  userId    String?                @db.Uuid\n  name      String                 @db.VarChar(50)\n  email     String                 @db.VarChar(50)\n  phone     String?                @db.VarChar(15)\n  subject   String                 @db.VarChar(50)\n  message   String                 @db.Text()\n  category  ContactMessageCategory @default(GENERAL)\n  status    ContactMessageStatus   @default(NEW)\n  adminNote String?                @db.Text()\n  repliedAt DateTime?\n  createdAt DateTime               @default(now())\n  updatedAt DateTime               @updatedAt()\n\n  user Users? @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n  @@index([status, createdAt])\n  @@index([email])\n  @@index([createdAt])\n}\n\nmodel Coupons {\n  id             String       @id @default(uuid()) @db.Uuid\n  code           String       @unique @db.VarChar(30)\n  name           String       @db.VarChar(50)\n  description    String?      @db.VarChar(255)\n  type           CouponType\n  value          Decimal      @db.Decimal(10, 2)\n  maxDiscount    Decimal?     @db.Decimal(10, 2)\n  minOrderAmount Decimal?     @db.Decimal(10, 2)\n  usageLimit     Int?\n  usagePerUser   Int?\n  usedCount      Int?         @default(0)\n  startsAt       DateTime?\n  expiresAt      DateTime?\n  firstOrderOnly Boolean      @default(false)\n  status         CouponStatus @default(INACTIVE)\n  createdAt      DateTime     @default(now())\n  updatedAt      DateTime     @updatedAt()\n\n  usages CouponUsages[]\n\n  @@index([status])\n  @@index([expiresAt])\n}\n\nmodel CouponUsages {\n  id             String   @id @default(uuid()) @db.Uuid\n  couponId       String   @db.Uuid\n  userId         String   @db.Uuid\n  orderId        String   @unique @db.Uuid\n  usedAt         DateTime\n  couponCode     String   @db.VarChar(30)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  coupon Coupons @relation(fields: [couponId], references: [id])\n  user   Users   @relation(fields: [userId], references: [id])\n  order  Orders  @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@unique([couponId, userId, orderId])\n  @@index([couponId, userId])\n}\n\nenum UserRoles {\n  CUSTOMER\n  SUPER_ADMIN\n  ADMIN\n  STUFF\n}\n\nenum UserStatus {\n  ACTIVE\n  INACTIVE\n  SUSPENDED\n}\n\nenum AddressType {\n  HOME\n  OFFICE\n  OTHER\n}\n\nenum StockManagementType {\n  PURCHASE\n  SALE\n  RETURN\n  RESTOCK\n  ADJUSTMENT\n  RESERVED\n  RELEASED\n}\n\nenum ProductVariantStatus {\n  ACTIVE\n  INACTIVE\n  OUT_OF_STOCK\n}\n\nenum ProductStatus {\n  DRAFT\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum CategoryStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum BrandStatus {\n  ACTIVE\n  INACTIVE\n  ARCHIVED\n}\n\nenum ProductReviewStatus {\n  PENDING\n  APPROVED\n  REJECTED\n}\n\nenum CouponType {\n  PERCENTAGE\n  FIXED_AMOUNT\n}\n\nenum CouponStatus {\n  ACTIVE\n  INACTIVE\n  EXPIRES\n}\n\nenum OrderStatus {\n  PENDING\n  CONFIRMED\n  PROCESSING\n  READY_TO_SHIP\n  SHIPPED\n  OUT_FOR_DELIVERY\n  DELIVERED\n  CANCELLED\n  RETURNED\n  FAILED\n}\n\nenum ShippingStatus {\n  PENDING\n  CONFIRMED\n  PICKED_UP\n  IN_TRANSIT\n  OUT_FOR_DELIVERY\n  DELIVERED\n  FAILED\n  RETURNED\n}\n\nenum PaymentMethod {\n  CASH_ON\n  CARD\n  MOBILE_BANKING\n}\n\nenum PaymentStatus {\n  PENDING\n  PROCESSING\n  PAID\n  FAILED\n  CANCELLED\n  REFUNDED\n  PARTIALLY_REFUNDED\n}\n\nenum RefundStatus {\n  PENDING\n  APPROVED\n  PROCESSING\n  COMPLETED\n  REJECTED\n  FAILED\n  CANCELLED\n}\n\nenum GatewayProvider {\n  CASH_ON\n  BKASH\n  STRIPE\n  SSLCOMMERZ\n}\n\nenum BannerPosition {\n  HOME_HERO\n  HOME_MIDDLE\n  HOME_BOTTOM\n  CATEGORY\n}\n\nenum BannerStatus {\n  DRAFT\n  ARCHIVED\n  INACTIVE\n  ACTIVE\n}\n\nenum FaqStatus {\n  DRAFT\n  PUBLISHED\n  ARCHIVED\n}\n\nenum NotificationType {\n  ORDER\n  PAYMENT\n  SHIPPING\n  PROMOTION\n  ACCOUNT\n  SYSTEM\n}\n\nenum NotificationPriority {\n  LOW\n  NORMAL\n  HIGH\n  URGENT\n}\n\nenum NotificationChannels {\n  IN_APP\n  EMAIL\n  SMS\n  PUSH\n}\n\nenum ContactMessageCategory {\n  GENERAL\n  ORDER\n  PAYMENT\n  SHIPPING\n  RETURN_REFUND\n  PRODUCT\n  TECHNICAL\n  OTHER\n}\n\nenum ContactMessageStatus {\n  NEW\n  IN_PROGRESS\n  REPLIED\n  RESOLVED\n  SPAM\n}\n\nenum MeasurementUnit {\n  CM\n  INCH\n}\n\nmodel Faqs {\n  id           String    @id @default(uuid()) @db.Uuid\n  question     String    @db.VarChar(50)\n  answer       String    @db.VarChar(50)\n  category     String    @db.VarChar(30)\n  displayOrder Int       @db.SmallInt\n  status       FaqStatus @default(DRAFT)\n  createdAt    DateTime  @default(now())\n  updatedAt    DateTime  @updatedAt()\n\n  @@index([status, category])\n  @@index([displayOrder])\n}\n\nmodel Inventories {\n  id               String   @id @default(uuid()) @db.Uuid\n  variantId        String   @unique @db.Uuid\n  quantityOnHand   Int\n  quantityReserved Int\n  reOrderLevel     Int\n  createdAt        DateTime @default(now())\n  updatedAt        DateTime @updatedAt()\n\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  stocks StockManagements[]\n}\n\nmodel Notifications {\n  id            String               @id @default(uuid()) @db.Uuid\n  userId        String               @db.Uuid\n  title         String               @db.VarChar(30)\n  message       String               @db.VarChar(100)\n  type          NotificationType     @default(SYSTEM)\n  priority      NotificationPriority @default(NORMAL)\n  channel       NotificationChannels @default(IN_APP)\n  accountUrl    String               @db.Text()\n  metaData      Json                 @db.JsonB\n  isRead        Boolean              @default(false)\n  readAt        DateTime?\n  sentAt        DateTime?\n  failedAt      DateTime?\n  failureReason String?              @db.VarChar(200)\n  createdAt     DateTime             @default(now())\n  updatedAt     DateTime             @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id])\n\n  @@index([userId, isRead, createdAt])\n  @@index([type, createdAt])\n  @@index([channel, sentAt])\n}\n\nmodel Orders {\n  id             String      @id @default(uuid()) @db.Uuid\n  orderNumber    String      @db.VarChar(15)\n  userId         String      @db.Uuid\n  customerName   String      @db.VarChar(50)\n  customerEmail  String      @db.VarChar(50)\n  customerPhone  String      @db.VarChar(15)\n  payment        Payments?\n  shipping       Shippings?\n  status         OrderStatus @default(PENDING)\n  subtotal       Decimal     @db.Decimal(10, 2)\n  discountAmount Decimal     @db.Decimal(10, 2)\n  shippingCost   Decimal     @db.Decimal(10, 2)\n  taxAmount      Decimal     @db.Decimal(10, 2)\n  totalAmount    Decimal     @db.Decimal(10, 2)\n  customerNote   String?     @db.VarChar(200)\n  adminNote      String?     @db.VarChar(200)\n  confirmedAt    DateTime?\n  cancelledAt    DateTime?\n  createdAt      DateTime    @default(now())\n  updatedAt      DateTime    @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  couponUsages     CouponUsages?\n  refunds          Refunds?\n  shippingAddress  OrderAddresses?\n  items            OrderItems[]\n  stockManagements StockManagements[]\n\n  @@index([userId])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel OrderAddresses {\n  id                   String   @id @default(uuid()) @db.Uuid\n  orderId              String   @unique @db.Uuid\n  name                 String   @db.VarChar(50)\n  phone                String   @db.VarChar(15)\n  addressLine          String   @db.VarChar(100)\n  city                 String   @db.VarChar(30)\n  district             String   @db.VarChar(30)\n  postalCode           String   @db.VarChar(15)\n  country              String   @db.VarChar(30)\n  landmark             String   @db.Text()\n  deliveryInstructions String?  @db.VarChar(200)\n  createdAt            DateTime @default(now())\n  updatedAt            DateTime @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n}\n\nmodel OrderItems {\n  id             String   @id @default(uuid()) @db.Uuid\n  orderId        String   @db.Uuid\n  variantId      String   @db.Uuid\n  description    String?  @db.VarChar(255)\n  categories     String\n  productName    String   @db.VarChar(100)\n  productSlug    String   @db.VarChar(110)\n  productImage   String   @db.Text()\n  sku            String   @db.VarChar(50)\n  variantName    String   @db.VarChar(100)\n  quantity       Int\n  unitPrice      Decimal  @db.Decimal(10, 2)\n  discountAmount Decimal  @default(0) @db.Decimal(10, 2)\n  totalPrice     Decimal  @db.Decimal(10, 2)\n  createdAt      DateTime @default(now())\n  updatedAt      DateTime @updatedAt()\n\n  order   Orders          @relation(fields: [orderId], references: [id], onDelete: Cascade)\n  variant ProductVariants @relation(fields: [variantId], references: [id], onDelete: Cascade)\n\n  stockManagements StockManagements[]\n\n  @@index([orderId])\n  @@index([variantId])\n}\n\nmodel PasswordReset {\n  id        String    @id @default(uuid()) @db.Uuid\n  userId    String    @db.Uuid\n  tokenHash String    @unique @db.Text()\n  expiresAt DateTime\n  usedAt    DateTime?\n  createdAt DateTime  @default(now())\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@index([userId])\n}\n\nmodel Payments {\n  id          String        @id @default(uuid()) @db.Uuid\n  orderId     String        @unique @db.Uuid\n  method      PaymentMethod @default(CASH_ON)\n  status      PaymentStatus @default(PENDING)\n  description String?       @db.Text()\n  amount      Decimal       @db.Decimal(10, 2)\n  currency    String        @default("BDT")\n  gatewayInfo Json          @db.JsonB\n  createdAt   DateTime      @default(now())\n  updatedAt   DateTime      @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Restrict)\n\n  refunds Refunds?\n\n  @@index([orderId])\n  @@index([status])\n  @@index([method])\n}\n\nmodel Products {\n  id               String        @id @default(uuid()) @db.Uuid\n  brandId          String?       @db.Uuid\n  sizeChartId      String?       @db.Uuid\n  name             String        @db.VarChar(50)\n  slug             String        @db.VarChar(60)\n  shortDescription String        @db.VarChar(100)\n  description      String        @db.Text()\n  price            Decimal?      @db.Decimal(10, 2)\n  salePrice        Decimal?      @db.Decimal(10, 2)\n  image            String        @db.Text()\n  status           ProductStatus @default(DRAFT)\n  isFeatured       Boolean       @default(false)\n  isNewArrival     Boolean       @default(false)\n  isBestSeller     Boolean       @default(false)\n  metaTitle        String?       @db.Text()\n  metaDescription  String?       @db.Text()\n  publishedAt      DateTime?\n  createdAt        DateTime      @default(now())\n  updatedAt        DateTime      @updatedAt()\n\n  sizeChart SizeCharts? @relation(fields: [sizeChartId], references: [id], onDelete: SetNull)\n  brand     Brands?     @relation(fields: [brandId], references: [id], onDelete: SetNull)\n\n  gallery          ProductImages[]\n  variant          ProductVariants[]\n  review           ProductReviews[]\n  wishlistItems    WishlistItems[]\n  categoryProducts CategoryProducts[]\n\n  @@index([brandId])\n  @@index([status])\n  @@index([isFeatured])\n  @@index([createdAt])\n}\n\nmodel ProductImages {\n  id        String   @id @default(uuid()) @db.Uuid\n  productId String   @db.Uuid\n  url       String   @db.VarChar(50)\n  alt       String?  @db.VarChar(50)\n  logo      String?  @db.VarChar(50)\n  isPrimary Boolean  @default(false)\n  sortOrder Int      @db.SmallInt\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  product Products @relation(fields: productId, references: [id], onDelete: Cascade)\n\n  @@index([productId])\n}\n\nmodel ProductReviews {\n  id                 String              @id @default(uuid()) @db.Uuid\n  productId          String              @db.Uuid\n  userId             String              @db.Uuid\n  rating             Int\n  title              String?\n  comment            String              @db.VarChar(100)\n  isVerifiedPurchase Boolean             @default(false)\n  status             ProductReviewStatus @default(PENDING)\n  helpfulContent     Int?\n  createdAt          DateTime            @default(now())\n  updatedAt          DateTime            @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n  user    Users    @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  @@unique([userId, productId])\n  @@index([productId, status])\n  @@index([userId])\n  @@index([rating])\n}\n\nmodel ProductVariants {\n  id                String               @id @default(uuid()) @db.Uuid\n  productId         String               @db.Uuid\n  sku               String               @db.VarChar(20)\n  barcode           String?              @db.Text()\n  color             String?              @db.VarChar(15)\n  size              String?              @db.VarChar(5)\n  colorCode         String?              @db.VarChar(10)\n  price             Decimal              @db.Decimal(10, 2)\n  salePrice         Decimal?             @db.Decimal(10, 2)\n  stock             Int\n  reservedStock     Int\n  lowStockThreshold Int\n  image             String               @db.Text()\n  status            ProductVariantStatus @default(INACTIVE)\n  createdAt         DateTime             @default(now())\n  updatedAt         DateTime             @updatedAt()\n\n  product Products @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  inventories Inventories?\n  cartItems   CartItems[]\n  orderItems  OrderItems[]\n\n  @@index([productId])\n  @@index([status])\n}\n\nmodel Refunds {\n  id                   String       @id @default(uuid()) @db.Uuid\n  orderId              String       @unique @db.Uuid\n  paymentId            String       @unique @db.Uuid\n  refundNumber         String       @db.VarChar(10)\n  amount               Decimal      @db.Decimal(10, 2)\n  currency             String       @db.VarChar(5)\n  description          String?      @db.VarChar(255)\n  status               RefundStatus @default(PENDING)\n  gatewayRefundId      String?      @db.Text()\n  transactionReference String?      @db.Text()\n  processedBy          String\n  processedAt          DateTime?\n  completedAt          DateTime?\n  createdAt            DateTime     @default(now())\n  updatedAt            DateTime     @updatedAt()\n\n  order   Orders   @relation(fields: [orderId], references: [id], onDelete: Restrict)\n  payment Payments @relation(fields: [paymentId], references: [id], onDelete: Restrict)\n\n  @@index([orderId])\n  @@index([paymentId])\n  @@index([status])\n  @@index([createdAt])\n}\n\nmodel Shippings {\n  id                String         @id @default(uuid()) @db.Uuid\n  orderId           String         @unique @db.Uuid\n  courierName       String?        @db.VarChar(30)\n  courierService    String?        @db.VarChar(30)\n  trackingNumber    String?        @unique @db.Text()\n  consignmentId     String?        @unique @db.Text()\n  status            ShippingStatus @default(PENDING)\n  estimatedDelivery DateTime?\n  shippingAt        DateTime?\n  deliveredAt       DateTime?\n  trackingUrl       String?        @db.Text()\n  deliveryNote      String?        @db.VarChar(200)\n  createdAt         DateTime       @default(now())\n  updatedAt         DateTime       @updatedAt()\n\n  order Orders @relation(fields: [orderId], references: [id], onDelete: Cascade)\n\n  @@index([orderId])\n  @@index([status])\n  @@index([consignmentId])\n}\n\nmodel SiteSettings {\n  id          String   @id @default(uuid()) @db.Uuid\n  key         String   @db.VarChar(30)\n  value       Json     @db.Json\n  group       String   @db.VarChar(30)\n  label       String?  @db.VarChar(30)\n  description String?  @db.VarChar(200)\n  isPublic    Boolean  @default(false)\n  createdAt   DateTime @default(now())\n  updatedAt   DateTime @updatedAt()\n\n  @@index([group])\n  @@index([isPublic])\n}\n\nmodel SizeCharts {\n  id          String          @id @default(uuid()) @db.Uuid\n  name        String          @unique @db.VarChar(150)\n  description String?         @db.Text()\n  categoryId  String?         @db.Uuid\n  unit        MeasurementUnit @default(CM)\n  isActive    Boolean         @default(true)\n\n  category Categories? @relation(fields: [categoryId], references: [id])\n\n  measurements SizeChartMeasurements[]\n  products     Products[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n}\n\nmodel SizeChartMeasurements {\n  id           String @id @default(uuid()) @db.Uuid\n  sizeChartId  String @db.Uuid\n  size         String @db.VarChar(20)\n  measurements Json   @db.JsonB\n  sortOrder    Int    @db.SmallInt\n\n  sizeChart SizeCharts @relation(fields: [sizeChartId], references: [id], onDelete: Cascade)\n\n  @@unique([sizeChartId, size])\n  @@index([sizeChartId, sortOrder])\n}\n\nmodel StockManagements {\n  id            String              @id @default(uuid()) @db.Uuid\n  inventoryId   String              @db.Uuid\n  orderId       String?             @db.Uuid\n  orderItemId   String?             @db.Uuid\n  performedById String              @db.Uuid\n  type          StockManagementType\n  quantity      Int\n  stockBefore   Int\n  stockAfter    Int\n  note          String?             @db.VarChar(255)\n  createdAt     DateTime            @default(now())\n  updatedAt     DateTime            @updatedAt()\n\n  inventory   Inventories @relation(fields: [inventoryId], references: [id], onDelete: Restrict)\n  order       Orders?     @relation(fields: [orderId], references: [id], onDelete: SetNull)\n  orderItem   OrderItems? @relation(fields: [orderItemId], references: [id], onDelete: SetNull)\n  performedBy Users       @relation(fields: [performedById], references: [id], onDelete: Restrict)\n\n  @@index([inventoryId, createdAt])\n  @@index([orderId])\n  @@index([orderItemId])\n  @@index([type])\n}\n\nmodel Users {\n  id              String     @id @default(uuid()) @db.Uuid\n  email           String     @unique @db.VarChar(50)\n  name            String     @db.VarChar(50)\n  password        String?    @db.Text()\n  googleId        String?    @unique @db.Text()\n  dateOfBirth     DateTime?\n  phone           String?    @unique @db.VarChar(15)\n  image           String?    @db.Text()\n  imagePublicId   String?    @db.Text()\n  role            UserRoles  @default(CUSTOMER)\n  status          UserStatus @default(ACTIVE)\n  emailVerifiedAt DateTime?\n  phoneVerifiedAt DateTime?\n  lastLoggedInAt  DateTime?\n  isDeleted       Boolean    @default(false)\n  tokenVersion    Int?       @default(0)\n  createdAt       DateTime   @default(now())\n  updatedAt       DateTime   @updatedAt()\n\n  carts            Carts?\n  wishlists        Wishlists?\n  addresses        Addresses[]\n  contactMessages  ContactMessages[]\n  couponUsages     CouponUsages[]\n  stockManagements StockManagements[]\n  productReviews   ProductReviews[]\n  notifications    Notifications[]\n  orders           Orders[]\n  passwordReset    PasswordReset[]\n  categories       Categories[]\n\n  @@index([role])\n  @@index([status])\n  @@index([createdAt])\n  @@index([isDeleted])\n}\n\nmodel Wishlists {\n  id        String   @id @default(uuid()) @db.Uuid\n  userId    String   @unique @db.Uuid\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt()\n\n  user Users @relation(fields: [userId], references: [id], onDelete: Cascade)\n\n  items WishlistItems[]\n}\n\nmodel WishlistItems {\n  id         String   @id @default(uuid()) @db.Uuid\n  wishlistId String   @db.Uuid\n  productId  String   @db.Uuid\n  createdAt  DateTime @default(now())\n  updatedAt  DateTime @updatedAt()\n\n  wishlist Wishlists @relation(fields: [wishlistId], references: [id], onDelete: Cascade)\n  product  Products  @relation(fields: [productId], references: [id], onDelete: Cascade)\n\n  @@unique([wishlistId, productId])\n  @@index([productId])\n}\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "postgresql"\n}\n',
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
config2.runtimeDataModel = JSON.parse('{"models":{"Addresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressType","kind":"enum","type":"AddressType"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"isDefaultBilling","kind":"scalar","type":"Boolean"},{"name":"isDefaultShipping","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"AddressesToUsers"}],"dbName":null,"schema":null},"Banners":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"subtitle","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"mobileImage","kind":"scalar","type":"String"},{"name":"buttonText","kind":"scalar","type":"String"},{"name":"buttonLink","kind":"scalar","type":"String"},{"name":"position","kind":"enum","type":"BannerPosition"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"endsAt","kind":"scalar","type":"DateTime"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"BannerStatus"},{"name":"altText","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Brands":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"logoPublicId","kind":"scalar","type":"String"},{"name":"banner","kind":"scalar","type":"String"},{"name":"bannerPublicId","kind":"scalar","type":"String"},{"name":"website","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"BrandStatus"},{"name":"products","kind":"object","type":"Products","relationName":"BrandsToProducts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Carts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"CartsToUsers"},{"name":"items","kind":"object","type":"CartItems","relationName":"CartItemsToCarts"}],"dbName":null,"schema":null},"CartItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"cartId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"cart","kind":"object","type":"Carts","relationName":"CartItemsToCarts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"CartItemsToProductVariants"}],"dbName":null,"schema":null},"Categories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"creatorId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"parentId","kind":"scalar","type":"String"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CategoryStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"createdBy","kind":"object","type":"Users","relationName":"CategoriesToUsers"},{"name":"parent","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"children","kind":"object","type":"Categories","relationName":"CategoryHierarchy"},{"name":"categoryProduct","kind":"object","type":"CategoryProducts","relationName":"CategoriesToCategoryProducts"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"CategoriesToSizeCharts"}],"dbName":null,"schema":null},"CategoryProducts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToCategoryProducts"},{"name":"product","kind":"object","type":"Products","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ContactMessages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"subject","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"category","kind":"enum","type":"ContactMessageCategory"},{"name":"status","kind":"enum","type":"ContactMessageStatus"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"repliedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"ContactMessagesToUsers"}],"dbName":null,"schema":null},"Coupons":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"code","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"CouponType"},{"name":"value","kind":"scalar","type":"Decimal"},{"name":"maxDiscount","kind":"scalar","type":"Decimal"},{"name":"minOrderAmount","kind":"scalar","type":"Decimal"},{"name":"usageLimit","kind":"scalar","type":"Int"},{"name":"usagePerUser","kind":"scalar","type":"Int"},{"name":"usedCount","kind":"scalar","type":"Int"},{"name":"startsAt","kind":"scalar","type":"DateTime"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"firstOrderOnly","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"CouponStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"usages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToCoupons"}],"dbName":null,"schema":null},"CouponUsages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"couponId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"couponCode","kind":"scalar","type":"String"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"coupon","kind":"object","type":"Coupons","relationName":"CouponUsagesToCoupons"},{"name":"user","kind":"object","type":"Users","relationName":"CouponUsagesToUsers"},{"name":"order","kind":"object","type":"Orders","relationName":"CouponUsagesToOrders"}],"dbName":null,"schema":null},"Faqs":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"question","kind":"scalar","type":"String"},{"name":"answer","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"displayOrder","kind":"scalar","type":"Int"},{"name":"status","kind":"enum","type":"FaqStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"Inventories":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"quantityOnHand","kind":"scalar","type":"Int"},{"name":"quantityReserved","kind":"scalar","type":"Int"},{"name":"reOrderLevel","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"InventoriesToProductVariants"},{"name":"stocks","kind":"object","type":"StockManagements","relationName":"InventoriesToStockManagements"}],"dbName":null,"schema":null},"Notifications":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"title","kind":"scalar","type":"String"},{"name":"message","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"NotificationType"},{"name":"priority","kind":"enum","type":"NotificationPriority"},{"name":"channel","kind":"enum","type":"NotificationChannels"},{"name":"accountUrl","kind":"scalar","type":"String"},{"name":"metaData","kind":"scalar","type":"Json"},{"name":"isRead","kind":"scalar","type":"Boolean"},{"name":"readAt","kind":"scalar","type":"DateTime"},{"name":"sentAt","kind":"scalar","type":"DateTime"},{"name":"failedAt","kind":"scalar","type":"DateTime"},{"name":"failureReason","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"NotificationsToUsers"}],"dbName":null,"schema":null},"Orders":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderNumber","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"customerName","kind":"scalar","type":"String"},{"name":"customerEmail","kind":"scalar","type":"String"},{"name":"customerPhone","kind":"scalar","type":"String"},{"name":"payment","kind":"object","type":"Payments","relationName":"OrdersToPayments"},{"name":"shipping","kind":"object","type":"Shippings","relationName":"OrdersToShippings"},{"name":"status","kind":"enum","type":"OrderStatus"},{"name":"subtotal","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"shippingCost","kind":"scalar","type":"Decimal"},{"name":"taxAmount","kind":"scalar","type":"Decimal"},{"name":"totalAmount","kind":"scalar","type":"Decimal"},{"name":"customerNote","kind":"scalar","type":"String"},{"name":"adminNote","kind":"scalar","type":"String"},{"name":"confirmedAt","kind":"scalar","type":"DateTime"},{"name":"cancelledAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"OrdersToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToOrders"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"OrdersToRefunds"},{"name":"shippingAddress","kind":"object","type":"OrderAddresses","relationName":"OrderAddressesToOrders"},{"name":"items","kind":"object","type":"OrderItems","relationName":"OrderItemsToOrders"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrdersToStockManagements"}],"dbName":null,"schema":null},"OrderAddresses":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"phone","kind":"scalar","type":"String"},{"name":"addressLine","kind":"scalar","type":"String"},{"name":"city","kind":"scalar","type":"String"},{"name":"district","kind":"scalar","type":"String"},{"name":"postalCode","kind":"scalar","type":"String"},{"name":"country","kind":"scalar","type":"String"},{"name":"landmark","kind":"scalar","type":"String"},{"name":"deliveryInstructions","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderAddressesToOrders"}],"dbName":null,"schema":null},"OrderItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"variantId","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categories","kind":"scalar","type":"String"},{"name":"productName","kind":"scalar","type":"String"},{"name":"productSlug","kind":"scalar","type":"String"},{"name":"productImage","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"variantName","kind":"scalar","type":"String"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"unitPrice","kind":"scalar","type":"Decimal"},{"name":"discountAmount","kind":"scalar","type":"Decimal"},{"name":"totalPrice","kind":"scalar","type":"Decimal"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrderItemsToOrders"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"OrderItemsToProductVariants"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"OrderItemsToStockManagements"}],"dbName":null,"schema":null},"PasswordReset":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"tokenHash","kind":"scalar","type":"String"},{"name":"expiresAt","kind":"scalar","type":"DateTime"},{"name":"usedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"PasswordResetToUsers"}],"dbName":null,"schema":null},"Payments":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"method","kind":"enum","type":"PaymentMethod"},{"name":"status","kind":"enum","type":"PaymentStatus"},{"name":"description","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"gatewayInfo","kind":"scalar","type":"Json"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToPayments"},{"name":"refunds","kind":"object","type":"Refunds","relationName":"PaymentsToRefunds"}],"dbName":null,"schema":null},"Products":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"brandId","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"slug","kind":"scalar","type":"String"},{"name":"shortDescription","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"image","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductStatus"},{"name":"isFeatured","kind":"scalar","type":"Boolean"},{"name":"isNewArrival","kind":"scalar","type":"Boolean"},{"name":"isBestSeller","kind":"scalar","type":"Boolean"},{"name":"metaTitle","kind":"scalar","type":"String"},{"name":"metaDescription","kind":"scalar","type":"String"},{"name":"publishedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"ProductsToSizeCharts"},{"name":"brand","kind":"object","type":"Brands","relationName":"BrandsToProducts"},{"name":"gallery","kind":"object","type":"ProductImages","relationName":"ProductImagesToProducts"},{"name":"variant","kind":"object","type":"ProductVariants","relationName":"ProductVariantsToProducts"},{"name":"review","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToProducts"},{"name":"wishlistItems","kind":"object","type":"WishlistItems","relationName":"ProductsToWishlistItems"},{"name":"categoryProducts","kind":"object","type":"CategoryProducts","relationName":"CategoryProductsToProducts"}],"dbName":null,"schema":null},"ProductImages":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"url","kind":"scalar","type":"String"},{"name":"alt","kind":"scalar","type":"String"},{"name":"logo","kind":"scalar","type":"String"},{"name":"isPrimary","kind":"scalar","type":"Boolean"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductImagesToProducts"}],"dbName":null,"schema":null},"ProductReviews":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"title","kind":"scalar","type":"String"},{"name":"comment","kind":"scalar","type":"String"},{"name":"isVerifiedPurchase","kind":"scalar","type":"Boolean"},{"name":"status","kind":"enum","type":"ProductReviewStatus"},{"name":"helpfulContent","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductReviewsToProducts"},{"name":"user","kind":"object","type":"Users","relationName":"ProductReviewsToUsers"}],"dbName":null,"schema":null},"ProductVariants":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"sku","kind":"scalar","type":"String"},{"name":"barcode","kind":"scalar","type":"String"},{"name":"color","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"colorCode","kind":"scalar","type":"String"},{"name":"price","kind":"scalar","type":"Decimal"},{"name":"salePrice","kind":"scalar","type":"Decimal"},{"name":"stock","kind":"scalar","type":"Int"},{"name":"reservedStock","kind":"scalar","type":"Int"},{"name":"lowStockThreshold","kind":"scalar","type":"Int"},{"name":"image","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ProductVariantStatus"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"product","kind":"object","type":"Products","relationName":"ProductVariantsToProducts"},{"name":"inventories","kind":"object","type":"Inventories","relationName":"InventoriesToProductVariants"},{"name":"cartItems","kind":"object","type":"CartItems","relationName":"CartItemsToProductVariants"},{"name":"orderItems","kind":"object","type":"OrderItems","relationName":"OrderItemsToProductVariants"}],"dbName":null,"schema":null},"Refunds":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"paymentId","kind":"scalar","type":"String"},{"name":"refundNumber","kind":"scalar","type":"String"},{"name":"amount","kind":"scalar","type":"Decimal"},{"name":"currency","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"RefundStatus"},{"name":"gatewayRefundId","kind":"scalar","type":"String"},{"name":"transactionReference","kind":"scalar","type":"String"},{"name":"processedBy","kind":"scalar","type":"String"},{"name":"processedAt","kind":"scalar","type":"DateTime"},{"name":"completedAt","kind":"scalar","type":"DateTime"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToRefunds"},{"name":"payment","kind":"object","type":"Payments","relationName":"PaymentsToRefunds"}],"dbName":null,"schema":null},"Shippings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"courierName","kind":"scalar","type":"String"},{"name":"courierService","kind":"scalar","type":"String"},{"name":"trackingNumber","kind":"scalar","type":"String"},{"name":"consignmentId","kind":"scalar","type":"String"},{"name":"status","kind":"enum","type":"ShippingStatus"},{"name":"estimatedDelivery","kind":"scalar","type":"DateTime"},{"name":"shippingAt","kind":"scalar","type":"DateTime"},{"name":"deliveredAt","kind":"scalar","type":"DateTime"},{"name":"trackingUrl","kind":"scalar","type":"String"},{"name":"deliveryNote","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToShippings"}],"dbName":null,"schema":null},"SiteSettings":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"key","kind":"scalar","type":"String"},{"name":"value","kind":"scalar","type":"Json"},{"name":"group","kind":"scalar","type":"String"},{"name":"label","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"isPublic","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeCharts":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"description","kind":"scalar","type":"String"},{"name":"categoryId","kind":"scalar","type":"String"},{"name":"unit","kind":"enum","type":"MeasurementUnit"},{"name":"isActive","kind":"scalar","type":"Boolean"},{"name":"category","kind":"object","type":"Categories","relationName":"CategoriesToSizeCharts"},{"name":"measurements","kind":"object","type":"SizeChartMeasurements","relationName":"SizeChartMeasurementsToSizeCharts"},{"name":"products","kind":"object","type":"Products","relationName":"ProductsToSizeCharts"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"}],"dbName":null,"schema":null},"SizeChartMeasurements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"sizeChartId","kind":"scalar","type":"String"},{"name":"size","kind":"scalar","type":"String"},{"name":"measurements","kind":"scalar","type":"Json"},{"name":"sortOrder","kind":"scalar","type":"Int"},{"name":"sizeChart","kind":"object","type":"SizeCharts","relationName":"SizeChartMeasurementsToSizeCharts"}],"dbName":null,"schema":null},"StockManagements":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"inventoryId","kind":"scalar","type":"String"},{"name":"orderId","kind":"scalar","type":"String"},{"name":"orderItemId","kind":"scalar","type":"String"},{"name":"performedById","kind":"scalar","type":"String"},{"name":"type","kind":"enum","type":"StockManagementType"},{"name":"quantity","kind":"scalar","type":"Int"},{"name":"stockBefore","kind":"scalar","type":"Int"},{"name":"stockAfter","kind":"scalar","type":"Int"},{"name":"note","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"inventory","kind":"object","type":"Inventories","relationName":"InventoriesToStockManagements"},{"name":"order","kind":"object","type":"Orders","relationName":"OrdersToStockManagements"},{"name":"orderItem","kind":"object","type":"OrderItems","relationName":"OrderItemsToStockManagements"},{"name":"performedBy","kind":"object","type":"Users","relationName":"StockManagementsToUsers"}],"dbName":null,"schema":null},"Users":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"name","kind":"scalar","type":"String"},{"name":"password","kind":"scalar","type":"String"},{"name":"googleId","kind":"scalar","type":"String"},{"name":"dateOfBirth","kind":"scalar","type":"DateTime"},{"name":"phone","kind":"scalar","type":"String"},{"name":"image","kind":"scalar","type":"String"},{"name":"imagePublicId","kind":"scalar","type":"String"},{"name":"role","kind":"enum","type":"UserRoles"},{"name":"status","kind":"enum","type":"UserStatus"},{"name":"emailVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"phoneVerifiedAt","kind":"scalar","type":"DateTime"},{"name":"lastLoggedInAt","kind":"scalar","type":"DateTime"},{"name":"isDeleted","kind":"scalar","type":"Boolean"},{"name":"tokenVersion","kind":"scalar","type":"Int"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"carts","kind":"object","type":"Carts","relationName":"CartsToUsers"},{"name":"wishlists","kind":"object","type":"Wishlists","relationName":"UsersToWishlists"},{"name":"addresses","kind":"object","type":"Addresses","relationName":"AddressesToUsers"},{"name":"contactMessages","kind":"object","type":"ContactMessages","relationName":"ContactMessagesToUsers"},{"name":"couponUsages","kind":"object","type":"CouponUsages","relationName":"CouponUsagesToUsers"},{"name":"stockManagements","kind":"object","type":"StockManagements","relationName":"StockManagementsToUsers"},{"name":"productReviews","kind":"object","type":"ProductReviews","relationName":"ProductReviewsToUsers"},{"name":"notifications","kind":"object","type":"Notifications","relationName":"NotificationsToUsers"},{"name":"orders","kind":"object","type":"Orders","relationName":"OrdersToUsers"},{"name":"passwordReset","kind":"object","type":"PasswordReset","relationName":"PasswordResetToUsers"},{"name":"categories","kind":"object","type":"Categories","relationName":"CategoriesToUsers"}],"dbName":null,"schema":null},"Wishlists":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"userId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"user","kind":"object","type":"Users","relationName":"UsersToWishlists"},{"name":"items","kind":"object","type":"WishlistItems","relationName":"WishlistItemsToWishlists"}],"dbName":null,"schema":null},"WishlistItems":{"fields":[{"name":"id","kind":"scalar","type":"String"},{"name":"wishlistId","kind":"scalar","type":"String"},{"name":"productId","kind":"scalar","type":"String"},{"name":"createdAt","kind":"scalar","type":"DateTime"},{"name":"updatedAt","kind":"scalar","type":"DateTime"},{"name":"wishlist","kind":"object","type":"Wishlists","relationName":"WishlistItemsToWishlists"},{"name":"product","kind":"object","type":"Products","relationName":"ProductsToWishlistItems"}],"dbName":null,"schema":null}},"enums":{},"types":{}}');
config2.parameterizationSchema = {
  strings: JSON.parse('["where","user","orderBy","cursor","cart","createdBy","parent","children","category","product","categoryProduct","sizeChart","_count","measurements","products","brand","gallery","variant","review","items","wishlist","wishlistItems","categoryProducts","inventory","order","payment","refunds","shipping","usages","coupon","couponUsages","shippingAddress","stockManagements","orderItem","performedBy","stocks","inventories","cartItems","orderItems","carts","wishlists","addresses","contactMessages","productReviews","notifications","orders","passwordReset","categories","Addresses.findUnique","Addresses.findUniqueOrThrow","Addresses.findFirst","Addresses.findFirstOrThrow","Addresses.findMany","data","Addresses.createOne","Addresses.createMany","Addresses.createManyAndReturn","Addresses.updateOne","Addresses.updateMany","Addresses.updateManyAndReturn","create","update","Addresses.upsertOne","Addresses.deleteOne","Addresses.deleteMany","having","_min","_max","Addresses.groupBy","Addresses.aggregate","Banners.findUnique","Banners.findUniqueOrThrow","Banners.findFirst","Banners.findFirstOrThrow","Banners.findMany","Banners.createOne","Banners.createMany","Banners.createManyAndReturn","Banners.updateOne","Banners.updateMany","Banners.updateManyAndReturn","Banners.upsertOne","Banners.deleteOne","Banners.deleteMany","_avg","_sum","Banners.groupBy","Banners.aggregate","Brands.findUnique","Brands.findUniqueOrThrow","Brands.findFirst","Brands.findFirstOrThrow","Brands.findMany","Brands.createOne","Brands.createMany","Brands.createManyAndReturn","Brands.updateOne","Brands.updateMany","Brands.updateManyAndReturn","Brands.upsertOne","Brands.deleteOne","Brands.deleteMany","Brands.groupBy","Brands.aggregate","Carts.findUnique","Carts.findUniqueOrThrow","Carts.findFirst","Carts.findFirstOrThrow","Carts.findMany","Carts.createOne","Carts.createMany","Carts.createManyAndReturn","Carts.updateOne","Carts.updateMany","Carts.updateManyAndReturn","Carts.upsertOne","Carts.deleteOne","Carts.deleteMany","Carts.groupBy","Carts.aggregate","CartItems.findUnique","CartItems.findUniqueOrThrow","CartItems.findFirst","CartItems.findFirstOrThrow","CartItems.findMany","CartItems.createOne","CartItems.createMany","CartItems.createManyAndReturn","CartItems.updateOne","CartItems.updateMany","CartItems.updateManyAndReturn","CartItems.upsertOne","CartItems.deleteOne","CartItems.deleteMany","CartItems.groupBy","CartItems.aggregate","Categories.findUnique","Categories.findUniqueOrThrow","Categories.findFirst","Categories.findFirstOrThrow","Categories.findMany","Categories.createOne","Categories.createMany","Categories.createManyAndReturn","Categories.updateOne","Categories.updateMany","Categories.updateManyAndReturn","Categories.upsertOne","Categories.deleteOne","Categories.deleteMany","Categories.groupBy","Categories.aggregate","CategoryProducts.findUnique","CategoryProducts.findUniqueOrThrow","CategoryProducts.findFirst","CategoryProducts.findFirstOrThrow","CategoryProducts.findMany","CategoryProducts.createOne","CategoryProducts.createMany","CategoryProducts.createManyAndReturn","CategoryProducts.updateOne","CategoryProducts.updateMany","CategoryProducts.updateManyAndReturn","CategoryProducts.upsertOne","CategoryProducts.deleteOne","CategoryProducts.deleteMany","CategoryProducts.groupBy","CategoryProducts.aggregate","ContactMessages.findUnique","ContactMessages.findUniqueOrThrow","ContactMessages.findFirst","ContactMessages.findFirstOrThrow","ContactMessages.findMany","ContactMessages.createOne","ContactMessages.createMany","ContactMessages.createManyAndReturn","ContactMessages.updateOne","ContactMessages.updateMany","ContactMessages.updateManyAndReturn","ContactMessages.upsertOne","ContactMessages.deleteOne","ContactMessages.deleteMany","ContactMessages.groupBy","ContactMessages.aggregate","Coupons.findUnique","Coupons.findUniqueOrThrow","Coupons.findFirst","Coupons.findFirstOrThrow","Coupons.findMany","Coupons.createOne","Coupons.createMany","Coupons.createManyAndReturn","Coupons.updateOne","Coupons.updateMany","Coupons.updateManyAndReturn","Coupons.upsertOne","Coupons.deleteOne","Coupons.deleteMany","Coupons.groupBy","Coupons.aggregate","CouponUsages.findUnique","CouponUsages.findUniqueOrThrow","CouponUsages.findFirst","CouponUsages.findFirstOrThrow","CouponUsages.findMany","CouponUsages.createOne","CouponUsages.createMany","CouponUsages.createManyAndReturn","CouponUsages.updateOne","CouponUsages.updateMany","CouponUsages.updateManyAndReturn","CouponUsages.upsertOne","CouponUsages.deleteOne","CouponUsages.deleteMany","CouponUsages.groupBy","CouponUsages.aggregate","Faqs.findUnique","Faqs.findUniqueOrThrow","Faqs.findFirst","Faqs.findFirstOrThrow","Faqs.findMany","Faqs.createOne","Faqs.createMany","Faqs.createManyAndReturn","Faqs.updateOne","Faqs.updateMany","Faqs.updateManyAndReturn","Faqs.upsertOne","Faqs.deleteOne","Faqs.deleteMany","Faqs.groupBy","Faqs.aggregate","Inventories.findUnique","Inventories.findUniqueOrThrow","Inventories.findFirst","Inventories.findFirstOrThrow","Inventories.findMany","Inventories.createOne","Inventories.createMany","Inventories.createManyAndReturn","Inventories.updateOne","Inventories.updateMany","Inventories.updateManyAndReturn","Inventories.upsertOne","Inventories.deleteOne","Inventories.deleteMany","Inventories.groupBy","Inventories.aggregate","Notifications.findUnique","Notifications.findUniqueOrThrow","Notifications.findFirst","Notifications.findFirstOrThrow","Notifications.findMany","Notifications.createOne","Notifications.createMany","Notifications.createManyAndReturn","Notifications.updateOne","Notifications.updateMany","Notifications.updateManyAndReturn","Notifications.upsertOne","Notifications.deleteOne","Notifications.deleteMany","Notifications.groupBy","Notifications.aggregate","Orders.findUnique","Orders.findUniqueOrThrow","Orders.findFirst","Orders.findFirstOrThrow","Orders.findMany","Orders.createOne","Orders.createMany","Orders.createManyAndReturn","Orders.updateOne","Orders.updateMany","Orders.updateManyAndReturn","Orders.upsertOne","Orders.deleteOne","Orders.deleteMany","Orders.groupBy","Orders.aggregate","OrderAddresses.findUnique","OrderAddresses.findUniqueOrThrow","OrderAddresses.findFirst","OrderAddresses.findFirstOrThrow","OrderAddresses.findMany","OrderAddresses.createOne","OrderAddresses.createMany","OrderAddresses.createManyAndReturn","OrderAddresses.updateOne","OrderAddresses.updateMany","OrderAddresses.updateManyAndReturn","OrderAddresses.upsertOne","OrderAddresses.deleteOne","OrderAddresses.deleteMany","OrderAddresses.groupBy","OrderAddresses.aggregate","OrderItems.findUnique","OrderItems.findUniqueOrThrow","OrderItems.findFirst","OrderItems.findFirstOrThrow","OrderItems.findMany","OrderItems.createOne","OrderItems.createMany","OrderItems.createManyAndReturn","OrderItems.updateOne","OrderItems.updateMany","OrderItems.updateManyAndReturn","OrderItems.upsertOne","OrderItems.deleteOne","OrderItems.deleteMany","OrderItems.groupBy","OrderItems.aggregate","PasswordReset.findUnique","PasswordReset.findUniqueOrThrow","PasswordReset.findFirst","PasswordReset.findFirstOrThrow","PasswordReset.findMany","PasswordReset.createOne","PasswordReset.createMany","PasswordReset.createManyAndReturn","PasswordReset.updateOne","PasswordReset.updateMany","PasswordReset.updateManyAndReturn","PasswordReset.upsertOne","PasswordReset.deleteOne","PasswordReset.deleteMany","PasswordReset.groupBy","PasswordReset.aggregate","Payments.findUnique","Payments.findUniqueOrThrow","Payments.findFirst","Payments.findFirstOrThrow","Payments.findMany","Payments.createOne","Payments.createMany","Payments.createManyAndReturn","Payments.updateOne","Payments.updateMany","Payments.updateManyAndReturn","Payments.upsertOne","Payments.deleteOne","Payments.deleteMany","Payments.groupBy","Payments.aggregate","Products.findUnique","Products.findUniqueOrThrow","Products.findFirst","Products.findFirstOrThrow","Products.findMany","Products.createOne","Products.createMany","Products.createManyAndReturn","Products.updateOne","Products.updateMany","Products.updateManyAndReturn","Products.upsertOne","Products.deleteOne","Products.deleteMany","Products.groupBy","Products.aggregate","ProductImages.findUnique","ProductImages.findUniqueOrThrow","ProductImages.findFirst","ProductImages.findFirstOrThrow","ProductImages.findMany","ProductImages.createOne","ProductImages.createMany","ProductImages.createManyAndReturn","ProductImages.updateOne","ProductImages.updateMany","ProductImages.updateManyAndReturn","ProductImages.upsertOne","ProductImages.deleteOne","ProductImages.deleteMany","ProductImages.groupBy","ProductImages.aggregate","ProductReviews.findUnique","ProductReviews.findUniqueOrThrow","ProductReviews.findFirst","ProductReviews.findFirstOrThrow","ProductReviews.findMany","ProductReviews.createOne","ProductReviews.createMany","ProductReviews.createManyAndReturn","ProductReviews.updateOne","ProductReviews.updateMany","ProductReviews.updateManyAndReturn","ProductReviews.upsertOne","ProductReviews.deleteOne","ProductReviews.deleteMany","ProductReviews.groupBy","ProductReviews.aggregate","ProductVariants.findUnique","ProductVariants.findUniqueOrThrow","ProductVariants.findFirst","ProductVariants.findFirstOrThrow","ProductVariants.findMany","ProductVariants.createOne","ProductVariants.createMany","ProductVariants.createManyAndReturn","ProductVariants.updateOne","ProductVariants.updateMany","ProductVariants.updateManyAndReturn","ProductVariants.upsertOne","ProductVariants.deleteOne","ProductVariants.deleteMany","ProductVariants.groupBy","ProductVariants.aggregate","Refunds.findUnique","Refunds.findUniqueOrThrow","Refunds.findFirst","Refunds.findFirstOrThrow","Refunds.findMany","Refunds.createOne","Refunds.createMany","Refunds.createManyAndReturn","Refunds.updateOne","Refunds.updateMany","Refunds.updateManyAndReturn","Refunds.upsertOne","Refunds.deleteOne","Refunds.deleteMany","Refunds.groupBy","Refunds.aggregate","Shippings.findUnique","Shippings.findUniqueOrThrow","Shippings.findFirst","Shippings.findFirstOrThrow","Shippings.findMany","Shippings.createOne","Shippings.createMany","Shippings.createManyAndReturn","Shippings.updateOne","Shippings.updateMany","Shippings.updateManyAndReturn","Shippings.upsertOne","Shippings.deleteOne","Shippings.deleteMany","Shippings.groupBy","Shippings.aggregate","SiteSettings.findUnique","SiteSettings.findUniqueOrThrow","SiteSettings.findFirst","SiteSettings.findFirstOrThrow","SiteSettings.findMany","SiteSettings.createOne","SiteSettings.createMany","SiteSettings.createManyAndReturn","SiteSettings.updateOne","SiteSettings.updateMany","SiteSettings.updateManyAndReturn","SiteSettings.upsertOne","SiteSettings.deleteOne","SiteSettings.deleteMany","SiteSettings.groupBy","SiteSettings.aggregate","SizeCharts.findUnique","SizeCharts.findUniqueOrThrow","SizeCharts.findFirst","SizeCharts.findFirstOrThrow","SizeCharts.findMany","SizeCharts.createOne","SizeCharts.createMany","SizeCharts.createManyAndReturn","SizeCharts.updateOne","SizeCharts.updateMany","SizeCharts.updateManyAndReturn","SizeCharts.upsertOne","SizeCharts.deleteOne","SizeCharts.deleteMany","SizeCharts.groupBy","SizeCharts.aggregate","SizeChartMeasurements.findUnique","SizeChartMeasurements.findUniqueOrThrow","SizeChartMeasurements.findFirst","SizeChartMeasurements.findFirstOrThrow","SizeChartMeasurements.findMany","SizeChartMeasurements.createOne","SizeChartMeasurements.createMany","SizeChartMeasurements.createManyAndReturn","SizeChartMeasurements.updateOne","SizeChartMeasurements.updateMany","SizeChartMeasurements.updateManyAndReturn","SizeChartMeasurements.upsertOne","SizeChartMeasurements.deleteOne","SizeChartMeasurements.deleteMany","SizeChartMeasurements.groupBy","SizeChartMeasurements.aggregate","StockManagements.findUnique","StockManagements.findUniqueOrThrow","StockManagements.findFirst","StockManagements.findFirstOrThrow","StockManagements.findMany","StockManagements.createOne","StockManagements.createMany","StockManagements.createManyAndReturn","StockManagements.updateOne","StockManagements.updateMany","StockManagements.updateManyAndReturn","StockManagements.upsertOne","StockManagements.deleteOne","StockManagements.deleteMany","StockManagements.groupBy","StockManagements.aggregate","Users.findUnique","Users.findUniqueOrThrow","Users.findFirst","Users.findFirstOrThrow","Users.findMany","Users.createOne","Users.createMany","Users.createManyAndReturn","Users.updateOne","Users.updateMany","Users.updateManyAndReturn","Users.upsertOne","Users.deleteOne","Users.deleteMany","Users.groupBy","Users.aggregate","Wishlists.findUnique","Wishlists.findUniqueOrThrow","Wishlists.findFirst","Wishlists.findFirstOrThrow","Wishlists.findMany","Wishlists.createOne","Wishlists.createMany","Wishlists.createManyAndReturn","Wishlists.updateOne","Wishlists.updateMany","Wishlists.updateManyAndReturn","Wishlists.upsertOne","Wishlists.deleteOne","Wishlists.deleteMany","Wishlists.groupBy","Wishlists.aggregate","WishlistItems.findUnique","WishlistItems.findUniqueOrThrow","WishlistItems.findFirst","WishlistItems.findFirstOrThrow","WishlistItems.findMany","WishlistItems.createOne","WishlistItems.createMany","WishlistItems.createManyAndReturn","WishlistItems.updateOne","WishlistItems.updateMany","WishlistItems.updateManyAndReturn","WishlistItems.upsertOne","WishlistItems.deleteOne","WishlistItems.deleteMany","WishlistItems.groupBy","WishlistItems.aggregate","AND","OR","NOT","id","wishlistId","productId","createdAt","updatedAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","userId","every","some","none","email","name","password","googleId","dateOfBirth","phone","image","imagePublicId","UserRoles","role","UserStatus","status","emailVerifiedAt","phoneVerifiedAt","lastLoggedInAt","isDeleted","tokenVersion","inventoryId","orderId","orderItemId","performedById","StockManagementType","type","quantity","stockBefore","stockAfter","note","sizeChartId","size","sortOrder","string_contains","string_starts_with","string_ends_with","array_starts_with","array_ends_with","array_contains","description","categoryId","MeasurementUnit","unit","isActive","key","value","group","label","isPublic","courierName","courierService","trackingNumber","consignmentId","ShippingStatus","estimatedDelivery","shippingAt","deliveredAt","trackingUrl","deliveryNote","paymentId","refundNumber","amount","currency","RefundStatus","gatewayRefundId","transactionReference","processedBy","processedAt","completedAt","sku","barcode","color","colorCode","price","salePrice","stock","reservedStock","lowStockThreshold","ProductVariantStatus","rating","title","comment","isVerifiedPurchase","ProductReviewStatus","helpfulContent","url","alt","logo","isPrimary","brandId","slug","shortDescription","ProductStatus","isFeatured","isNewArrival","isBestSeller","metaTitle","metaDescription","publishedAt","PaymentMethod","method","PaymentStatus","gatewayInfo","tokenHash","expiresAt","usedAt","variantId","productName","productSlug","productImage","variantName","unitPrice","discountAmount","totalPrice","addressLine","city","district","postalCode","country","landmark","deliveryInstructions","orderNumber","customerName","customerEmail","customerPhone","OrderStatus","subtotal","shippingCost","taxAmount","totalAmount","customerNote","adminNote","confirmedAt","cancelledAt","message","NotificationType","NotificationPriority","priority","NotificationChannels","channel","accountUrl","metaData","isRead","readAt","sentAt","failedAt","failureReason","quantityOnHand","quantityReserved","reOrderLevel","question","answer","displayOrder","FaqStatus","couponId","couponCode","code","CouponType","maxDiscount","minOrderAmount","usageLimit","usagePerUser","usedCount","startsAt","firstOrderOnly","CouponStatus","subject","ContactMessageCategory","ContactMessageStatus","repliedAt","creatorId","parentId","CategoryStatus","cartId","logoPublicId","banner","bannerPublicId","website","BrandStatus","subtitle","mobileImage","buttonText","buttonLink","BannerPosition","position","endsAt","BannerStatus","altText","AddressType","addressType","isDefaultBilling","isDefaultShipping","couponId_userId_orderId","wishlistId_productId","userId_productId","sizeChartId_size","cartId_variantId","is","isNot","connectOrCreate","upsert","createMany","set","disconnect","delete","connect","updateMany","deleteMany","increment","decrement","multiply","divide"]'),
  graph: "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_BQAA2AgAIAMAAAAbACACAAAcADADAAAdACAdCwAA0wgAIA8AANQIACAQAADVCAAgEQAA1ggAIBIAAJEHACAVAADsBgAgFgAA1wgAIKgEAADRCAAwqQQAAB8AEKoEAADRCAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHFBAEAhAcAIcoEAADSCJkFItoEAQC1CAAh4wQBAIQHACGFBRAA_gcAIYYFEAD-BwAhlQUBALUIACGWBQEAhAcAIZcFAQCEBwAhmQUgAIkHACGaBSAAiQcAIZsFIACJBwAhnAUBAIUHACGdBQEAhQcAIZ4FQACGBwAhDgsAAKsOACAPAACsDgAgEAAArQ4AIBEAAK4OACASAADkDAAgFQAAhAkAIBYAAK8OACDaBAAAhQkAIIUFAACFCQAghgUAAIUJACCVBQAAhQkAIJwFAACFCQAgnQUAAIUJACCeBQAAhQkAIB0LAADTCAAgDwAA1AgAIBAAANUIACARAADWCAAgEgAAkQcAIBUAAOwGACAWAADXCAAgqAQAANEIADCpBAAAHwAQqgQAANEIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIQHACHKBAAA0giZBSLaBAEAtQgAIeMEAQCEBwAhhQUQAP4HACGGBRAA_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_BQEAhQcAIcAFQACGBwAhwQVAAIYHACEBAAAARwAgDxgAALEHACAaAADXBwAgqAQAANQHADCpBAAASQAQqgQAANQHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHKBAAA1geiBSLRBAEAqAcAIeMEAQCFBwAh-QQQALoHACH6BAEAhAcAIaAFAADVB6AFIqIFAACpBwAgAQAAAEkAIBQYAACxBwAgGQAAvAcAIKgEAAC5BwAwqQQAAEsAEKoEAAC5BwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhygQAALsH_AQi0QQBAKgHACHjBAEAhQcAIfcEAQCoBwAh-AQBAIQHACH5BBAAugcAIfoEAQCEBwAh_AQBAIUHACH9BAEAhQcAIf4EAQCEBwAh_wRAAIYHACGABUAAhgcAIQEAAABLACASGAAAsQcAIKgEAACvBwAwqQQAAE0AEKoEAACvBwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhygQAALAH8gQi0QQBAKgHACHtBAEAhQcAIe4EAQCFBwAh7wQBAIUHACHwBAEAhQcAIfIEQACGBwAh8wRAAIYHACH0BEAAhgcAIfUEAQCFBwAh9gQBAIUHACEBAAAATQAgDwEAAOsGACAYAACxBwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHRBAEAqAcAIaUFQADqBgAhrAUQALoHACHWBQEAqAcAIdcFAQCEBwAhAQAAAE8AIAMBAACDCQAgGAAAgg0AIB0AAKcOACAQAQAA6wYAIBgAALEHACAdAADACAAgqAQAAL8IADCpBAAATwAQqgQAAL8IADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIbsEAQCoBwAh0QQBAAAAAaUFQADqBgAhrAUQALoHACHWBQEAqAcAIdcFAQCEBwAh_AUAAL4IACADAAAATwAgAgAAUQAwAwAAUgAgAQAAAE8AIAEAAABLACARGAAAsQcAIKgEAADbBwAwqQQAAFYAEKoEAADbBwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHEBAEAhAcAIdEEAQCoBwAhrgUBAIQHACGvBQEAhAcAIbAFAQCEBwAhsQUBAIQHACGyBQEAhAcAIbMFAQCEBwAhtAUBAIUHACEBAAAAVgAgFhEAAO0HACAYAACxBwAgIAAAkAcAIC8BAIQHACGoBAAAvQgAMKkEAABYABCqBAAAvQgAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIdEEAQCoBwAh1gQCAOwHACHjBAEAhQcAIYEFAQCEBwAhpgUBAKgHACGnBQEAhAcAIagFAQCEBwAhqQUBAIQHACGqBQEAhAcAIasFEAC6BwAhrAUQALoHACGtBRAAugcAIQQRAADNDQAgGAAAgg0AICAAAOMMACDjBAAAhQkAIBYRAADtBwAgGAAAsQcAICAAAJAHACAvAQCEBwAhqAQAAL0IADCpBAAAWAAQqgQAAL0IADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIdEEAQCoBwAh1gQCAOwHACHjBAEAhQcAIYEFAQCEBwAhpgUBAKgHACGnBQEAhAcAIagFAQCEBwAhqQUBAIQHACGqBQEAhAcAIasFEAC6BwAhrAUQALoHACGtBRAAugcAIQMAAABYACACAABZADADAABaACADAAAAQwAgAgAARAAwAwAARQAgAQAAAEMAIAMAAABDACACAABEADADAABFACABAAAAWAAgAQAAAEMAIAEAAABYACABAAAAQwAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAABYACACAABZADADAABaACABAAAABQAgAQAAAFgAIAEAAAAFACAJAQAA6wYAIBMAAOwGACCoBAAA6QYAMKkEAABoABCqBAAA6QYAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCoBwAhAQAAAGgAIBQBAADrBgAgqAQAALoIADCpBAAAagAQqgQAALoIADCrBAEAqAcAIa4EQACGBwAhrwRAAIYHACG7BAEAqAcAIcAEAQCEBwAhxAQBAIQHACGuBQEAhAcAIa8FAQCEBwAhsAUBAIQHACGxBQEAhQcAIbIFAQCEBwAhswUBAIUHACG0BQEAhAcAIfkFAAC7CPkFIvoFIAC8CAAh-wUgALwIACEHAQAAgwkAIK4EAACFCQAgrwQAAIUJACCxBQAAhQkAILMFAACFCQAg-gUAAIUJACD7BQAAhQkAIAMAAABqACACAABrADADAAABACARAQAAuAgAIAgAALYI5AUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAtQgAIb8EAQCEBwAhwAQBAIQHACHEBAEAhQcAIcoEAAC3COUFIr8FAQCFBwAhwgUBAIQHACHiBQEAhAcAIeUFQACGBwAhBQEAAIMJACC7BAAAhQkAIMQEAACFCQAgvwUAAIUJACDlBQAAhQkAIBEBAAC4CAAgCAAAtgjkBSKoBAAAtAgAMKkEAABtABCqBAAAtAgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBALUIACG_BAEAhAcAIcAEAQCEBwAhxAQBAIUHACHKBAAAtwjlBSK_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-QUC-gUgAAAAAfsFIAAAAAEBNQAAkQEAMAE1AACRAQAwEQEAAKEOACCrBAEA6ggAIa4EQACMCQAhrwRAAIwJACG7BAEA6ggAIcAEAQDqCAAhxAQBAOoIACGuBQEA6ggAIa8FAQDqCAAhsAUBAOoIACGxBQEAiwkAIbIFAQDqCAAhswUBAIsJACG0BQEA6ggAIfkFAAC4DPkFIvoFIAC5DAAh-wUgALkMACECAAAAAQAgNQAAlAEAIBCrBAEA6ggAIa4EQACMCQAhrwRAAIwJACG7BAEA6ggAIcAEAQDqCAAhxAQBAOoIACGuBQEA6ggAIa8FAQDqCAAhsAUBAOoIACGxBQEAiwkAIbIFAQDqCAAhswUBAIsJACG0BQEA6ggAIfkFAAC4DPkFIvoFIAC5DAAh-wUgALkMACECAAAAagAgNQAAlgEAIAIAAABqACA1AACWAQAgAwAAAAEAIDwAAI8BACA9AACUAQAgAQAAAAEAIAEAAABqACAJDAAAng4AIEIAAKAOACBDAACfDgAgrgQAAIUJACCvBAAAhQkAILEFAACFCQAgswUAAIUJACD6BQAAhQkAIPsFAACFCQAgE6gEAAChCAAwqQQAAJ0BABCqBAAAoQgAMKsEAQDhBgAhrgRAAPAGACGvBEAA8AYAIbsEAQDhBgAhwAQBAO4GACHEBAEA7gYAIa4FAQDuBgAhrwUBAO4GACGwBQEA7gYAIbEFAQDvBgAhsgUBAO4GACGzBQEA7wYAIbQFAQDuBgAh-QUAAKII-QUi-gUgAKMIACH7BSAAowgAIQMAAABqACACAACcAQAwQQAAnQEAIAMAAABqACACAABrADADAAABACATqAQAAJ4IADCpBAAAowEAEKoEAACeCAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcoEAACgCPcFIuMEAQCFBwAhjAUBAIQHACHUBQIA7AcAId8FQACGBwAh7wUBAIUHACHwBQEAhQcAIfEFAQCFBwAh8gUBAIUHACH0BQAAnwj0BSL1BUAA6gYAIfcFAQCFBwAhAQAAAKABACABAAAAoAEAIBOoBAAAnggAMKkEAACjAQAQqgQAAJ4IADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcoEAACgCPcFIuMEAQCFBwAhjAUBAIQHACHUBQIA7AcAId8FQACGBwAh7wUBAIUHACHwBQEAhQcAIfEFAQCFBwAh8gUBAIUHACH0BQAAnwj0BSL1BUAA6gYAIfcFAQCFBwAhB-MEAACFCQAg3wUAAIUJACDvBQAAhQkAIPAFAACFCQAg8QUAAIUJACDyBQAAhQkAIPcFAACFCQAgAwAAAKMBACACAACkAQAwAwAAoAEAIAMAAACjAQAgAgAApAEAMAMAAKABACADAAAAowEAIAIAAKQBADADAACgAQAgEKsEAQAAAAGuBEAAAAABrwRAAAAAAcUEAQAAAAHKBAAAAPcFAuMEAQAAAAGMBQEAAAAB1AUCAAAAAd8FQAAAAAHvBQEAAAAB8AUBAAAAAfEFAQAAAAHyBQEAAAAB9AUAAAD0BQL1BUAAAAAB9wUBAAAAAQE1AACoAQAgEKsEAQAAAAGuBEAAAAABrwRAAAAAAcUEAQAAAAHKBAAAAPcFAuMEAQAAAAGMBQEAAAAB1AUCAAAAAd8FQAAAAAHvBQEAAAAB8AUBAAAAAfEFAQAAAAHyBQEAAAAB9AUAAAD0BQL1BUAAAAAB9wUBAAAAAQE1AACqAQAwATUAAKoBADAQqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhxQQBAOoIACHKBAAAnQ73BSLjBAEAiwkAIYwFAQDqCAAh1AUCAO4JACHfBUAAjAkAIe8FAQCLCQAh8AUBAIsJACHxBQEAiwkAIfIFAQCLCQAh9AUAAJwO9AUi9QVAAOsIACH3BQEAiwkAIQIAAACgAQAgNQAArQEAIBCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcoEAACdDvcFIuMEAQCLCQAhjAUBAOoIACHUBQIA7gkAId8FQACMCQAh7wUBAIsJACHwBQEAiwkAIfEFAQCLCQAh8gUBAIsJACH0BQAAnA70BSL1BUAA6wgAIfcFAQCLCQAhAgAAAKMBACA1AACvAQAgAgAAAKMBACA1AACvAQAgAwAAAKABACA8AACoAQAgPQAArQEAIAEAAACgAQAgAQAAAKMBACAMDAAAlw4AIEIAAJoOACBDAACZDgAgVAAAmA4AIFUAAJsOACDjBAAAhQkAIN8FAACFCQAg7wUAAIUJACDwBQAAhQkAIPEFAACFCQAg8gUAAIUJACD3BQAAhQkAIBOoBAAAlwgAMKkEAAC2AQAQqgQAAJcIADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHFBAEA7gYAIcoEAACZCPcFIuMEAQDvBgAhjAUBAO4GACHUBQIAmQcAId8FQADwBgAh7wUBAO8GACHwBQEA7wYAIfEFAQDvBgAh8gUBAO8GACH0BQAAmAj0BSL1BUAA4gYAIfcFAQDvBgAhAwAAAKMBACACAAC1AQAwQQAAtgEAIAMAAACjAQAgAgAApAEAMAMAAKABACAUDgAAlggAIKgEAACUCAAwqQQAACUAEKoEAACUCAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACHABAEAAAABygQAAJUI7wUi4wQBAIUHACGTBQEAhAcAIZYFAQAAAAGZBSAAiQcAIZwFAQCFBwAhnQUBAIUHACHUBQIA7AcAIeoFAQCEBwAh6wUBAIUHACHsBQEAhQcAIe0FAQCFBwAhAQAAALkBACABAAAAuQEAIAcOAACWDgAg4wQAAIUJACCcBQAAhQkAIJ0FAACFCQAg6wUAAIUJACDsBQAAhQkAIO0FAACFCQAgAwAAACUAIAIAALwBADADAAC5AQAgAwAAACUAIAIAALwBADADAAC5AQAgAwAAACUAIAIAALwBADADAAC5AQAgEQ4AAJUOACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABygQAAADvBQLjBAEAAAABkwUBAAAAAZYFAQAAAAGZBSAAAAABnAUBAAAAAZ0FAQAAAAHUBQIAAAAB6gUBAAAAAesFAQAAAAHsBQEAAAAB7QUBAAAAAQE1AADAAQAgEKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHKBAAAAO8FAuMEAQAAAAGTBQEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHqBQEAAAAB6wUBAAAAAewFAQAAAAHtBQEAAAABATUAAMIBADABNQAAwgEAMBEOAACLDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHKBAAAig7vBSLjBAEAiwkAIZMFAQDqCAAhlgUBAOoIACGZBSAAjwkAIZwFAQCLCQAhnQUBAIsJACHUBQIA7gkAIeoFAQDqCAAh6wUBAIsJACHsBQEAiwkAIe0FAQCLCQAhAgAAALkBACA1AADFAQAgEKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhygQAAIoO7wUi4wQBAIsJACGTBQEA6ggAIZYFAQDqCAAhmQUgAI8JACGcBQEAiwkAIZ0FAQCLCQAh1AUCAO4JACHqBQEA6ggAIesFAQCLCQAh7AUBAIsJACHtBQEAiwkAIQIAAAAlACA1AADHAQAgAgAAACUAIDUAAMcBACADAAAAuQEAIDwAAMABACA9AADFAQAgAQAAALkBACABAAAAJQAgCwwAAIUOACBCAACIDgAgQwAAhw4AIFQAAIYOACBVAACJDgAg4wQAAIUJACCcBQAAhQkAIJ0FAACFCQAg6wUAAIUJACDsBQAAhQkAIO0FAACFCQAgE6gEAACQCAAwqQQAAM4BABCqBAAAkAgAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcAEAQDuBgAhygQAAJEI7wUi4wQBAO8GACGTBQEA7gYAIZYFAQDuBgAhmQUgAPMGACGcBQEA7wYAIZ0FAQDvBgAh1AUCAJkHACHqBQEA7gYAIesFAQDvBgAh7AUBAO8GACHtBQEA7wYAIQMAAAAlACACAADNAQAwQQAAzgEAIAMAAAAlACACAAC8AQAwAwAAuQEAIAoBAADrBgAgEwAAjwgAIKgEAACOCAAwqQQAAAMAEKoEAACOCAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACG7BAEAAAABvQUQALoHACEBAAAA0QEAIAEAAADRAQAgAgEAAIMJACATAACEDgAgAwAAAAMAIAIAANQBADADAADRAQAgAwAAAAMAIAIAANQBADADAADRAQAgAwAAAAMAIAIAANQBADADAADRAQAgBwEAAIMOACATAADSDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAb0FEAAAAAEBNQAA2AEAIAWrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABvQUQAAAAAQE1AADaAQAwATUAANoBADAHAQAAgg4AIBMAAMYMACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIb0FEAD-CQAhAgAAANEBACA1AADdAQAgBasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhvQUQAP4JACECAAAAAwAgNQAA3wEAIAIAAAADACA1AADfAQAgAwAAANEBACA8AADYAQAgPQAA3QEAIAEAAADRAQAgAQAAAAMAIAUMAAD9DQAgQgAAgA4AIEMAAP8NACBUAAD-DQAgVQAAgQ4AIAioBAAAjQgAMKkEAADmAQAQqgQAAI0IADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACG7BAEA4QYAIb0FEACzBwAhAwAAAAMAIAIAAOUBADBBAADmAQAgAwAAAAMAIAIAANQBADADAADRAQAgAQAAAAcAIAEAAAAHACADAAAABQAgAgAABgAwAwAABwAgAwAAAAUAIAIAAAYAMAMAAAcAIAMAAAAFACACAAAGADADAAAHACAIBAAAtAoAIBEAANEMACCrBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAABpgUBAAAAAekFAQAAAAEBNQAA7gEAIAarBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAABpgUBAAAAAekFAQAAAAEBNQAA8AEAMAE1AADwAQAwCAQAALIKACARAADPDAAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh1gQCAO4JACGmBQEA6ggAIekFAQDqCAAhAgAAAAcAIDUAAPMBACAGqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh1gQCAO4JACGmBQEA6ggAIekFAQDqCAAhAgAAAAUAIDUAAPUBACACAAAABQAgNQAA9QEAIAMAAAAHACA8AADuAQAgPQAA8wEAIAEAAAAHACABAAAABQAgBQwAAPgNACBCAAD7DQAgQwAA-g0AIFQAAPkNACBVAAD8DQAgCagEAACMCAAwqQQAAPwBABCqBAAAjAgAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIdYEAgCZBwAhpgUBAOEGACHpBQEA4QYAIQMAAAAFACACAAD7AQAwQQAA_AEAIAMAAAAFACACAAAGADADAAAHACABAAAADwAgAQAAAA8AIAMAAAALACACAAAOADADAAAPACADAAAACwAgAgAADgAwAwAADwAgAwAAAAsAIAIAAA4AMAMAAA8AIBUFAACCCwAgBgAAhwsAIAcAAIMLACAKAACECwAgCwAAhQsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6QUCzgQgAAAAAeMEAQAAAAGWBQEAAAABmQUgAAAAAZwFAQAAAAGdBQEAAAAB1AUCAAAAAeYFAQAAAAHnBQEAAAABATUAAIQCACAQqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHGBAEAAAABygQAAADpBQLOBCAAAAAB4wQBAAAAAZYFAQAAAAGZBSAAAAABnAUBAAAAAZ0FAQAAAAHUBQIAAAAB5gUBAAAAAecFAQAAAAEBNQAAhgIAMAE1AACGAgAwAQAAAAsAIBUFAACACwAgBgAAqAkAIAcAAKkJACAKAACqCQAgCwAAqwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACHnBQEAiwkAIQIAAAAPACA1AACKAgAgEKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACHnBQEAiwkAIQIAAAALACA1AACMAgAgAgAAAAsAIDUAAIwCACABAAAACwAgAwAAAA8AIDwAAIQCACA9AACKAgAgAQAAAA8AIAEAAAALACANDAAA8w0AIEIAAPYNACBDAAD1DQAgVAAA9A0AIFUAAPcNACDFBAAAhQkAIMYEAACFCQAg4wQAAIUJACCWBQAAhQkAIJwFAACFCQAgnQUAAIUJACDUBQAAhQkAIOcFAACFCQAgE6gEAACICAAwqQQAAJQCABCqBAAAiAgAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcAEAQDuBgAhxQQBAO8GACHGBAEA7wYAIcoEAACJCOkFIs4EIADzBgAh4wQBAO8GACGWBQEA7wYAIZkFIADzBgAhnAUBAO8GACGdBQEA7wYAIdQFAgD0BgAh5gUBAOEGACHnBQEAlwcAIQMAAAALACACAACTAgAwQQAAlAIAIAMAAAALACACAAAOADADAAAPACABAAAAEwAgAQAAABMAIAMAAAARACACAAASADADAAATACADAAAAEQAgAgAAEgAwAwAAEwAgAwAAABEAIAIAABIAMAMAABMAIAUIAADaCQAgCQAA9woAIKsEAQAAAAGtBAEAAAAB5AQBAAAAAQE1AACcAgAgA6sEAQAAAAGtBAEAAAAB5AQBAAAAAQE1AACeAgAwATUAAJ4CADAFCAAA2AkAIAkAAPUKACCrBAEA6ggAIa0EAQDqCAAh5AQBAOoIACECAAAAEwAgNQAAoQIAIAOrBAEA6ggAIa0EAQDqCAAh5AQBAOoIACECAAAAEQAgNQAAowIAIAIAAAARACA1AACjAgAgAwAAABMAIDwAAJwCACA9AAChAgAgAQAAABMAIAEAAAARACADDAAA8A0AIEIAAPINACBDAADxDQAgBqgEAACHCAAwqQQAAKoCABCqBAAAhwgAMKsEAQDhBgAhrQQBAOEGACHkBAEA4QYAIQMAAAARACACAACpAgAwQQAAqgIAIAMAAAARACACAAASADADAAATACABAAAAbwAgAQAAAG8AIAMAAABtACACAABuADADAABvACADAAAAbQAgAgAAbgAwAwAAbwAgAwAAAG0AIAIAAG4AMAMAAG8AIA4BAADvDQAgCAAAAOQFAqsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAG_BAEAAAABwAQBAAAAAcQEAQAAAAHKBAAAAOUFAr8FAQAAAAHCBQEAAAAB4gUBAAAAAeUFQAAAAAEBNQAAsgIAIA0IAAAA5AUCqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAb8EAQAAAAHABAEAAAABxAQBAAAAAcoEAAAA5QUCvwUBAAAAAcIFAQAAAAHiBQEAAAAB5QVAAAAAAQE1AAC0AgAwATUAALQCADABAAAAcQAgDgEAAO4NACAIAACqDOQFIqsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQCLCQAhvwQBAOoIACHABAEA6ggAIcQEAQCLCQAhygQAAKsM5QUivwUBAIsJACHCBQEA6ggAIeIFAQDqCAAh5QVAAIwJACECAAAAbwAgNQAAuAIAIA0IAACqDOQFIqsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQCLCQAhvwQBAOoIACHABAEA6ggAIcQEAQCLCQAhygQAAKsM5QUivwUBAIsJACHCBQEA6ggAIeIFAQDqCAAh5QVAAIwJACECAAAAbQAgNQAAugIAIAIAAABtACA1AAC6AgAgAQAAAHEAIAMAAABvACA8AACyAgAgPQAAuAIAIAEAAABvACABAAAAbQAgBwwAAOsNACBCAADtDQAgQwAA7A0AILsEAACFCQAgxAQAAIUJACC_BQAAhQkAIOUFAACFCQAgEAgAAIEI5AUiqAQAAIAIADCpBAAAwgIAEKoEAACACAAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAJcHACG_BAEA7gYAIcAEAQDuBgAhxAQBAO8GACHKBAAAggjlBSK_BQEA7wYAIcIFAQDuBgAh4gUBAO4GACHlBUAA8AYAIQMAAABtACACAADBAgAwQQAAwgIAIAMAAABtACACAABuADADAABvACAVHAAAjwcAIKgEAAD8BwAwqQQAAMgCABCqBAAA_AcAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHKBAAA_wfiBSLVBAAA_QfaBSLjBAEAhQcAIekEEAC6BwAhpAVAAIYHACHYBQEAAAAB2gUQAP4HACHbBRAA_gcAIdwFAgCKBwAh3QUCAIoHACHeBQIAigcAId8FQACGBwAh4AUgAIkHACEBAAAAxQIAIAEAAADFAgAgFRwAAI8HACCoBAAA_AcAMKkEAADIAgAQqgQAAPwHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIcoEAAD_B-IFItUEAAD9B9oFIuMEAQCFBwAh6QQQALoHACGkBUAAhgcAIdgFAQCEBwAh2gUQAP4HACHbBRAA_gcAIdwFAgCKBwAh3QUCAIoHACHeBQIAigcAId8FQACGBwAh4AUgAIkHACEJHAAA4gwAIOMEAACFCQAgpAUAAIUJACDaBQAAhQkAINsFAACFCQAg3AUAAIUJACDdBQAAhQkAIN4FAACFCQAg3wUAAIUJACADAAAAyAIAIAIAAMkCADADAADFAgAgAwAAAMgCACACAADJAgAwAwAAxQIAIAMAAADIAgAgAgAAyQIAMAMAAMUCACASHAAA6g0AIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHKBAAAAOIFAtUEAAAA2gUC4wQBAAAAAekEEAAAAAGkBUAAAAAB2AUBAAAAAdoFEAAAAAHbBRAAAAAB3AUCAAAAAd0FAgAAAAHeBQIAAAAB3wVAAAAAAeAFIAAAAAEBNQAAzQIAIBGrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABygQAAADiBQLVBAAAANoFAuMEAQAAAAHpBBAAAAABpAVAAAAAAdgFAQAAAAHaBRAAAAAB2wUQAAAAAdwFAgAAAAHdBQIAAAAB3gUCAAAAAd8FQAAAAAHgBSAAAAABATUAAM8CADABNQAAzwIAMBIcAADgDQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHKBAAA3w3iBSLVBAAA3g3aBSLjBAEAiwkAIekEEAD-CQAhpAVAAIwJACHYBQEA6ggAIdoFEADECQAh2wUQAMQJACHcBQIAkAkAId0FAgCQCQAh3gUCAJAJACHfBUAAjAkAIeAFIACPCQAhAgAAAMUCACA1AADSAgAgEasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhygQAAN8N4gUi1QQAAN4N2gUi4wQBAIsJACHpBBAA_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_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_gkAIbsFEAD-CQAhvAUQAP4JACG9BRAA_gkAIb4FAQCLCQAhvwUBAIsJACHABUAAjAkAIcEFQACMCQAhAgAAAHsAIDUAAMUDACASqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIQIAAABHACA1AADHAwAgAgAAAEcAIDUAAMcDACADAAAAewAgPAAAwAMAID0AAMUDACABAAAAewAgAQAAAEcAIAkMAAC6DQAgQgAAvQ0AIEMAALwNACBUAAC7DQAgVQAAvg0AIL4FAACFCQAgvwUAAIUJACDABQAAhQkAIMEFAACFCQAgFagEAADcBwAwqQQAAM4DABCqBAAA3AcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIbsEAQDhBgAhygQAAN0HugUirAUQALMHACG1BQEA7gYAIbYFAQDuBgAhtwUBAO4GACG4BQEA7gYAIboFEACzBwAhuwUQALMHACG8BRAAswcAIb0FEACzBwAhvgUBAO8GACG_BQEA7wYAIcAFQADwBgAhwQVAAPAGACEDAAAARwAgAgAAzQMAMEEAAM4DACADAAAARwAgAgAAegAwAwAAewAgERgAALEHACCoBAAA2wcAMKkEAABWABCqBAAA2wcAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHEBAEAhAcAIdEEAQAAAAGuBQEAhAcAIa8FAQCEBwAhsAUBAIQHACGxBQEAhAcAIbIFAQCEBwAhswUBAIQHACG0BQEAhQcAIQEAAADRAwAgAQAAANEDACACGAAAgg0AILQFAACFCQAgAwAAAFYAIAIAANQDADADAADRAwAgAwAAAFYAIAIAANQDADADAADRAwAgAwAAAFYAIAIAANQDADADAADRAwAgDhgAALkNACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxAQBAAAAAdEEAQAAAAGuBQEAAAABrwUBAAAAAbAFAQAAAAGxBQEAAAABsgUBAAAAAbMFAQAAAAG0BQEAAAABATUAANgDACANqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcQEAQAAAAHRBAEAAAABrgUBAAAAAa8FAQAAAAGwBQEAAAABsQUBAAAAAbIFAQAAAAGzBQEAAAABtAUBAAAAAQE1AADaAwAwATUAANoDADAOGAAAuA0AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxAQBAOoIACHRBAEA6ggAIa4FAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAOoIACGzBQEA6ggAIbQFAQCLCQAhAgAAANEDACA1AADdAwAgDasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxAQBAOoIACHRBAEA6ggAIa4FAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAOoIACGzBQEA6ggAIbQFAQCLCQAhAgAAAFYAIDUAAN8DACACAAAAVgAgNQAA3wMAIAMAAADRAwAgPAAA2AMAID0AAN0DACABAAAA0QMAIAEAAABWACAEDAAAtQ0AIEIAALcNACBDAAC2DQAgtAUAAIUJACAQqAQAANoHADCpBAAA5gMAEKoEAADaBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhwAQBAO4GACHEBAEA7gYAIdEEAQDhBgAhrgUBAO4GACGvBQEA7gYAIbAFAQDuBgAhsQUBAO4GACGyBQEA7gYAIbMFAQDuBgAhtAUBAO8GACEDAAAAVgAgAgAA5QMAMEEAAOYDACADAAAAVgAgAgAA1AMAMAMAANEDACABAAAAWgAgAQAAAFoAIAMAAABYACACAABZADADAABaACADAAAAWAAgAgAAWQAwAwAAWgAgAwAAAFgAIAIAAFkAMAMAAFoAIBMRAAC6CwAgGAAApQoAICAAAKYKACAvAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHRBAEAAAAB1gQCAAAAAeMEAQAAAAGBBQEAAAABpgUBAAAAAacFAQAAAAGoBQEAAAABqQUBAAAAAaoFAQAAAAGrBRAAAAABrAUQAAAAAa0FEAAAAAEBNQAA7gMAIBAvAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHRBAEAAAAB1gQCAAAAAeMEAQAAAAGBBQEAAAABpgUBAAAAAacFAQAAAAGoBQEAAAABqQUBAAAAAaoFAQAAAAGrBRAAAAABrAUQAAAAAa0FEAAAAAEBNQAA8AMAMAE1AADwAwAwExEAALgLACAYAACPCgAgIAAAkAoAIC8BAOoIACGrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHRBAEA6ggAIdYEAgDuCQAh4wQBAIsJACGBBQEA6ggAIaYFAQDqCAAhpwUBAOoIACGoBQEA6ggAIakFAQDqCAAhqgUBAOoIACGrBRAA_gkAIawFEAD-CQAhrQUQAP4JACECAAAAWgAgNQAA8wMAIBAvAQDqCAAhqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh0QQBAOoIACHWBAIA7gkAIeMEAQCLCQAhgQUBAOoIACGmBQEA6ggAIacFAQDqCAAhqAUBAOoIACGpBQEA6ggAIaoFAQDqCAAhqwUQAP4JACGsBRAA_gkAIa0FEAD-CQAhAgAAAFgAIDUAAPUDACACAAAAWAAgNQAA9QMAIAMAAABaACA8AADuAwAgPQAA8wMAIAEAAABaACABAAAAWAAgBgwAALANACBCAACzDQAgQwAAsg0AIFQAALENACBVAAC0DQAg4wQAAIUJACATLwEA7gYAIagEAADZBwAwqQQAAPwDABCqBAAA2QcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIdEEAQDhBgAh1gQCAJkHACHjBAEA7wYAIYEFAQDuBgAhpgUBAOEGACGnBQEA7gYAIagFAQDuBgAhqQUBAO4GACGqBQEA7gYAIasFEACzBwAhrAUQALMHACGtBRAAswcAIQMAAABYACACAAD7AwAwQQAA_AMAIAMAAABYACACAABZADADAABaACABAAAAfwAgAQAAAH8AIAMAAAB9ACACAAB-ADADAAB_ACADAAAAfQAgAgAAfgAwAwAAfwAgAwAAAH0AIAIAAH4AMAMAAH8AIAcBAACvDQAgqwQBAAAAAa4EQAAAAAG7BAEAAAABowUBAAAAAaQFQAAAAAGlBUAAAAABATUAAIQEACAGqwQBAAAAAa4EQAAAAAG7BAEAAAABowUBAAAAAaQFQAAAAAGlBUAAAAABATUAAIYEADABNQAAhgQAMAcBAACuDQAgqwQBAOoIACGuBEAA6wgAIbsEAQDqCAAhowUBAOoIACGkBUAA6wgAIaUFQACMCQAhAgAAAH8AIDUAAIkEACAGqwQBAOoIACGuBEAA6wgAIbsEAQDqCAAhowUBAOoIACGkBUAA6wgAIaUFQACMCQAhAgAAAH0AIDUAAIsEACACAAAAfQAgNQAAiwQAIAMAAAB_ACA8AACEBAAgPQAAiQQAIAEAAAB_ACABAAAAfQAgBAwAAKsNACBCAACtDQAgQwAArA0AIKUFAACFCQAgCagEAADYBwAwqQQAAJIEABCqBAAA2AcAMKsEAQDhBgAhrgRAAOIGACG7BAEA4QYAIaMFAQDuBgAhpAVAAOIGACGlBUAA8AYAIQMAAAB9ACACAACRBAAwQQAAkgQAIAMAAAB9ACACAAB-ADADAAB_ACAPGAAAsQcAIBoAANcHACCoBAAA1AcAMKkEAABJABCqBAAA1AcAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhygQAANYHogUi0QQBAAAAAeMEAQCFBwAh-QQQALoHACH6BAEAhAcAIaAFAADVB6AFIqIFAACpBwAgAQAAAJUEACABAAAAlQQAIAMYAACCDQAgGgAAqg0AIOMEAACFCQAgAwAAAEkAIAIAAJgEADADAACVBAAgAwAAAEkAIAIAAJgEADADAACVBAAgAwAAAEkAIAIAAJgEADADAACVBAAgDBgAAKkNACAaAADmCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACiBQLRBAEAAAAB4wQBAAAAAfkEEAAAAAH6BAEAAAABoAUAAACgBQKiBYAAAAABATUAAJwEACAKqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACiBQLRBAEAAAAB4wQBAAAAAfkEEAAAAAH6BAEAAAABoAUAAACgBQKiBYAAAAABATUAAJ4EADABNQAAngQAMAwYAACoDQAgGgAA3gsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADdC6IFItEEAQDqCAAh4wQBAIsJACH5BBAA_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_CYsFItsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAA_gkAIYYFEADECQAhhwUCAO4JACGIBQIA7gkAIYkFAgDuCQAhAgAAAC8AIDUAAP0EACAQqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcoEAAD_CYsFItsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAA_gkAIYYFEADECQAhhwUCAO4JACGIBQIA7gkAIYkFAgDuCQAhAgAAAC0AIDUAAP8EACACAAAALQAgNQAA_wQAIAMAAAAvACA8AAD4BAAgPQAA_QQAIAEAAAAvACABAAAALQAgCgwAAIkNACBCAACMDQAgQwAAiw0AIFQAAIoNACBVAACNDQAg2wQAAIUJACCCBQAAhQkAIIMFAACFCQAghAUAAIUJACCGBQAAhQkAIBOoBAAAvQcAMKkEAACGBQAQqgQAAL0HADCrBAEA4QYAIa0EAQDhBgAhrgRAAOIGACGvBEAA4gYAIcUEAQDuBgAhygQAAL8HiwUi2wQBAO8GACGBBQEA7gYAIYIFAQDvBgAhgwUBAO8GACGEBQEA7wYAIYUFEACzBwAhhgUQAL4HACGHBQIAmQcAIYgFAgCZBwAhiQUCAJkHACEDAAAALQAgAgAAhQUAMEEAAIYFACADAAAALQAgAgAALgAwAwAALwAgFBgAALEHACAZAAC8BwAgqAQAALkHADCpBAAASwAQqgQAALkHADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcoEAAC7B_wEItEEAQAAAAHjBAEAhQcAIfcEAQAAAAH4BAEAhAcAIfkEEAC6BwAh-gQBAIQHACH8BAEAhQcAIf0EAQCFBwAh_gQBAIQHACH_BEAAhgcAIYAFQACGBwAhAQAAAIkFACABAAAAiQUAIAcYAACCDQAgGQAAiA0AIOMEAACFCQAg_AQAAIUJACD9BAAAhQkAIP8EAACFCQAggAUAAIUJACADAAAASwAgAgAAjAUAMAMAAIkFACADAAAASwAgAgAAjAUAMAMAAIkFACADAAAASwAgAgAAjAUAMAMAAIkFACARGAAA5QsAIBkAAMcLACCrBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPwEAtEEAQAAAAHjBAEAAAAB9wQBAAAAAfgEAQAAAAH5BBAAAAAB-gQBAAAAAfwEAQAAAAH9BAEAAAAB_gQBAAAAAf8EQAAAAAGABUAAAAABATUAAJAFACAPqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAAD8BALRBAEAAAAB4wQBAAAAAfcEAQAAAAH4BAEAAAAB-QQQAAAAAfoEAQAAAAH8BAEAAAAB_QQBAAAAAf4EAQAAAAH_BEAAAAABgAVAAAAAAQE1AACSBQAwATUAAJIFADARGAAA5AsAIBkAAMYLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAAxQv8BCLRBAEA6ggAIeMEAQCLCQAh9wQBAOoIACH4BAEA6ggAIfkEEAD-CQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhAgAAAIkFACA1AACVBQAgD6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADFC_wEItEEAQDqCAAh4wQBAIsJACH3BAEA6ggAIfgEAQDqCAAh-QQQAP4JACH6BAEA6ggAIfwEAQCLCQAh_QQBAIsJACH-BAEA6ggAIf8EQACMCQAhgAVAAIwJACECAAAASwAgNQAAlwUAIAIAAABLACA1AACXBQAgAwAAAIkFACA8AACQBQAgPQAAlQUAIAEAAACJBQAgAQAAAEsAIAoMAACDDQAgQgAAhg0AIEMAAIUNACBUAACEDQAgVQAAhw0AIOMEAACFCQAg_AQAAIUJACD9BAAAhQkAIP8EAACFCQAggAUAAIUJACASqAQAALIHADCpBAAAngUAEKoEAACyBwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhygQAALQH_AQi0QQBAOEGACHjBAEA7wYAIfcEAQDhBgAh-AQBAO4GACH5BBAAswcAIfoEAQDuBgAh_AQBAO8GACH9BAEA7wYAIf4EAQDuBgAh_wRAAPAGACGABUAA8AYAIQMAAABLACACAACdBQAwQQAAngUAIAMAAABLACACAACMBQAwAwAAiQUAIBIYAACxBwAgqAQAAK8HADCpBAAATQAQqgQAAK8HADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcoEAACwB_IEItEEAQAAAAHtBAEAhQcAIe4EAQCFBwAh7wQBAAAAAfAEAQAAAAHyBEAAhgcAIfMEQACGBwAh9ARAAIYHACH1BAEAhQcAIfYEAQCFBwAhAQAAAKEFACABAAAAoQUAIAoYAACCDQAg7QQAAIUJACDuBAAAhQkAIO8EAACFCQAg8AQAAIUJACDyBAAAhQkAIPMEAACFCQAg9AQAAIUJACD1BAAAhQkAIPYEAACFCQAgAwAAAE0AIAIAAKQFADADAAChBQAgAwAAAE0AIAIAAKQFADADAAChBQAgAwAAAE0AIAIAAKQFADADAAChBQAgDxgAAIENACCrBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAtEEAQAAAAHtBAEAAAAB7gQBAAAAAe8EAQAAAAHwBAEAAAAB8gRAAAAAAfMEQAAAAAH0BEAAAAAB9QQBAAAAAfYEAQAAAAEBNQAAqAUAIA6rBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAtEEAQAAAAHtBAEAAAAB7gQBAAAAAe8EAQAAAAHwBAEAAAAB8gRAAAAAAfMEQAAAAAH0BEAAAAAB9QQBAAAAAfYEAQAAAAEBNQAAqgUAMAE1AACqBQAwDxgAAIANACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA1gvyBCLRBAEA6ggAIe0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQIAAAChBQAgNQAArQUAIA6rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA1gvyBCLRBAEA6ggAIe0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQIAAABNACA1AACvBQAgAgAAAE0AIDUAAK8FACADAAAAoQUAIDwAAKgFACA9AACtBQAgAQAAAKEFACABAAAATQAgDAwAAP0MACBCAAD_DAAgQwAA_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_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_BgAgsARAAAAAAbEEQAAAAAWyBEAAAAAFswRAAAAAAbQEQAAAAAG1BEAAAAABtgRAAAAAAbcEQAD-BgAhBwwAAOQGACBCAAD9BgAgQwAA_QYAILAEAAAAyAQCsQQAAADIBAiyBAAAAMgECLcEAAD8BsgEIgcMAADkBgAgQgAA-wYAIEMAAPsGACCwBAAAAMoEArEEAAAAygQIsgQAAADKBAi3BAAA-gbKBCIFDAAA5AYAIEIAAPkGACBDAAD5BgAgsAQgAAAAAbcEIAD4BgAhDQwAAPYGACBCAAD2BgAgQwAA9gYAIFQAAPcGACBVAAD2BgAgsAQCAAAAAbEEAgAAAAWyBAIAAAAFswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgD1BgAhDQwAAPYGACBCAAD2BgAgQwAA9gYAIFQAAPcGACBVAAD2BgAgsAQCAAAAAbEEAgAAAAWyBAIAAAAFswQCAAAAAbQEAgAAAAG1BAIAAAABtgQCAAAAAbcEAgD1BgAhCLAEAgAAAAGxBAIAAAAFsgQCAAAABbMEAgAAAAG0BAIAAAABtQQCAAAAAbYEAgAAAAG3BAIA9gYAIQiwBAgAAAABsQQIAAAABbIECAAAAAWzBAgAAAABtAQIAAAAAbUECAAAAAG2BAgAAAABtwQIAPcGACEFDAAA5AYAIEIAAPkGACBDAAD5BgAgsAQgAAAAAbcEIAD4BgAhArAEIAAAAAG3BCAA-QYAIQcMAADkBgAgQgAA-wYAIEMAAPsGACCwBAAAAMoEArEEAAAAygQIsgQAAADKBAi3BAAA-gbKBCIEsAQAAADKBAKxBAAAAMoECLIEAAAAygQItwQAAPsGygQiBwwAAOQGACBCAAD9BgAgQwAA_QYAILAEAAAAyAQCsQQAAADIBAiyBAAAAMgECLcEAAD8BsgEIgSwBAAAAMgEArEEAAAAyAQIsgQAAADIBAi3BAAA_QbIBCILDAAA9gYAIEIAAP8GACBDAAD_BgAgsARAAAAAAbEEQAAAAAWyBEAAAAAFswRAAAAAAbQEQAAAAAG1BEAAAAABtgRAAAAAAbcEQAD-BgAhCLAEQAAAAAGxBEAAAAAFsgRAAAAABbMEQAAAAAG0BEAAAAABtQRAAAAAAbYEQAAAAAG3BEAA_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_QUAEKoEAACfBwAwqwQBAOEGACHaBAEA4QYAIdsEAQDuBgAh3AQCAJkHACEPDAAA5AYAIEIAAKEHACBDAAChBwAgsASAAAAAAbMEgAAAAAG0BIAAAAABtQSAAAAAAbYEgAAAAAG3BIAAAAAB3QQBAAAAAd4EAQAAAAHfBAEAAAAB4ASAAAAAAeEEgAAAAAHiBIAAAAABDLAEgAAAAAGzBIAAAAABtASAAAAAAbUEgAAAAAG2BIAAAAABtwSAAAAAAd0EAQAAAAHeBAEAAAAB3wQBAAAAAeAEgAAAAAHhBIAAAAAB4gSAAAAAAQuoBAAAogcAMKkEAADnBQAQqgQAAKIHADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHABAEA7gYAIeMEAQDvBgAh5AQBAJcHACHmBAAAowfmBCLnBCAA8wYAIQcMAADkBgAgQgAApQcAIEMAAKUHACCwBAAAAOYEArEEAAAA5gQIsgQAAADmBAi3BAAApAfmBCIHDAAA5AYAIEIAAKUHACBDAAClBwAgsAQAAADmBAKxBAAAAOYECLIEAAAA5gQItwQAAKQH5gQiBLAEAAAA5gQCsQQAAADmBAiyBAAAAOYECLcEAAClB-YEIgyoBAAApgcAMKkEAADPBQAQqgQAAKYHADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHjBAEA7wYAIegEAQDuBgAh6QQAAKAHACDqBAEA7gYAIesEAQDvBgAh7AQgAPMGACEMqAQAAKcHADCpBAAAvAUAEKoEAACnBwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAh4wQBAIUHACHoBAEAhAcAIekEAACpBwAg6gQBAIQHACHrBAEAhQcAIewEIACJBwAhCLAEAQAAAAGxBAEAAAAEsgQBAAAABLMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAqgcAIQywBIAAAAABswSAAAAAAbQEgAAAAAG1BIAAAAABtgSAAAAAAbcEgAAAAAHdBAEAAAAB3gQBAAAAAd8EAQAAAAHgBIAAAAAB4QSAAAAAAeIEgAAAAAEIsAQBAAAAAbEEAQAAAASyBAEAAAAEswQBAAAAAbQEAQAAAAG1BAEAAAABtgQBAAAAAbcEAQCqBwAhEagEAACrBwAwqQQAALYFABCqBAAAqwcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcoEAACsB_IEItEEAQDhBgAh7QQBAO8GACHuBAEA7wYAIe8EAQDvBgAh8AQBAO8GACHyBEAA8AYAIfMEQADwBgAh9ARAAPAGACH1BAEA7wYAIfYEAQDvBgAhBwwAAOQGACBCAACuBwAgQwAArgcAILAEAAAA8gQCsQQAAADyBAiyBAAAAPIECLcEAACtB_IEIgcMAADkBgAgQgAArgcAIEMAAK4HACCwBAAAAPIEArEEAAAA8gQIsgQAAADyBAi3BAAArQfyBCIEsAQAAADyBAKxBAAAAPIECLIEAAAA8gQItwQAAK4H8gQiEhgAALEHACCoBAAArwcAMKkEAABNABCqBAAArwcAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcoEAACwB_IEItEEAQCoBwAh7QQBAIUHACHuBAEAhQcAIe8EAQCFBwAh8AQBAIUHACHyBEAAhgcAIfMEQACGBwAh9ARAAIYHACH1BAEAhQcAIfYEAQCFBwAhBLAEAAAA8gQCsQQAAADyBAiyBAAAAPIECLcEAACuB_IEIh8BAADrBgAgEwAArwgAIBkAAKsIACAaAADXBwAgGwAArAgAIB4AAK0IACAfAACuCAAgIAAAkAcAIKgEAACpCAAwqQQAAEcAEKoEAACpCAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHKBAAAqgi6BSKsBRAAugcAIbUFAQCEBwAhtgUBAIQHACG3BQEAhAcAIbgFAQCEBwAhugUQALoHACG7BRAAugcAIbwFEAC6BwAhvQUQALoHACG-BQEAhQcAIb8FAQCFBwAhwAVAAIYHACHBBUAAhgcAIYEGAABHACCCBgAARwAgEqgEAACyBwAwqQQAAJ4FABCqBAAAsgcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcoEAAC0B_wEItEEAQDhBgAh4wQBAO8GACH3BAEA4QYAIfgEAQDuBgAh-QQQALMHACH6BAEA7gYAIfwEAQDvBgAh_QQBAO8GACH-BAEA7gYAIf8EQADwBgAhgAVAAPAGACENDAAA5AYAIEIAALgHACBDAAC4BwAgVAAAuAcAIFUAALgHACCwBBAAAAABsQQQAAAABLIEEAAAAASzBBAAAAABtAQQAAAAAbUEEAAAAAG2BBAAAAABtwQQALcHACEHDAAA5AYAIEIAALYHACBDAAC2BwAgsAQAAAD8BAKxBAAAAPwECLIEAAAA_AQItwQAALUH_AQiBwwAAOQGACBCAAC2BwAgQwAAtgcAILAEAAAA_AQCsQQAAAD8BAiyBAAAAPwECLcEAAC1B_wEIgSwBAAAAPwEArEEAAAA_AQIsgQAAAD8BAi3BAAAtgf8BCINDAAA5AYAIEIAALgHACBDAAC4BwAgVAAAuAcAIFUAALgHACCwBBAAAAABsQQQAAAABLIEEAAAAASzBBAAAAABtAQQAAAAAbUEEAAAAAG2BBAAAAABtwQQALcHACEIsAQQAAAAAbEEEAAAAASyBBAAAAAEswQQAAAAAbQEEAAAAAG1BBAAAAABtgQQAAAAAbcEEAC4BwAhFBgAALEHACAZAAC8BwAgqAQAALkHADCpBAAASwAQqgQAALkHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHKBAAAuwf8BCLRBAEAqAcAIeMEAQCFBwAh9wQBAKgHACH4BAEAhAcAIfkEEAC6BwAh-gQBAIQHACH8BAEAhQcAIf0EAQCFBwAh_gQBAIQHACH_BEAAhgcAIYAFQACGBwAhCLAEEAAAAAGxBBAAAAAEsgQQAAAABLMEEAAAAAG0BBAAAAABtQQQAAAAAbYEEAAAAAG3BBAAuAcAIQSwBAAAAPwEArEEAAAA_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-gQBAIQHACH8BAEAhQcAIf0EAQCFBwAh_gQBAIQHACH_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_gcAIYcFAgDsBwAhiAUCAOwHACGJBQIA7AcAIYEGAAAtACCCBgAALQAgCwgBAO4GACGoBAAA7gcAMKkEAACKAwAQqgQAAO4HADCrBAEA4QYAIa4EQADiBgAhrwRAAOIGACHKBAAA7wfWBSLSBQEA7gYAIdMFAQDuBgAh1AUCAJkHACEHDAAA5AYAIEIAAPEHACBDAADxBwAgsAQAAADWBQKxBAAAANYFCLIEAAAA1gUItwQAAPAH1gUiBwwAAOQGACBCAADxBwAgQwAA8QcAILAEAAAA1gUCsQQAAADWBQiyBAAAANYFCLcEAADwB9YFIgSwBAAAANYFArEEAAAA1gUIsgQAAADWBQi3BAAA8QfWBSILCAEAhAcAIagEAADyBwAwqQQAAPcCABCqBAAA8gcAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcoEAADzB9YFItIFAQCEBwAh0wUBAIQHACHUBQIA7AcAIQSwBAAAANYFArEEAAAA1gUIsgQAAADWBQi3BAAA8QfWBSIMqAQAAPQHADCpBAAA8QIAEKoEAAD0BwAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAOEGACHRBAEA4QYAIaUFQADiBgAhrAUQALMHACHWBQEA4QYAIdcFAQDuBgAhFKgEAAD1BwAwqQQAANsCABCqBAAA9QcAMKsEAQDhBgAhrgRAAOIGACGvBEAA4gYAIcAEAQDuBgAhygQAAPcH4gUi1QQAAPYH2gUi4wQBAO8GACHpBBAAswcAIaQFQADwBgAh2AUBAO4GACHaBRAAvgcAIdsFEAC-BwAh3AUCAPQGACHdBQIA9AYAId4FAgD0BgAh3wVAAPAGACHgBSAA8wYAIQcMAADkBgAgQgAA-wcAIEMAAPsHACCwBAAAANoFArEEAAAA2gUIsgQAAADaBQi3BAAA-gfaBSIHDAAA5AYAIEIAAPkHACBDAAD5BwAgsAQAAADiBQKxBAAAAOIFCLIEAAAA4gUItwQAAPgH4gUiBwwAAOQGACBCAAD5BwAgQwAA-QcAILAEAAAA4gUCsQQAAADiBQiyBAAAAOIFCLcEAAD4B-IFIgSwBAAAAOIFArEEAAAA4gUIsgQAAADiBQi3BAAA-QfiBSIHDAAA5AYAIEIAAPsHACBDAAD7BwAgsAQAAADaBQKxBAAAANoFCLIEAAAA2gUItwQAAPoH2gUiBLAEAAAA2gUCsQQAAADaBQiyBAAAANoFCLcEAAD7B9oFIhUcAACPBwAgqAQAAPwHADCpBAAAyAIAEKoEAAD8BwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHKBAAA_wfiBSLVBAAA_QfaBSLjBAEAhQcAIekEEAC6BwAhpAVAAIYHACHYBQEAhAcAIdoFEAD-BwAh2wUQAP4HACHcBQIAigcAId0FAgCKBwAh3gUCAIoHACHfBUAAhgcAIeAFIACJBwAhBLAEAAAA2gUCsQQAAADaBQiyBAAAANoFCLcEAAD7B9oFIgiwBBAAAAABsQQQAAAABbIEEAAAAAWzBBAAAAABtAQQAAAAAbUEEAAAAAG2BBAAAAABtwQQAMMHACEEsAQAAADiBQKxBAAAAOIFCLIEAAAA4gUItwQAAPkH4gUiEAgAAIEI5AUiqAQAAIAIADCpBAAAwgIAEKoEAACACAAwqwQBAOEGACGuBEAA4gYAIa8EQADiBgAhuwQBAJcHACG_BAEA7gYAIcAEAQDuBgAhxAQBAO8GACHKBAAAggjlBSK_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-QUItwQAAKcI-QUiCgEAAOsGACCoBAAAqAgAMKkEAAB9ABCqBAAAqAgAMKsEAQCoBwAhrgRAAOoGACG7BAEAqAcAIaMFAQCEBwAhpAVAAOoGACGlBUAAhgcAIR0BAADrBgAgEwAArwgAIBkAAKsIACAaAADXBwAgGwAArAgAIB4AAK0IACAfAACuCAAgIAAAkAcAIKgEAACpCAAwqQQAAEcAEKoEAACpCAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHKBAAAqgi6BSKsBRAAugcAIbUFAQCEBwAhtgUBAIQHACG3BQEAhAcAIbgFAQCEBwAhugUQALoHACG7BRAAugcAIbwFEAC6BwAhvQUQALoHACG-BQEAhQcAIb8FAQCFBwAhwAVAAIYHACHBBUAAhgcAIQSwBAAAALoFArEEAAAAugUIsgQAAAC6BQi3BAAA3we6BSIRGAAAsQcAIBoAANcHACCoBAAA1AcAMKkEAABJABCqBAAA1AcAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcoEAADWB6IFItEEAQCoBwAh4wQBAIUHACH5BBAAugcAIfoEAQCEBwAhoAUAANUHoAUiogUAAKkHACCBBgAASQAgggYAAEkAIBQYAACxBwAgqAQAAK8HADCpBAAATQAQqgQAAK8HADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHKBAAAsAfyBCLRBAEAqAcAIe0EAQCFBwAh7gQBAIUHACHvBAEAhQcAIfAEAQCFBwAh8gRAAIYHACHzBEAAhgcAIfQEQACGBwAh9QQBAIUHACH2BAEAhQcAIYEGAABNACCCBgAATQAgEQEAAOsGACAYAACxBwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHRBAEAqAcAIaUFQADqBgAhrAUQALoHACHWBQEAqAcAIdcFAQCEBwAhgQYAAE8AIIIGAABPACATGAAAsQcAIKgEAADbBwAwqQQAAFYAEKoEAADbBwAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHEBAEAhAcAIdEEAQCoBwAhrgUBAIQHACGvBQEAhAcAIbAFAQCEBwAhsQUBAIQHACGyBQEAhAcAIbMFAQCEBwAhtAUBAIUHACGBBgAAVgAgggYAAFYAIAO8BAAAWAAgvQQAAFgAIL4EAABYACAUAQAA6wYAIKgEAACwCAAwqQQAAHYAEKoEAACwCAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHVBAAAsQjEBSKMBQEAhAcAIcIFAQCEBwAhxQUAALIIxQUixwUAALMIxwUiyAUBAIQHACHJBQAAqQcAIMoFIACJBwAhywVAAIYHACHMBUAAhgcAIc0FQACGBwAhzgUBAIUHACEEsAQAAADEBQKxBAAAAMQFCLIEAAAAxAUItwQAAOkHxAUiBLAEAAAAxQUCsQQAAADFBQiyBAAAAMUFCLcEAADnB8UFIgSwBAAAAMcFArEEAAAAxwUIsgQAAADHBQi3BAAA5QfHBSIRAQAAuAgAIAgAALYI5AUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAtQgAIb8EAQCEBwAhwAQBAIQHACHEBAEAhQcAIcoEAAC3COUFIr8FAQCFBwAhwgUBAIQHACHiBQEAhAcAIeUFQACGBwAhCLAEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAuQgAIQSwBAAAAOQFArEEAAAA5AUIsgQAAADkBQi3BAAAhgjkBSIEsAQAAADlBQKxBAAAAOUFCLIEAAAA5QUItwQAAIQI5QUiIh4AAI8HACAgAACQBwAgJwAAiwcAICgAAIwHACApAACNBwAgKgAAjgcAICsAAJEHACAsAACSBwAgLQAAkwcAIC4AAJQHACAvAACVBwAgqAQAAIMHADCpBAAAcQAQqgQAAIMHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG_BAEAhAcAIcAEAQCEBwAhwQQBAIUHACHCBAEAhQcAIcMEQACGBwAhxAQBAIUHACHFBAEAhQcAIcYEAQCFBwAhyAQAAIcHyAQiygQAAIgHygQiywRAAIYHACHMBEAAhgcAIc0EQACGBwAhzgQgAIkHACHPBAIAigcAIYEGAABxACCCBgAAcQAgCLAEAQAAAAGxBAEAAAAFsgQBAAAABbMEAQAAAAG0BAEAAAABtQQBAAAAAbYEAQAAAAG3BAEAuQgAIRQBAADrBgAgqAQAALoIADCpBAAAagAQqgQAALoIADCrBAEAqAcAIa4EQACGBwAhrwRAAIYHACG7BAEAqAcAIcAEAQCEBwAhxAQBAIQHACGuBQEAhAcAIa8FAQCEBwAhsAUBAIQHACGxBQEAhQcAIbIFAQCEBwAhswUBAIUHACG0BQEAhAcAIfkFAAC7CPkFIvoFIAC8CAAh-wUgALwIACEEsAQAAAD5BQKxBAAAAPkFCLIEAAAA-QUItwQAAKcI-QUiArAEIAAAAAG3BCAApQgAIRYRAADtBwAgGAAAsQcAICAAAJAHACAvAQCEBwAhqAQAAL0IADCpBAAAWAAQqgQAAL0IADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHRBAEAqAcAIdYEAgDsBwAh4wQBAIUHACGBBQEAhAcAIaYFAQCoBwAhpwUBAIQHACGoBQEAhAcAIakFAQCEBwAhqgUBAIQHACGrBRAAugcAIawFEAC6BwAhrQUQALoHACEDuwQBAAAAAdEEAQAAAAHWBQEAAAABDwEAAOsGACAYAACxBwAgHQAAwAgAIKgEAAC_CAAwqQQAAE8AEKoEAAC_CAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHRBAEAqAcAIaUFQADqBgAhrAUQALoHACHWBQEAqAcAIdcFAQCEBwAhFxwAAI8HACCoBAAA_AcAMKkEAADIAgAQqgQAAPwHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIcoEAAD_B-IFItUEAAD9B9oFIuMEAQCFBwAh6QQQALoHACGkBUAAhgcAIdgFAQCEBwAh2gUQAP4HACHbBRAA_gcAIdwFAgCKBwAh3QUCAIoHACHeBQIAigcAId8FQACGBwAh4AUgAIkHACGBBgAAyAIAIIIGAADIAgAgExcAAMMIACAYAADECAAgIQAAxQgAICIAAOsGACCoBAAAwQgAMKkEAABDABCqBAAAwQgAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIdAEAQCoBwAh0QQBALUIACHSBAEAtQgAIdMEAQCoBwAh1QQAAMII1QQi1gQCAOwHACHXBAIA7AcAIdgEAgDsBwAh2QQBAIUHACEEsAQAAADVBAKxBAAAANUECLIEAAAA1QQItwQAAJ0H1QQiDhEAAO0HACAjAACQBwAgqAQAAOsHADCpBAAAQQAQqgQAAOsHADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACGmBQEAqAcAIc8FAgDsBwAh0AUCAOwHACHRBQIA7AcAIYEGAABBACCCBgAAQQAgHwEAAOsGACATAACvCAAgGQAAqwgAIBoAANcHACAbAACsCAAgHgAArQgAIB8AAK4IACAgAACQBwAgqAQAAKkIADCpBAAARwAQqgQAAKkIADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAqAcAIcoEAACqCLoFIqwFEAC6BwAhtQUBAIQHACG2BQEAhAcAIbcFAQCEBwAhuAUBAIQHACG6BRAAugcAIbsFEAC6BwAhvAUQALoHACG9BRAAugcAIb4FAQCFBwAhvwUBAIUHACHABUAAhgcAIcEFQACGBwAhgQYAAEcAIIIGAABHACAYEQAA7QcAIBgAALEHACAgAACQBwAgLwEAhAcAIagEAAC9CAAwqQQAAFgAEKoEAAC9CAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAh0QQBAKgHACHWBAIA7AcAIeMEAQCFBwAhgQUBAIQHACGmBQEAqAcAIacFAQCEBwAhqAUBAIQHACGpBQEAhAcAIaoFAQCEBwAhqwUQALoHACGsBRAAugcAIa0FEAC6BwAhgQYAAFgAIIIGAABYACACrAQBAAAAAa0EAQAAAAEKCQAAyQgAIBQAAMgIACCoBAAAxwgAMKkEAAA1ABCqBAAAxwgAMKsEAQCoBwAhrAQBAKgHACGtBAEAqAcAIa4EQADqBgAhrwRAAOoGACELAQAA6wYAIBMAAOwGACCoBAAA6QYAMKkEAABoABCqBAAA6QYAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCoBwAhgQYAAGgAIIIGAABoACAfCwAA0wgAIA8AANQIACAQAADVCAAgEQAA1ggAIBIAAJEHACAVAADsBgAgFgAA1wgAIKgEAADRCAAwqQQAAB8AEKoEAADRCAAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHFBAEAhAcAIcoEAADSCJkFItoEAQC1CAAh4wQBAIQHACGFBRAA_gcAIYYFEAD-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-QgAMIgGAAD5CAAwiQYAAPkIADCKBgAA-wgAMIsGAAD8CAAwBQkAAO8IACCrBAEAAAABrQQBAAAAAa4EQAAAAAGvBEAAAAABAgAAADcAIDwAAIAJACADAAAANwAgPAAAgAkAID0AAP8IACABNQAAgBAAMAsJAADJCAAgFAAAyAgAIKgEAADHCAAwqQQAADUAEKoEAADHCAAwqwQBAAAAAawEAQCoBwAhrQQBAKgHACGuBEAA6gYAIa8EQADqBgAh_QUAAMYIACACAAAANwAgNQAA_wgAIAIAAAD9CAAgNQAA_ggAIAioBAAA_AgAMKkEAAD9CAAQqgQAAPwIADCrBAEAqAcAIawEAQCoBwAhrQQBAKgHACGuBEAA6gYAIa8EQADqBgAhCKgEAAD8CAAwqQQAAP0IABCqBAAA_AgAMKsEAQCoBwAhrAQBAKgHACGtBAEAqAcAIa4EQADqBgAhrwRAAOoGACEEqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACEFCQAA7QgAIKsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhBQkAAO8IACCrBAEAAAABrQQBAAAAAa4EQAAAAAGvBEAAAAABAzwAAP4PACCDBgAA_w8AIIkGAACaBgAgBDwAAPUIADCDBgAA9ggAMIUGAAD4CAAgiQYAAPkIADAVHgAA4gwAICAAAOMMACAnAADeDAAgKAAA3wwAICkAAOAMACAqAADhDAAgKwAA5AwAICwAAOUMACAtAADmDAAgLgAA5wwAIC8AAOgMACDBBAAAhQkAIMIEAACFCQAgwwQAAIUJACDEBAAAhQkAIMUEAACFCQAgxgQAAIUJACDLBAAAhQkAIMwEAACFCQAgzQQAAIUJACDPBAAAhQkAIAAAAAAAAAABhgYBAAAAAQGGBkAAAAABAYYGAAAAyAQCAYYGAAAAygQCAYYGIAAAAAEFhgYCAAAAAYwGAgAAAAGNBgIAAAABjgYCAAAAAY8GAgAAAAEHPAAAwQwAID0AAMQMACCDBgAAwgwAIIQGAADDDAAghwYAAAMAIIgGAAADACCJBgAA0QEAIAc8AAC8DAAgPQAAvwwAIIMGAAC9DAAghAYAAL4MACCHBgAAaAAgiAYAAGgAIIkGAACyBgAgCzwAAK4MADA9AACzDAAwgwYAAK8MADCEBgAAsAwAMIUGAACxDAAghgYAALIMADCHBgAAsgwAMIgGAACyDAAwiQYAALIMADCKBgAAtAwAMIsGAAC1DAAwCzwAAKAMADA9AAClDAAwgwYAAKEMADCEBgAAogwAMIUGAACjDAAghgYAAKQMADCHBgAApAwAMIgGAACkDAAwiQYAAKQMADCKBgAApgwAMIsGAACnDAAwCzwAAJIMADA9AACXDAAwgwYAAJMMADCEBgAAlAwAMIUGAACVDAAghgYAAJYMADCHBgAAlgwAMIgGAACWDAAwiQYAAJYMADCKBgAAmAwAMIsGAACZDAAwCzwAAIkMADA9AACNDAAwgwYAAIoMADCEBgAAiwwAMIUGAACMDAAghgYAAJUKADCHBgAAlQoAMIgGAACVCgAwiQYAAJUKADCKBgAAjgwAMIsGAACYCgAwCzwAAP4LADA9AACCDAAwgwYAAP8LADCEBgAAgAwAMIUGAACBDAAghgYAAOgJADCHBgAA6AkAMIgGAADoCQAwiQYAAOgJADCKBgAAgwwAMIsGAADrCQAwCzwAAO8LADA9AAD0CwAwgwYAAPALADCEBgAA8QsAMIUGAADyCwAghgYAAPMLADCHBgAA8wsAMIgGAADzCwAwiQYAAPMLADCKBgAA9QsAMIsGAAD2CwAwCzwAAJQLADA9AACZCwAwgwYAAJULADCEBgAAlgsAMIUGAACXCwAghgYAAJgLADCHBgAAmAsAMIgGAACYCwAwiQYAAJgLADCKBgAAmgsAMIsGAACbCwAwCzwAAIgLADA9AACNCwAwgwYAAIkLADCEBgAAigsAMIUGAACLCwAghgYAAIwLADCHBgAAjAsAMIgGAACMCwAwiQYAAIwLADCKBgAAjgsAMIsGAACPCwAwCzwAAJwJADA9AAChCQAwgwYAAJ0JADCEBgAAngkAMIUGAACfCQAghgYAAKAJADCHBgAAoAkAMIgGAACgCQAwiQYAAKAJADCKBgAAogkAMIsGAACjCQAwEwYAAIcLACAHAACDCwAgCgAAhAsAIAsAAIULACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOkFAs4EIAAAAAHjBAEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHnBQEAAAABAgAAAA8AIDwAAIYLACADAAAADwAgPAAAhgsAID0AAKcJACABNQAA_Q8AMBgFAADrBgAgBgAA3QgAIAcAAJUHACAKAADXCAAgCwAA4wgAIKgEAADhCAAwqQQAAAsAEKoEAADhCAAwqwQBAAAAAa4EQADqBgAhrwRAAOoGACHABAEAAAABxQQBAIUHACHGBAEAhQcAIcoEAADiCOkFIs4EIACJBwAh4wQBAIUHACGWBQEAAAABmQUgAIkHACGcBQEAhQcAIZ0FAQCFBwAh1AUCAIoHACHmBQEAqAcAIecFAQC1CAAhAgAAAA8AIDUAAKcJACACAAAApAkAIDUAAKUJACATqAQAAKMJADCpBAAApAkAEKoEAACjCQAwqwQBAKgHACGuBEAA6gYAIa8EQADqBgAhwAQBAIQHACHFBAEAhQcAIcYEAQCFBwAhygQAAOII6QUizgQgAIkHACHjBAEAhQcAIZYFAQCFBwAhmQUgAIkHACGcBQEAhQcAIZ0FAQCFBwAh1AUCAIoHACHmBQEAqAcAIecFAQC1CAAhE6gEAACjCQAwqQQAAKQJABCqBAAAowkAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIUHACHGBAEAhQcAIcoEAADiCOkFIs4EIACJBwAh4wQBAIUHACGWBQEAhQcAIZkFIACJBwAhnAUBAIUHACGdBQEAhQcAIdQFAgCKBwAh5gUBAKgHACHnBQEAtQgAIQ-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQCLCQAhxgQBAIsJACHKBAAApgnpBSLOBCAAjwkAIeMEAQCLCQAhlgUBAIsJACGZBSAAjwkAIZwFAQCLCQAhnQUBAIsJACHUBQIAkAkAIecFAQCLCQAhAYYGAAAA6QUCEwYAAKgJACAHAACpCQAgCgAAqgkAIAsAAKsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQCLCQAhxgQBAIsJACHKBAAApgnpBSLOBCAAjwkAIeMEAQCLCQAhlgUBAIsJACGZBSAAjwkAIZwFAQCLCQAhnQUBAIsJACHUBQIAkAkAIecFAQCLCQAhBzwAALMPACA9AAD7DwAggwYAALQPACCEBgAA-g8AIIcGAAALACCIBgAACwAgiQYAAA8AIAs8AAD4CgAwPQAA_AoAMIMGAAD5CgAwhAYAAPoKADCFBgAA-woAIIYGAACgCQAwhwYAAKAJADCIBgAAoAkAMIkGAACgCQAwigYAAP0KADCLBgAAowkAMAs8AADtCgAwPQAA8QoAMIMGAADuCgAwhAYAAO8KADCFBgAA8AoAIIYGAADRCQAwhwYAANEJADCIBgAA0QkAMIkGAADRCQAwigYAAPIKADCLBgAA1AkAMAs8AACsCQAwPQAAsQkAMIMGAACtCQAwhAYAAK4JADCFBgAArwkAIIYGAACwCQAwhwYAALAJADCIBgAAsAkAMIkGAACwCQAwigYAALIJADCLBgAAswkAMAkNAADrCgAgDgAA7AoAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHjBAEAAAAB5gQAAADmBALnBCAAAAABAgAAABYAIDwAAOoKACADAAAAFgAgPAAA6goAID0AALcJACABNQAA-Q8AMA4IAADdCAAgDQAA3ggAIA4AAJYIACCoBAAA2wgAMKkEAAAJABCqBAAA2wgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhwAQBAAAAAeMEAQCFBwAh5AQBALUIACHmBAAA3AjmBCLnBCAAiQcAIQIAAAAWACA1AAC3CQAgAgAAALQJACA1AAC1CQAgC6gEAACzCQAwqQQAALQJABCqBAAAswkAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAh4wQBAIUHACHkBAEAtQgAIeYEAADcCOYEIucEIACJBwAhC6gEAACzCQAwqQQAALQJABCqBAAAswkAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAh4wQBAIUHACHkBAEAtQgAIeYEAADcCOYEIucEIACJBwAhB6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAh4wQBAIsJACHmBAAAtgnmBCLnBCAAjwkAIQGGBgAAAOYEAgkNAAC4CQAgDgAAuQkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAh4wQBAIsJACHmBAAAtgnmBCLnBCAAjwkAIQs8AADeCgAwPQAA4woAMIMGAADfCgAwhAYAAOAKADCFBgAA4QoAIIYGAADiCgAwhwYAAOIKADCIBgAA4goAMIkGAADiCgAwigYAAOQKADCLBgAA5QoAMAs8AAC6CQAwPQAAvwkAMIMGAAC7CQAwhAYAALwJADCFBgAAvQkAIIYGAAC-CQAwhwYAAL4JADCIBgAAvgkAMIkGAAC-CQAwigYAAMAJADCLBgAAwQkAMBgPAADYCgAgEAAA2QoAIBEAANoKACASAADbCgAgFQAA3AoAIBYAAN0KACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcoEAAAAmQUC4wQBAAAAAYUFEAAAAAGGBRAAAAABlQUBAAAAAZYFAQAAAAGXBQEAAAABmQUgAAAAAZoFIAAAAAGbBSAAAAABnAUBAAAAAZ0FAQAAAAGeBUAAAAABAgAAACEAIDwAANcKACADAAAAIQAgPAAA1woAID0AAMYJACABNQAA-A8AMB0LAADTCAAgDwAA1AgAIBAAANUIACARAADWCAAgEgAAkQcAIBUAAOwGACAWAADXCAAgqAQAANEIADCpBAAAHwAQqgQAANEIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIQHACHKBAAA0giZBSLaBAEAtQgAIeMEAQCEBwAhhQUQAP4HACGGBRAA_gcAIZUFAQC1CAAhlgUBAIQHACGXBQEAhAcAIZkFIACJBwAhmgUgAIkHACGbBSAAiQcAIZwFAQCFBwAhnQUBAIUHACGeBUAAhgcAIQIAAAAhACA1AADGCQAgAgAAAMIJACA1AADDCQAgFqgEAADBCQAwqQQAAMIJABCqBAAAwQkAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIcAEAQCEBwAhxQQBAIQHACHKBAAA0giZBSLaBAEAtQgAIeMEAQCEBwAhhQUQAP4HACGGBRAA_gcAIZUFAQC1CAAhlgUBAIQHACGXBQEAhAcAIZkFIACJBwAhmgUgAIkHACGbBSAAiQcAIZwFAQCFBwAhnQUBAIUHACGeBUAAhgcAIRaoBAAAwQkAMKkEAADCCQAQqgQAAMEJADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHABAEAhAcAIcUEAQCEBwAhygQAANIImQUi2gQBALUIACHjBAEAhAcAIYUFEAD-BwAhhgUQAP4HACGVBQEAtQgAIZYFAQCEBwAhlwUBAIQHACGZBSAAiQcAIZoFIACJBwAhmwUgAIkHACGcBQEAhQcAIZ0FAQCFBwAhngVAAIYHACESqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEA6ggAIcoEAADFCZkFIuMEAQDqCAAhhQUQAMQJACGGBRAAxAkAIZUFAQCLCQAhlgUBAOoIACGXBQEA6ggAIZkFIACPCQAhmgUgAI8JACGbBSAAjwkAIZwFAQCLCQAhnQUBAIsJACGeBUAAjAkAIQWGBhAAAAABjAYQAAAAAY0GEAAAAAGOBhAAAAABjwYQAAAAAQGGBgAAAJkFAhgPAADHCQAgEAAAyAkAIBEAAMkJACASAADKCQAgFQAAywkAIBYAAMwJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQDqCAAhygQAAMUJmQUi4wQBAOoIACGFBRAAxAkAIYYFEADECQAhlQUBAIsJACGWBQEA6ggAIZcFAQDqCAAhmQUgAI8JACGaBSAAjwkAIZsFIACPCQAhnAUBAIsJACGdBQEAiwkAIZ4FQACMCQAhBzwAAMIPACA9AAD2DwAggwYAAMMPACCEBgAA9Q8AIIcGAAAlACCIBgAAJQAgiQYAALkBACALPAAAywoAMD0AANAKADCDBgAAzAoAMIQGAADNCgAwhQYAAM4KACCGBgAAzwoAMIcGAADPCgAwiAYAAM8KADCJBgAAzwoAMIoGAADRCgAwiwYAANIKADALPAAA9AkAMD0AAPkJADCDBgAA9QkAMIQGAAD2CQAwhQYAAPcJACCGBgAA-AkAMIcGAAD4CQAwiAYAAPgJADCJBgAA-AkAMIoGAAD6CQAwiwYAAPsJADALPAAA5AkAMD0AAOkJADCDBgAA5QkAMIQGAADmCQAwhQYAAOcJACCGBgAA6AkAMIcGAADoCQAwiAYAAOgJADCJBgAA6AkAMIoGAADqCQAwiwYAAOsJADALPAAA2wkAMD0AAN8JADCDBgAA3AkAMIQGAADdCQAwhQYAAN4JACCGBgAA-QgAMIcGAAD5CAAwiAYAAPkIADCJBgAA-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_AkAIDUAAP0JACATqAQAAPsJADCpBAAA_AkAEKoEAAD7CQAwqwQBAKgHACGtBAEAqAcAIa4EQADqBgAhrwRAAOoGACHFBAEAhAcAIcoEAADOCIsFItsEAQCFBwAhgQUBAIQHACGCBQEAhQcAIYMFAQCFBwAhhAUBAIUHACGFBRAAugcAIYYFEAD-BwAhhwUCAOwHACGIBQIA7AcAIYkFAgDsBwAhE6gEAAD7CQAwqQQAAPwJABCqBAAA-wkAMKsEAQCoBwAhrQQBAKgHACGuBEAA6gYAIa8EQADqBgAhxQQBAIQHACHKBAAAzgiLBSLbBAEAhQcAIYEFAQCEBwAhggUBAIUHACGDBQEAhQcAIYQFAQCFBwAhhQUQALoHACGGBRAA_gcAIYcFAgDsBwAhiAUCAOwHACGJBQIA7AcAIQ-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcoEAAD_CYsFItsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAA_gkAIYYFEADECQAhhwUCAO4JACGIBQIA7gkAIYkFAgDuCQAhBYYGEAAAAAGMBhAAAAABjQYQAAAAAY4GEAAAAAGPBhAAAAABAYYGAAAAiwUCEiQAAIEKACAlAACCCgAgJgAAgwoAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcUEAQDqCAAhygQAAP8JiwUi2wQBAIsJACGBBQEA6ggAIYIFAQCLCQAhgwUBAIsJACGEBQEAiwkAIYUFEAD-CQAhhgUQAMQJACGHBQIA7gkAIYgFAgDuCQAhiQUCAO4JACEHPAAAtQoAID0AALgKACCDBgAAtgoAIIQGAAC3CgAghwYAAEEAIIgGAABBACCJBgAAjQMAIAs8AACnCgAwPQAArAoAMIMGAACoCgAwhAYAAKkKADCFBgAAqgoAIIYGAACrCgAwhwYAAKsKADCIBgAAqwoAMIkGAACrCgAwigYAAK0KADCLBgAArgoAMAs8AACECgAwPQAAiQoAMIMGAACFCgAwhAYAAIYKADCFBgAAhwoAIIYGAACICgAwhwYAAIgKADCIBgAAiAoAMIkGAACICgAwigYAAIoKADCLBgAAiwoAMBEYAAClCgAgIAAApgoAIC8BAAAAAasEAQAAAAGuBEAAAAABrwRAAAAAAdEEAQAAAAHWBAIAAAAB4wQBAAAAAYEFAQAAAAGnBQEAAAABqAUBAAAAAakFAQAAAAGqBQEAAAABqwUQAAAAAawFEAAAAAGtBRAAAAABAgAAAFoAIDwAAKQKACADAAAAWgAgPAAApAoAID0AAI4KACABNQAA5g8AMBYRAADtBwAgGAAAsQcAICAAAJAHACAvAQCEBwAhqAQAAL0IADCpBAAAWAAQqgQAAL0IADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIdEEAQCoBwAh1gQCAOwHACHjBAEAhQcAIYEFAQCEBwAhpgUBAKgHACGnBQEAhAcAIagFAQCEBwAhqQUBAIQHACGqBQEAhAcAIasFEAC6BwAhrAUQALoHACGtBRAAugcAIQIAAABaACA1AACOCgAgAgAAAIwKACA1AACNCgAgEy8BAIQHACGoBAAAiwoAMKkEAACMCgAQqgQAAIsKADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACHRBAEAqAcAIdYEAgDsBwAh4wQBAIUHACGBBQEAhAcAIaYFAQCoBwAhpwUBAIQHACGoBQEAhAcAIakFAQCEBwAhqgUBAIQHACGrBRAAugcAIawFEAC6BwAhrQUQALoHACETLwEAhAcAIagEAACLCgAwqQQAAIwKABCqBAAAiwoAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIdEEAQCoBwAh1gQCAOwHACHjBAEAhQcAIYEFAQCEBwAhpgUBAKgHACGnBQEAhAcAIagFAQCEBwAhqQUBAIQHACGqBQEAhAcAIasFEAC6BwAhrAUQALoHACGtBRAAugcAIQ8vAQDqCAAhqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh0QQBAOoIACHWBAIA7gkAIeMEAQCLCQAhgQUBAOoIACGnBQEA6ggAIagFAQDqCAAhqQUBAOoIACGqBQEA6ggAIasFEAD-CQAhrAUQAP4JACGtBRAA_gkAIREYAACPCgAgIAAAkAoAIC8BAOoIACGrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHRBAEA6ggAIdYEAgDuCQAh4wQBAIsJACGBBQEA6ggAIacFAQDqCAAhqAUBAOoIACGpBQEA6ggAIaoFAQDqCAAhqwUQAP4JACGsBRAA_gkAIa0FEAD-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_CgAgAgAAAKQJACA1AAD-CgAgD6sEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACETBQAAgAsAIAcAAKkJACAKAACqCQAgCwAAqwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACEFPAAAtQ8AID0AALgPACCDBgAAtg8AIIQGAAC3DwAgiQYAAJoGACATBQAAggsAIAcAAIMLACAKAACECwAgCwAAhQsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6QUCzgQgAAAAAeMEAQAAAAGWBQEAAAABmQUgAAAAAZwFAQAAAAGdBQEAAAAB1AUCAAAAAeYFAQAAAAEDPAAAtQ8AIIMGAAC2DwAgiQYAAJoGACAEPAAA-AoAMIMGAAD5CgAwhQYAAPsKACCJBgAAoAkAMAQ8AADtCgAwgwYAAO4KADCFBgAA8AoAIIkGAADRCQAwBDwAAKwJADCDBgAArQkAMIUGAACvCQAgiQYAALAJADATBgAAhwsAIAcAAIMLACAKAACECwAgCwAAhQsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6QUCzgQgAAAAAeMEAQAAAAGWBQEAAAABmQUgAAAAAZwFAQAAAAGdBQEAAAAB1AUCAAAAAecFAQAAAAEDPAAAsw8AIIMGAAC0DwAgiQYAAA8AIAWrBAEAAAABrgRAAAAAAaMFAQAAAAGkBUAAAAABpQVAAAAAAQIAAAB_ACA8AACTCwAgAwAAAH8AIDwAAJMLACA9AACSCwAgATUAALIPADAKAQAA6wYAIKgEAACoCAAwqQQAAH0AEKoEAACoCAAwqwQBAAAAAa4EQADqBgAhuwQBAKgHACGjBQEAAAABpAVAAOoGACGlBUAAhgcAIQIAAAB_ACA1AACSCwAgAgAAAJALACA1AACRCwAgCagEAACPCwAwqQQAAJALABCqBAAAjwsAMKsEAQCoBwAhrgRAAOoGACG7BAEAqAcAIaMFAQCEBwAhpAVAAOoGACGlBUAAhgcAIQmoBAAAjwsAMKkEAACQCwAQqgQAAI8LADCrBAEAqAcAIa4EQADqBgAhuwQBAKgHACGjBQEAhAcAIaQFQADqBgAhpQVAAIYHACEFqwQBAOoIACGuBEAA6wgAIaMFAQDqCAAhpAVAAOsIACGlBUAAjAkAIQWrBAEA6ggAIa4EQADrCAAhowUBAOoIACGkBUAA6wgAIaUFQACMCQAhBasEAQAAAAGuBEAAAAABowUBAAAAAaQFQAAAAAGlBUAAAAABGBMAAO0LACAZAADoCwAgGgAA6wsAIBsAAOkLACAeAADqCwAgHwAA7AsAICAAAO4LACCrBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAALoFAqwFEAAAAAG1BQEAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABugUQAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FAQAAAAG_BQEAAAABwAVAAAAAAcEFQAAAAAECAAAAewAgPAAA5wsAIAMAAAB7ACA8AADnCwAgPQAAnwsAIAE1AACxDwAwHQEAAOsGACATAACvCAAgGQAAqwgAIBoAANcHACAbAACsCAAgHgAArQgAIB8AAK4IACAgAACQBwAgqAQAAKkIADCpBAAARwAQqgQAAKkIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIbsEAQCoBwAhygQAAKoIugUirAUQALoHACG1BQEAhAcAIbYFAQCEBwAhtwUBAIQHACG4BQEAhAcAIboFEAC6BwAhuwUQALoHACG8BRAAugcAIb0FEAC6BwAhvgUBAIUHACG_BQEAhQcAIcAFQACGBwAhwQVAAIYHACECAAAAewAgNQAAnwsAIAIAAACcCwAgNQAAnQsAIBWoBAAAmwsAMKkEAACcCwAQqgQAAJsLADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAqAcAIcoEAACqCLoFIqwFEAC6BwAhtQUBAIQHACG2BQEAhAcAIbcFAQCEBwAhuAUBAIQHACG6BRAAugcAIbsFEAC6BwAhvAUQALoHACG9BRAAugcAIb4FAQCFBwAhvwUBAIUHACHABUAAhgcAIcEFQACGBwAhFagEAACbCwAwqQQAAJwLABCqBAAAmwsAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIbsEAQCoBwAhygQAAKoIugUirAUQALoHACG1BQEAhAcAIbYFAQCEBwAhtwUBAIQHACG4BQEAhAcAIboFEAC6BwAhuwUQALoHACG8BRAAugcAIb0FEAC6BwAhvgUBAIUHACG_BQEAhQcAIcAFQACGBwAhwQVAAIYHACERqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEBhgYAAAC6BQIYEwAApQsAIBkAAKALACAaAACjCwAgGwAAoQsAIB4AAKILACAfAACkCwAgIAAApgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAACeC7oFIqwFEAD-CQAhtQUBAOoIACG2BQEA6ggAIbcFAQDqCAAhuAUBAOoIACG6BRAA_gkAIbsFEAD-CQAhvAUQAP4JACG9BRAA_gkAIb4FAQCLCQAhvwUBAIsJACHABUAAjAkAIcEFQACMCQAhBzwAANcLACA9AADaCwAggwYAANgLACCEBgAA2QsAIIcGAABJACCIBgAASQAgiQYAAJUEACAHPAAA0QsAID0AANQLACCDBgAA0gsAIIQGAADTCwAghwYAAE0AIIgGAABNACCJBgAAoQUAIAc8AADICwAgPQAAywsAIIMGAADJCwAghAYAAMoLACCHBgAATwAgiAYAAE8AIIkGAABSACAHPAAAwAsAID0AAMMLACCDBgAAwQsAIIQGAADCCwAghwYAAEsAIIgGAABLACCJBgAAiQUAIAc8AAC7CwAgPQAAvgsAIIMGAAC8CwAghAYAAL0LACCHBgAAVgAgiAYAAFYAIIkGAADRAwAgCzwAALALADA9AAC0CwAwgwYAALELADCEBgAAsgsAMIUGAACzCwAghgYAAIgKADCHBgAAiAoAMIgGAACICgAwiQYAAIgKADCKBgAAtQsAMIsGAACLCgAwCzwAAKcLADA9AACrCwAwgwYAAKgLADCEBgAAqQsAMIUGAACqCwAghgYAAJUKADCHBgAAlQoAMIgGAACVCgAwiQYAAJUKADCKBgAArAsAMIsGAACYCgAwDhcAAKEKACAhAADFCgAgIgAAowoAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdAEAQAAAAHSBAEAAAAB0wQBAAAAAdUEAAAA1QQC1gQCAAAAAdcEAgAAAAHYBAIAAAAB2QQBAAAAAQIAAABFACA8AACvCwAgAwAAAEUAIDwAAK8LACA9AACuCwAgATUAALAPADACAAAARQAgNQAArgsAIAIAAACZCgAgNQAArQsAIAurBAEA6ggAIa4EQADrCAAhrwRAAOsIACHQBAEA6ggAIdIEAQCLCQAh0wQBAOoIACHVBAAAmwrVBCLWBAIA7gkAIdcEAgDuCQAh2AQCAO4JACHZBAEAiwkAIQ4XAACdCgAgIQAAwwoAICIAAJ8KACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHQBAEA6ggAIdIEAQCLCQAh0wQBAOoIACHVBAAAmwrVBCLWBAIA7gkAIdcEAgDuCQAh2AQCAO4JACHZBAEAiwkAIQ4XAAChCgAgIQAAxQoAICIAAKMKACCrBAEAAAABrgRAAAAAAa8EQAAAAAHQBAEAAAAB0gQBAAAAAdMEAQAAAAHVBAAAANUEAtYEAgAAAAHXBAIAAAAB2AQCAAAAAdkEAQAAAAEREQAAugsAICAAAKYKACAvAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAAB4wQBAAAAAYEFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBQEAAAABqgUBAAAAAasFEAAAAAGsBRAAAAABrQUQAAAAAQIAAABaACA8AAC5CwAgAwAAAFoAIDwAALkLACA9AAC3CwAgATUAAK8PADACAAAAWgAgNQAAtwsAIAIAAACMCgAgNQAAtgsAIA8vAQDqCAAhqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh1gQCAO4JACHjBAEAiwkAIYEFAQDqCAAhpgUBAOoIACGnBQEA6ggAIagFAQDqCAAhqQUBAOoIACGqBQEA6ggAIasFEAD-CQAhrAUQAP4JACGtBRAA_gkAIRERAAC4CwAgIAAAkAoAIC8BAOoIACGrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHWBAIA7gkAIeMEAQCLCQAhgQUBAOoIACGmBQEA6ggAIacFAQDqCAAhqAUBAOoIACGpBQEA6ggAIaoFAQDqCAAhqwUQAP4JACGsBRAA_gkAIa0FEAD-CQAhBTwAAKoPACA9AACtDwAggwYAAKsPACCEBgAArA8AIIkGAAAvACAREQAAugsAICAAAKYKACAvAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAAB4wQBAAAAAYEFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBQEAAAABqgUBAAAAAasFEAAAAAGsBRAAAAABrQUQAAAAAQM8AACqDwAggwYAAKsPACCJBgAALwAgDKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHEBAEAAAABrgUBAAAAAa8FAQAAAAGwBQEAAAABsQUBAAAAAbIFAQAAAAGzBQEAAAABtAUBAAAAAQIAAADRAwAgPAAAuwsAIAMAAABWACA8AAC7CwAgPQAAvwsAIA4AAABWACA1AAC_CwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHEBAEA6ggAIa4FAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQDqCAAhsgUBAOoIACGzBQEA6ggAIbQFAQCLCQAhDKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxAQBAOoIACGuBQEA6ggAIa8FAQDqCAAhsAUBAOoIACGxBQEA6ggAIbIFAQDqCAAhswUBAOoIACG0BQEAiwkAIQ8ZAADHCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAAD8BALjBAEAAAAB9wQBAAAAAfgEAQAAAAH5BBAAAAAB-gQBAAAAAfwEAQAAAAH9BAEAAAAB_gQBAAAAAf8EQAAAAAGABUAAAAABAgAAAIkFACA8AADACwAgAwAAAEsAIDwAAMALACA9AADECwAgEQAAAEsAIBkAAMYLACA1AADECwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAAMUL_AQi4wQBAIsJACH3BAEA6ggAIfgEAQDqCAAh-QQQAP4JACH6BAEA6ggAIfwEAQCLCQAh_QQBAIsJACH-BAEA6ggAIf8EQACMCQAhgAVAAIwJACEPGQAAxgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADFC_wEIuMEAQCLCQAh9wQBAOoIACH4BAEA6ggAIfkEEAD-CQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhAYYGAAAA_AQCBTwAAKUPACA9AACoDwAggwYAAKYPACCEBgAApw8AIIkGAACVBAAgAzwAAKUPACCDBgAApg8AIIkGAACVBAAgCgEAANALACAdAADPCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAaUFQAAAAAGsBRAAAAAB1gUBAAAAAdcFAQAAAAECAAAAUgAgPAAAyAsAIAMAAABPACA8AADICwAgPQAAzAsAIAwAAABPACABAADOCwAgHQAAzQsAIDUAAMwLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIaUFQADrCAAhrAUQAP4JACHWBQEA6ggAIdcFAQDqCAAhCgEAAM4LACAdAADNCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACGlBUAA6wgAIawFEAD-CQAh1gUBAOoIACHXBQEA6ggAIQU8AACdDwAgPQAAow8AIIMGAACeDwAghAYAAKIPACCJBgAAxQIAIAU8AACbDwAgPQAAoA8AIIMGAACcDwAghAYAAJ8PACCJBgAAmgYAIAM8AACdDwAggwYAAJ4PACCJBgAAxQIAIAM8AACbDwAggwYAAJwPACCJBgAAmgYAIA2rBAEAAAABrgRAAAAAAa8EQAAAAAHKBAAAAPIEAu0EAQAAAAHuBAEAAAAB7wQBAAAAAfAEAQAAAAHyBEAAAAAB8wRAAAAAAfQEQAAAAAH1BAEAAAAB9gQBAAAAAQIAAAChBQAgPAAA0QsAIAMAAABNACA8AADRCwAgPQAA1QsAIA8AAABNACA1AADVCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAANYL8gQi7QQBAIsJACHuBAEAiwkAIe8EAQCLCQAh8AQBAIsJACHyBEAAjAkAIfMEQACMCQAh9ARAAIwJACH1BAEAiwkAIfYEAQCLCQAhDasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADWC_IEIu0EAQCLCQAh7gQBAIsJACHvBAEAiwkAIfAEAQCLCQAh8gRAAIwJACHzBEAAjAkAIfQEQACMCQAh9QQBAIsJACH2BAEAiwkAIQGGBgAAAPIEAgoaAADmCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACiBQLjBAEAAAAB-QQQAAAAAfoEAQAAAAGgBQAAAKAFAqIFgAAAAAECAAAAlQQAIDwAANcLACADAAAASQAgPAAA1wsAID0AANsLACAMAAAASQAgGgAA3gsAIDUAANsLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA3QuiBSLjBAEAiwkAIfkEEAD-CQAh-gQBAOoIACGgBQAA3AugBSKiBYAAAAABChoAAN4LACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA3QuiBSLjBAEAiwkAIfkEEAD-CQAh-gQBAOoIACGgBQAA3AugBSKiBYAAAAABAYYGAAAAoAUCAYYGAAAAogUCBzwAAN8LACA9AADiCwAggwYAAOALACCEBgAA4QsAIIcGAABLACCIBgAASwAgiQYAAIkFACAPGAAA5QsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcoEAAAA_AQC0QQBAAAAAeMEAQAAAAH4BAEAAAAB-QQQAAAAAfoEAQAAAAH8BAEAAAAB_QQBAAAAAf4EAQAAAAH_BEAAAAABgAVAAAAAAQIAAACJBQAgPAAA3wsAIAMAAABLACA8AADfCwAgPQAA4wsAIBEAAABLACAYAADkCwAgNQAA4wsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcoEAADFC_wEItEEAQDqCAAh4wQBAIsJACH4BAEA6ggAIfkEEAD-CQAh-gQBAOoIACH8BAEAiwkAIf0EAQCLCQAh_gQBAOoIACH_BEAAjAkAIYAFQACMCQAhDxgAAOQLACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAAxQv8BCLRBAEA6ggAIeMEAQCLCQAh-AQBAOoIACH5BBAA_gkAIfoEAQDqCAAh_AQBAIsJACH9BAEAiwkAIf4EAQDqCAAh_wRAAIwJACGABUAAjAkAIQU8AACWDwAgPQAAmQ8AIIMGAACXDwAghAYAAJgPACCJBgAAewAgAzwAAJYPACCDBgAAlw8AIIkGAAB7ACADPAAA3wsAIIMGAADgCwAgiQYAAIkFACAYEwAA7QsAIBkAAOgLACAaAADrCwAgGwAA6QsAIB4AAOoLACAfAADsCwAgIAAA7gsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcoEAAAAugUCrAUQAAAAAbUFAQAAAAG2BQEAAAABtwUBAAAAAbgFAQAAAAG6BRAAAAABuwUQAAAAAbwFEAAAAAG9BRAAAAABvgUBAAAAAb8FAQAAAAHABUAAAAABwQVAAAAAAQM8AADXCwAggwYAANgLACCJBgAAlQQAIAM8AADRCwAggwYAANILACCJBgAAoQUAIAM8AADICwAggwYAAMkLACCJBgAAUgAgAzwAAMALACCDBgAAwQsAIIkGAACJBQAgAzwAALsLACCDBgAAvAsAIIkGAADRAwAgBDwAALALADCDBgAAsQsAMIUGAACzCwAgiQYAAIgKADAEPAAApwsAMIMGAACoCwAwhQYAAKoLACCJBgAAlQoAMA-rBAEAAAABrgRAAAAAAa8EQAAAAAHVBAAAAMQFAowFAQAAAAHCBQEAAAABxQUAAADFBQLHBQAAAMcFAsgFAQAAAAHJBYAAAAABygUgAAAAAcsFQAAAAAHMBUAAAAABzQVAAAAAAc4FAQAAAAECAAAAeAAgPAAA_QsAIAMAAAB4ACA8AAD9CwAgPQAA_AsAIAE1AACVDwAwFAEAAOsGACCoBAAAsAgAMKkEAAB2ABCqBAAAsAgAMKsEAQAAAAGuBEAA6gYAIa8EQADqBgAhuwQBAKgHACHVBAAAsQjEBSKMBQEAhAcAIcIFAQCEBwAhxQUAALIIxQUixwUAALMIxwUiyAUBAIQHACHJBQAAqQcAIMoFIACJBwAhywVAAIYHACHMBUAAhgcAIc0FQACGBwAhzgUBAIUHACECAAAAeAAgNQAA_AsAIAIAAAD3CwAgNQAA-AsAIBOoBAAA9gsAMKkEAAD3CwAQqgQAAPYLADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAqAcAIdUEAACxCMQFIowFAQCEBwAhwgUBAIQHACHFBQAAsgjFBSLHBQAAswjHBSLIBQEAhAcAIckFAACpBwAgygUgAIkHACHLBUAAhgcAIcwFQACGBwAhzQVAAIYHACHOBQEAhQcAIROoBAAA9gsAMKkEAAD3CwAQqgQAAPYLADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAqAcAIdUEAACxCMQFIowFAQCEBwAhwgUBAIQHACHFBQAAsgjFBSLHBQAAswjHBSLIBQEAhAcAIckFAACpBwAgygUgAIkHACHLBUAAhgcAIcwFQACGBwAhzQVAAIYHACHOBQEAhQcAIQ-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHVBAAA-QvEBSKMBQEA6ggAIcIFAQDqCAAhxQUAAPoLxQUixwUAAPsLxwUiyAUBAOoIACHJBYAAAAABygUgAI8JACHLBUAAjAkAIcwFQACMCQAhzQVAAIwJACHOBQEAiwkAIQGGBgAAAMQFAgGGBgAAAMUFAgGGBgAAAMcFAg-rBAEA6ggAIa4EQADrCAAhrwRAAOsIACHVBAAA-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_gkAIdYFAQDqCAAh1wUBAOoIACEFPAAAiA8AID0AAIsPACCDBgAAiQ8AIIQGAACKDwAgiQYAAHsAIAoYAACfDAAgHQAAzwsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAdEEAQAAAAGlBUAAAAABrAUQAAAAAdYFAQAAAAHXBQEAAAABAzwAAIgPACCDBgAAiQ8AIIkGAAB7ACAMCAAAAOQFAqsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABxAQBAAAAAcoEAAAA5QUCvwUBAAAAAcIFAQAAAAHiBQEAAAAB5QVAAAAAAQIAAABvACA8AACtDAAgAwAAAG8AIDwAAK0MACA9AACsDAAgATUAAIcPADARAQAAuAgAIAgAALYI5AUiqAQAALQIADCpBAAAbQAQqgQAALQIADCrBAEAAAABrgRAAOoGACGvBEAA6gYAIbsEAQC1CAAhvwQBAIQHACHABAEAhAcAIcQEAQCFBwAhygQAALcI5QUivwUBAIUHACHCBQEAhAcAIeIFAQCEBwAh5QVAAIYHACECAAAAbwAgNQAArAwAIAIAAACoDAAgNQAAqQwAIBAIAAC2COQFIqgEAACnDAAwqQQAAKgMABCqBAAApwwAMKsEAQCoBwAhrgRAAOoGACGvBEAA6gYAIbsEAQC1CAAhvwQBAIQHACHABAEAhAcAIcQEAQCFBwAhygQAALcI5QUivwUBAIUHACHCBQEAhAcAIeIFAQCEBwAh5QVAAIYHACEQCAAAtgjkBSKoBAAApwwAMKkEAACoDAAQqgQAAKcMADCrBAEAqAcAIa4EQADqBgAhrwRAAOoGACG7BAEAtQgAIb8EAQCEBwAhwAQBAIQHACHEBAEAhQcAIcoEAAC3COUFIr8FAQCFBwAhwgUBAIQHACHiBQEAhAcAIeUFQACGBwAhDAgAAKoM5AUiqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcQEAQCLCQAhygQAAKsM5QUivwUBAIsJACHCBQEA6ggAIeIFAQDqCAAh5QVAAIwJACEBhgYAAADkBQIBhgYAAADlBQIMCAAAqgzkBSKrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhxAQBAIsJACHKBAAAqwzlBSK_BQEAiwkAIcIFAQDqCAAh4gUBAOoIACHlBUAAjAkAIQwIAAAA5AUCqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHEBAEAAAABygQAAADlBQK_BQEAAAABwgUBAAAAAeIFAQAAAAHlBUAAAAABD6sEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHEBAEAAAABrgUBAAAAAa8FAQAAAAGwBQEAAAABsQUBAAAAAbIFAQAAAAGzBQEAAAABtAUBAAAAAfkFAAAA-QUC-gUgAAAAAfsFIAAAAAECAAAAAQAgPAAAuwwAIAMAAAABACA8AAC7DAAgPQAAugwAIAE1AACGDwAwFAEAAOsGACCoBAAAuggAMKkEAABqABCqBAAAuggAMKsEAQAAAAGuBEAAhgcAIa8EQACGBwAhuwQBAKgHACHABAEAhAcAIcQEAQCEBwAhrgUBAIQHACGvBQEAhAcAIbAFAQCEBwAhsQUBAIUHACGyBQEAhAcAIbMFAQCFBwAhtAUBAIQHACH5BQAAuwj5BSL6BSAAvAgAIfsFIAC8CAAhAgAAAAEAIDUAALoMACACAAAAtgwAIDUAALcMACATqAQAALUMADCpBAAAtgwAEKoEAAC1DAAwqwQBAKgHACGuBEAAhgcAIa8EQACGBwAhuwQBAKgHACHABAEAhAcAIcQEAQCEBwAhrgUBAIQHACGvBQEAhAcAIbAFAQCEBwAhsQUBAIUHACGyBQEAhAcAIbMFAQCFBwAhtAUBAIQHACH5BQAAuwj5BSL6BSAAvAgAIfsFIAC8CAAhE6gEAAC1DAAwqQQAALYMABCqBAAAtQwAMKsEAQCoBwAhrgRAAIYHACGvBEAAhgcAIbsEAQCoBwAhwAQBAIQHACHEBAEAhAcAIa4FAQCEBwAhrwUBAIQHACGwBQEAhAcAIbEFAQCFBwAhsgUBAIQHACGzBQEAhQcAIbQFAQCEBwAh-QUAALsI-QUi-gUgALwIACH7BSAAvAgAIQ-rBAEA6ggAIa4EQACMCQAhrwRAAIwJACHABAEA6ggAIcQEAQDqCAAhrgUBAOoIACGvBQEA6ggAIbAFAQDqCAAhsQUBAIsJACGyBQEA6ggAIbMFAQCLCQAhtAUBAOoIACH5BQAAuAz5BSL6BSAAuQwAIfsFIAC5DAAhAYYGAAAA-QUCAYYGIAAAAAEPqwQBAOoIACGuBEAAjAkAIa8EQACMCQAhwAQBAOoIACHEBAEA6ggAIa4FAQDqCAAhrwUBAOoIACGwBQEA6ggAIbEFAQCLCQAhsgUBAOoIACGzBQEAiwkAIbQFAQDqCAAh-QUAALgM-QUi-gUgALkMACH7BSAAuQwAIQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxAQBAAAAAa4FAQAAAAGvBQEAAAABsAUBAAAAAbEFAQAAAAGyBQEAAAABswUBAAAAAbQFAQAAAAH5BQAAAPkFAvoFIAAAAAH7BSAAAAABBBMAAIIJACCrBAEAAAABrgRAAAAAAa8EQAAAAAECAAAAsgYAIDwAALwMACADAAAAaAAgPAAAvAwAID0AAMAMACAGAAAAaAAgEwAA9AgAIDUAAMAMACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACEEEwAA9AgAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIQUTAADSDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvQUQAAAAAQIAAADRAQAgPAAAwQwAIAMAAAADACA8AADBDAAgPQAAxQwAIAcAAAADACATAADGDAAgNQAAxQwAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb0FEAD-CQAhBRMAAMYMACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG9BRAA_gkAIQs8AADHDAAwPQAAywwAMIMGAADIDAAwhAYAAMkMADCFBgAAygwAIIYGAACrCgAwhwYAAKsKADCIBgAAqwoAMIkGAACrCgAwigYAAMwMADCLBgAArgoAMAYRAADRDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAaYFAQAAAAECAAAABwAgPAAA0AwAIAMAAAAHACA8AADQDAAgPQAAzgwAIAE1AACFDwAwAgAAAAcAIDUAAM4MACACAAAArwoAIDUAAM0MACAFqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh1gQCAO4JACGmBQEA6ggAIQYRAADPDAAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAh1gQCAO4JACGmBQEA6ggAIQU8AACADwAgPQAAgw8AIIMGAACBDwAghAYAAIIPACCJBgAALwAgBhEAANEMACCrBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAABpgUBAAAAAQM8AACADwAggwYAAIEPACCJBgAALwAgBDwAAMcMADCDBgAAyAwAMIUGAADKDAAgiQYAAKsKADADPAAAwQwAIIMGAADCDAAgiQYAANEBACADPAAAvAwAIIMGAAC9DAAgiQYAALIGACAEPAAArgwAMIMGAACvDAAwhQYAALEMACCJBgAAsgwAMAQ8AACgDAAwgwYAAKEMADCFBgAAowwAIIkGAACkDAAwBDwAAJIMADCDBgAAkwwAMIUGAACVDAAgiQYAAJYMADAEPAAAiQwAMIMGAACKDAAwhQYAAIwMACCJBgAAlQoAMAQ8AAD-CwAwgwYAAP8LADCFBgAAgQwAIIkGAADoCQAwBDwAAO8LADCDBgAA8AsAMIUGAADyCwAgiQYAAPMLADAEPAAAlAsAMIMGAACVCwAwhQYAAJcLACCJBgAAmAsAMAQ8AACICwAwgwYAAIkLADCFBgAAiwsAIIkGAACMCwAwBDwAAJwJADCDBgAAnQkAMIUGAACfCQAgiQYAAKAJADACAQAAgwkAIBMAAIQOACACAQAAgwkAIBMAAIQJACAAAAAAAAAAAAAAAAAAAAAAAAAABTwAAPsOACA9AAD-DgAggwYAAPwOACCEBgAA_Q4AIIkGAAAWACADPAAA-w4AIIMGAAD8DgAgiQYAABYAIAAAAAc8AAD2DgAgPQAA-Q4AIIMGAAD3DgAghAYAAPgOACCHBgAACwAgiAYAAAsAIIkGAAAPACADPAAA9g4AIIMGAAD3DgAgiQYAAA8AIAAAAAAAAAU8AADxDgAgPQAA9A4AIIMGAADyDgAghAYAAPMOACCJBgAAewAgAzwAAPEOACCDBgAA8g4AIIkGAAB7ACAMAQAAgwkAIBMAAKYOACAZAACIDQAgGgAAqg0AIBsAAKMOACAeAACkDgAgHwAApQ4AICAAAOMMACC-BQAAhQkAIL8FAACFCQAgwAUAAIUJACDBBQAAhQkAIAAAAAAAAxgAAIINACAaAACqDQAg4wQAAIUJACAAAAAAAAU8AADsDgAgPQAA7w4AIIMGAADtDgAghAYAAO4OACCJBgAAIQAgAzwAAOwOACCDBgAA7Q4AIIkGAAAhACAAAAAAAAAAAAAABTwAAOcOACA9AADqDgAggwYAAOgOACCEBgAA6Q4AIIkGAAAhACADPAAA5w4AIIMGAADoDgAgiQYAACEAIAAAAAAABzwAAOIOACA9AADlDgAggwYAAOMOACCEBgAA5A4AIIcGAAAJACCIBgAACQAgiQYAABYAIAM8AADiDgAggwYAAOMOACCJBgAAFgAgAAAAAAAFPAAA3Q4AID0AAOAOACCDBgAA3g4AIIQGAADfDgAgiQYAAHsAIAM8AADdDgAggwYAAN4OACCJBgAAewAgBxgAAIINACAZAACIDQAg4wQAAIUJACD8BAAAhQkAIP0EAACFCQAg_wQAAIUJACCABQAAhQkAIAAAAAU8AADYDgAgPQAA2w4AIIMGAADZDgAghAYAANoOACCJBgAAmgYAIAM8AADYDgAggwYAANkOACCJBgAAmgYAIAAAAAAAAAAABTwAANMOACA9AADWDgAggwYAANQOACCEBgAA1Q4AIIkGAAB7ACADPAAA0w4AIIMGAADUDgAgiQYAAHsAIAAAAAAABTwAAM4OACA9AADRDgAggwYAAM8OACCEBgAA0A4AIIkGAACaBgAgAzwAAM4OACCDBgAAzw4AIIkGAACaBgAgAAAABTwAAMkOACA9AADMDgAggwYAAMoOACCEBgAAyw4AIIkGAACaBgAgAzwAAMkOACCDBgAAyg4AIIkGAACaBgAgAAAAAAAFPAAAxA4AID0AAMcOACCDBgAAxQ4AIIQGAADGDgAgiQYAAC8AIAM8AADEDgAggwYAAMUOACCJBgAALwAgCQkAAKoOACAkAACoDgAgJQAAhA4AICYAAKYOACDbBAAAhQkAIIIFAACFCQAggwUAAIUJACCEBQAAhQkAIIYFAACFCQAgAAAAAAABhgYAAADWBQIAAAAAAAAAAAAAAYYGAAAA2gUCAYYGAAAA4gUCCzwAAOENADA9AADlDQAwgwYAAOINADCEBgAA4w0AMIUGAADkDQAghgYAAJYMADCHBgAAlgwAMIgGAACWDAAwiQYAAJYMADCKBgAA5g0AMIsGAACZDAAwCgEAANALACAYAACfDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAdEEAQAAAAGlBUAAAAABrAUQAAAAAdcFAQAAAAECAAAAUgAgPAAA6Q0AIAMAAABSACA8AADpDQAgPQAA6A0AIAE1AADDDgAwAgAAAFIAIDUAAOgNACACAAAAmgwAIDUAAOcNACAIqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHRBAEA6ggAIaUFQADrCAAhrAUQAP4JACHXBQEA6ggAIQoBAADOCwAgGAAAnQwAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAh0QQBAOoIACGlBUAA6wgAIawFEAD-CQAh1wUBAOoIACEKAQAA0AsAIBgAAJ8MACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAAB0QQBAAAAAaUFQAAAAAGsBRAAAAAB1wUBAAAAAQQ8AADhDQAwgwYAAOINADCFBgAA5A0AIIkGAACWDAAwAAAABzwAAL4OACA9AADBDgAggwYAAL8OACCEBgAAwA4AIIcGAABxACCIBgAAcQAgiQYAAJoGACADPAAAvg4AIIMGAAC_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_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACESqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHKBAAAAJkFAtoEAQAAAAHjBAEAAAABhQUQAAAAAYYFEAAAAAGWBQEAAAABlwUBAAAAAZkFIAAAAAGaBSAAAAABmwUgAAAAAZwFAQAAAAGdBQEAAAABngVAAAAAARweAADXDAAgIAAA2AwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAALkOACADAAAAcQAgPAAAuQ4AID0AAL0OACAeAAAAcQAgHgAAlQkAICAAAJYJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAL0OACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEcHgAA1wwAICAAANgMACAnAADTDAAgKAAA1AwAICkAANUMACArAADZDAAgLAAA2gwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AAC-DgAgAwAAAHEAIDwAAL4OACA9AADCDgAgHgAAAHEAIB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKwAAlwkAICwAAJgJACAtAACZCQAgLgAAmgkAIC8AAJsJACA1AADCDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEcHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhCKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHRBAEAAAABpQVAAAAAAawFEAAAAAHXBQEAAAABEwkAAI8NACAlAADJCgAgJgAAygoAIKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAHFBAEAAAABygQAAACLBQLbBAEAAAABgQUBAAAAAYIFAQAAAAGDBQEAAAABhAUBAAAAAYUFEAAAAAGGBRAAAAABhwUCAAAAAYgFAgAAAAGJBQIAAAABAgAAAC8AIDwAAMQOACADAAAALQAgPAAAxA4AID0AAMgOACAVAAAALQAgCQAAjg0AICUAAIIKACAmAACDCgAgNQAAyA4AIKsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhxQQBAOoIACHKBAAA_wmLBSLbBAEAiwkAIYEFAQDqCAAhggUBAIsJACGDBQEAiwkAIYQFAQCLCQAhhQUQAP4JACGGBRAAxAkAIYcFAgDuCQAhiAUCAO4JACGJBQIA7gkAIRMJAACODQAgJQAAggoAICYAAIMKACCrBAEA6ggAIa0EAQDqCAAhrgRAAOsIACGvBEAA6wgAIcUEAQDqCAAhygQAAP8JiwUi2wQBAIsJACGBBQEA6ggAIYIFAQCLCQAhgwUBAIsJACGEBQEAiwkAIYUFEAD-CQAhhgUQAMQJACGHBQIA7gkAIYgFAgDuCQAhiQUCAO4JACEcHgAA1wwAICAAANgMACAnAADTDAAgKAAA1AwAICkAANUMACAqAADWDAAgKwAA2QwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AADJDgAgAwAAAHEAIDwAAMkOACA9AADNDgAgHgAAAHEAIB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAtAACZCQAgLgAAmgkAIC8AAJsJACA1AADNDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEcHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAIC0AAJkJACAuAACaCQAgLwAAmwkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AANcMACAgAADYDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLgAA3AwAIC8AAN0MACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAAzg4AIAMAAABxACA8AADODgAgPQAA0g4AIB4AAABxACAeAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC4AAJoJACAvAACbCQAgNQAA0g4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLgAAmgkAIC8AAJsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRkBAADADQAgEwAA7QsAIBkAAOgLACAaAADrCwAgGwAA6QsAIB4AAOoLACAgAADuCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAcoEAAAAugUCrAUQAAAAAbUFAQAAAAG2BQEAAAABtwUBAAAAAbgFAQAAAAG6BRAAAAABuwUQAAAAAbwFEAAAAAG9BRAAAAABvgUBAAAAAb8FAQAAAAHABUAAAAABwQVAAAAAAQIAAAB7ACA8AADTDgAgAwAAAEcAIDwAANMOACA9AADXDgAgGwAAAEcAIAEAAL8NACATAAClCwAgGQAAoAsAIBoAAKMLACAbAAChCwAgHgAAogsAICAAAKYLACA1AADXDgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRkBAAC_DQAgEwAApQsAIBkAAKALACAaAACjCwAgGwAAoQsAIB4AAKILACAgAACmCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRweAADXDAAgIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACArAADZDAAgLAAA2gwAIC0AANsMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAANgOACADAAAAcQAgPAAA2A4AID0AANwOACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAICwAAJgJACAtAACZCQAgLwAAmwkAIDUAANwOACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEZAQAAwA0AIBMAAO0LACAaAADrCwAgGwAA6QsAIB4AAOoLACAfAADsCwAgIAAA7gsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHKBAAAALoFAqwFEAAAAAG1BQEAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABugUQAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FAQAAAAG_BQEAAAABwAVAAAAAAcEFQAAAAAECAAAAewAgPAAA3Q4AIAMAAABHACA8AADdDgAgPQAA4Q4AIBsAAABHACABAAC_DQAgEwAApQsAIBoAAKMLACAbAAChCwAgHgAAogsAIB8AAKQLACAgAACmCwAgNQAA4Q4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEZAQAAvw0AIBMAAKULACAaAACjCwAgGwAAoQsAIB4AAKILACAfAACkCwAgIAAApgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEKCAAA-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_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRkBAAC_DQAgEwAApQsAIBkAAKALACAaAACjCwAgHgAAogsAIB8AAKQLACAgAACmCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRQFAACCCwAgBgAAhwsAIAcAAIMLACAKAACECwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHGBAEAAAABygQAAADpBQLOBCAAAAAB4wQBAAAAAZYFAQAAAAGZBSAAAAABnAUBAAAAAZ0FAQAAAAHUBQIAAAAB5gUBAAAAAecFAQAAAAECAAAADwAgPAAA9g4AIAMAAAALACA8AAD2DgAgPQAA-g4AIBYAAAALACAFAACACwAgBgAAqAkAIAcAAKkJACAKAACqCQAgNQAA-g4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACHnBQEAiwkAIRQFAACACwAgBgAAqAkAIAcAAKkJACAKAACqCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEAiwkAIcYEAQCLCQAhygQAAKYJ6QUizgQgAI8JACHjBAEAiwkAIZYFAQCLCQAhmQUgAI8JACGcBQEAiwkAIZ0FAQCLCQAh1AUCAJAJACHmBQEA6ggAIecFAQCLCQAhCggAAPkMACAOAADsCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAeMEAQAAAAHkBAEAAAAB5gQAAADmBALnBCAAAAABAgAAABYAIDwAAPsOACADAAAACQAgPAAA-w4AID0AAP8OACAMAAAACQAgCAAA-AwAIA4AALkJACA1AAD_DgAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHjBAEAiwkAIeQEAQCLCQAh5gQAALYJ5gQi5wQgAI8JACEKCAAA-AwAIA4AALkJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIeMEAQCLCQAh5AQBAIsJACHmBAAAtgnmBCLnBCAAjwkAIRMJAACPDQAgJAAAyAoAICYAAMoKACCrBAEAAAABrQQBAAAAAa4EQAAAAAGvBEAAAAABxQQBAAAAAcoEAAAAiwUC2wQBAAAAAYEFAQAAAAGCBQEAAAABgwUBAAAAAYQFAQAAAAGFBRAAAAABhgUQAAAAAYcFAgAAAAGIBQIAAAABiQUCAAAAAQIAAAAvACA8AACADwAgAwAAAC0AIDwAAIAPACA9AACEDwAgFQAAAC0AIAkAAI4NACAkAACBCgAgJgAAgwoAIDUAAIQPACCrBAEA6ggAIa0EAQDqCAAhrgRAAOsIACGvBEAA6wgAIcUEAQDqCAAhygQAAP8JiwUi2wQBAIsJACGBBQEA6ggAIYIFAQCLCQAhgwUBAIsJACGEBQEAiwkAIYUFEAD-CQAhhgUQAMQJACGHBQIA7gkAIYgFAgDuCQAhiQUCAO4JACETCQAAjg0AICQAAIEKACAmAACDCgAgqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcoEAAD_CYsFItsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAA_gkAIYYFEADECQAhhwUCAO4JACGIBQIA7gkAIYkFAgDuCQAhBasEAQAAAAGuBEAAAAABrwRAAAAAAdYEAgAAAAGmBQEAAAABD6sEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHEBAEAAAABrgUBAAAAAa8FAQAAAAGwBQEAAAABsQUBAAAAAbIFAQAAAAGzBQEAAAABtAUBAAAAAfkFAAAA-QUC-gUgAAAAAfsFIAAAAAEMCAAAAOQFAqsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABxAQBAAAAAcoEAAAA5QUCvwUBAAAAAcIFAQAAAAHiBQEAAAAB5QVAAAAAARkBAADADQAgEwAA7QsAIBkAAOgLACAaAADrCwAgGwAA6QsAIB8AAOwLACAgAADuCwAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAcoEAAAAugUCrAUQAAAAAbUFAQAAAAG2BQEAAAABtwUBAAAAAbgFAQAAAAG6BRAAAAABuwUQAAAAAbwFEAAAAAG9BRAAAAABvgUBAAAAAb8FAQAAAAHABUAAAAABwQVAAAAAAQIAAAB7ACA8AACIDwAgAwAAAEcAIDwAAIgPACA9AACMDwAgGwAAAEcAIAEAAL8NACATAAClCwAgGQAAoAsAIBoAAKMLACAbAAChCwAgHwAApAsAICAAAKYLACA1AACMDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRkBAAC_DQAgEwAApQsAIBkAAKALACAaAACjCwAgGwAAoQsAIB8AAKQLACAgAACmCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIQirBAEAAAABrgRAAAAAAa8EQAAAAAHRBAEAAAABpQVAAAAAAawFEAAAAAHWBQEAAAAB1wUBAAAAAQurBAEAAAABrgRAAAAAAa8EQAAAAAHQBAEAAAAB0QQBAAAAAdIEAQAAAAHVBAAAANUEAtYEAgAAAAHXBAIAAAAB2AQCAAAAAdkEAQAAAAEZCwAAog0AIA8AANgKACAQAADZCgAgEQAA2goAIBUAANwKACAWAADdCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHKBAAAAJkFAtoEAQAAAAHjBAEAAAABhQUQAAAAAYYFEAAAAAGVBQEAAAABlgUBAAAAAZcFAQAAAAGZBSAAAAABmgUgAAAAAZsFIAAAAAGcBQEAAAABnQUBAAAAAZ4FQAAAAAECAAAAIQAgPAAAjw8AIAMAAAAfACA8AACPDwAgPQAAkw8AIBsAAAAfACALAAChDQAgDwAAxwkAIBAAAMgJACARAADJCQAgFQAAywkAIBYAAMwJACA1AACTDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEA6ggAIcoEAADFCZkFItoEAQCLCQAh4wQBAOoIACGFBRAAxAkAIYYFEADECQAhlQUBAIsJACGWBQEA6ggAIZcFAQDqCAAhmQUgAI8JACGaBSAAjwkAIZsFIACPCQAhnAUBAIsJACGdBQEAiwkAIZ4FQACMCQAhGQsAAKENACAPAADHCQAgEAAAyAkAIBEAAMkJACAVAADLCQAgFgAAzAkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAOoIACHKBAAAxQmZBSLaBAEAiwkAIeMEAQDqCAAhhQUQAMQJACGGBRAAxAkAIZUFAQCLCQAhlgUBAOoIACGXBQEA6ggAIZkFIACPCQAhmgUgAI8JACGbBSAAjwkAIZwFAQCLCQAhnQUBAIsJACGeBUAAjAkAIQqrBAEAAAABrQQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACQBQKLBQIAAAABjAUBAAAAAY0FAQAAAAGOBSAAAAABkAUCAAAAAQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHVBAAAAMQFAowFAQAAAAHCBQEAAAABxQUAAADFBQLHBQAAAMcFAsgFAQAAAAHJBYAAAAABygUgAAAAAcsFQAAAAAHMBUAAAAABzQVAAAAAAc4FAQAAAAEZAQAAwA0AIBMAAO0LACAZAADoCwAgGwAA6QsAIB4AAOoLACAfAADsCwAgIAAA7gsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHKBAAAALoFAqwFEAAAAAG1BQEAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABugUQAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FAQAAAAG_BQEAAAABwAVAAAAAAcEFQAAAAAECAAAAewAgPAAAlg8AIAMAAABHACA8AACWDwAgPQAAmg8AIBsAAABHACABAAC_DQAgEwAApQsAIBkAAKALACAbAAChCwAgHgAAogsAIB8AAKQLACAgAACmCwAgNQAAmg8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEZAQAAvw0AIBMAAKULACAZAACgCwAgGwAAoQsAIB4AAKILACAfAACkCwAgIAAApgsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEcIAAA2AwAICcAANMMACAoAADUDAAgKQAA1QwAICoAANYMACArAADZDAAgLAAA2gwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AACbDwAgEasEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHKBAAAAOIFAtUEAAAA2gUC4wQBAAAAAekEEAAAAAGkBUAAAAAB2AUBAAAAAdoFEAAAAAHbBRAAAAAB3AUCAAAAAd0FAgAAAAHeBQIAAAAB3wVAAAAAAeAFIAAAAAECAAAAxQIAIDwAAJ0PACADAAAAcQAgPAAAmw8AID0AAKEPACAeAAAAcQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAKEPACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRwgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEDAAAAyAIAIDwAAJ0PACA9AACkDwAgEwAAAMgCACA1AACkDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHKBAAA3w3iBSLVBAAA3g3aBSLjBAEAiwkAIekEEAD-CQAhpAVAAIwJACHYBQEA6ggAIdoFEADECQAh2wUQAMQJACHcBQIAkAkAId0FAgCQCQAh3gUCAJAJACHfBUAAjAkAIeAFIACPCQAhEasEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhygQAAN8N4gUi1QQAAN4N2gUi4wQBAIsJACHpBBAA_gkAIaQFQACMCQAh2AUBAOoIACHaBRAAxAkAIdsFEADECQAh3AUCAJAJACHdBQIAkAkAId4FAgCQCQAh3wVAAIwJACHgBSAAjwkAIQsYAACpDQAgqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAACiBQLRBAEAAAAB4wQBAAAAAfkEEAAAAAH6BAEAAAABoAUAAACgBQKiBYAAAAABAgAAAJUEACA8AAClDwAgAwAAAEkAIDwAAKUPACA9AACpDwAgDQAAAEkAIBgAAKgNACA1AACpDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhygQAAN0LogUi0QQBAOoIACHjBAEAiwkAIfkEEAD-CQAh-gQBAOoIACGgBQAA3AugBSKiBYAAAAABCxgAAKgNACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHKBAAA3QuiBSLRBAEA6ggAIeMEAQCLCQAh-QQQAP4JACH6BAEA6ggAIaAFAADcC6AFIqIFgAAAAAETCQAAjw0AICQAAMgKACAlAADJCgAgqwQBAAAAAa0EAQAAAAGuBEAAAAABrwRAAAAAAcUEAQAAAAHKBAAAAIsFAtsEAQAAAAGBBQEAAAABggUBAAAAAYMFAQAAAAGEBQEAAAABhQUQAAAAAYYFEAAAAAGHBQIAAAABiAUCAAAAAYkFAgAAAAECAAAALwAgPAAAqg8AIAMAAAAtACA8AACqDwAgPQAArg8AIBUAAAAtACAJAACODQAgJAAAgQoAICUAAIIKACA1AACuDwAgqwQBAOoIACGtBAEA6ggAIa4EQADrCAAhrwRAAOsIACHFBAEA6ggAIcoEAAD_CYsFItsEAQCLCQAhgQUBAOoIACGCBQEAiwkAIYMFAQCLCQAhhAUBAIsJACGFBRAA_gkAIYYFEADECQAhhwUCAO4JACGIBQIA7gkAIYkFAgDuCQAhEwkAAI4NACAkAACBCgAgJQAAggoAIKsEAQDqCAAhrQQBAOoIACGuBEAA6wgAIa8EQADrCAAhxQQBAOoIACHKBAAA_wmLBSLbBAEAiwkAIYEFAQDqCAAhggUBAIsJACGDBQEAiwkAIYQFAQCLCQAhhQUQAP4JACGGBRAAxAkAIYcFAgDuCQAhiAUCAO4JACGJBQIA7gkAIQ8vAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHWBAIAAAAB4wQBAAAAAYEFAQAAAAGmBQEAAAABpwUBAAAAAagFAQAAAAGpBQEAAAABqgUBAAAAAasFEAAAAAGsBRAAAAABrQUQAAAAAQurBAEAAAABrgRAAAAAAa8EQAAAAAHQBAEAAAAB0gQBAAAAAdMEAQAAAAHVBAAAANUEAtYEAgAAAAHXBAIAAAAB2AQCAAAAAdkEAQAAAAERqwQBAAAAAa4EQAAAAAGvBEAAAAABygQAAAC6BQKsBRAAAAABtQUBAAAAAbYFAQAAAAG3BQEAAAABuAUBAAAAAboFEAAAAAG7BRAAAAABvAUQAAAAAb0FEAAAAAG-BQEAAAABvwUBAAAAAcAFQAAAAAHBBUAAAAABBasEAQAAAAGuBEAAAAABowUBAAAAAaQFQAAAAAGlBUAAAAABFAUAAIILACAGAACHCwAgCgAAhAsAIAsAAIULACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOkFAs4EIAAAAAHjBAEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHmBQEAAAAB5wUBAAAAAQIAAAAPACA8AACzDwAgHB4AANcMACAgAADYDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAAtQ8AIAMAAABxACA8AAC1DwAgPQAAuQ8AIB4AAABxACAeAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgNQAAuQ8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOkFAs4EIAAAAAHjBAEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHmBQEAAAABGQsAAKINACAPAADYCgAgEAAA2QoAIBEAANoKACASAADbCgAgFQAA3AoAIKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABygQAAACZBQLaBAEAAAAB4wQBAAAAAYUFEAAAAAGGBRAAAAABlQUBAAAAAZYFAQAAAAGXBQEAAAABmQUgAAAAAZoFIAAAAAGbBSAAAAABnAUBAAAAAZ0FAQAAAAGeBUAAAAABAgAAACEAIDwAALsPACADAAAAHwAgPAAAuw8AID0AAL8PACAbAAAAHwAgCwAAoQ0AIA8AAMcJACAQAADICQAgEQAAyQkAIBIAAMoJACAVAADLCQAgNQAAvw8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAOoIACHKBAAAxQmZBSLaBAEAiwkAIeMEAQDqCAAhhQUQAMQJACGGBRAAxAkAIZUFAQCLCQAhlgUBAOoIACGXBQEA6ggAIZkFIACPCQAhmgUgAI8JACGbBSAAjwkAIZwFAQCLCQAhnQUBAIsJACGeBUAAjAkAIRkLAAChDQAgDwAAxwkAIBAAAMgJACARAADJCQAgEgAAygkAIBUAAMsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQDqCAAhygQAAMUJmQUi2gQBAIsJACHjBAEA6ggAIYUFEADECQAhhgUQAMQJACGVBQEAiwkAIZYFAQDqCAAhlwUBAOoIACGZBSAAjwkAIZoFIACPCQAhmwUgAI8JACGcBQEAiwkAIZ0FAQCLCQAhngVAAIwJACECqwQBAAAAAa0EAQAAAAEEDYAAAAABqwQBAAAAAdsEAQAAAAHcBAIAAAABEKsEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHKBAAAAO8FAuMEAQAAAAGTBQEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHqBQEAAAAB6wUBAAAAAewFAQAAAAHtBQEAAAABAgAAALkBACA8AADCDwAgCKsEAQAAAAGuBEAAAAABrwRAAAAAAdwEAgAAAAGRBQEAAAABkgUBAAAAAZMFAQAAAAGUBSAAAAABEhEAALoLACAYAAClCgAgLwEAAAABqwQBAAAAAa4EQAAAAAGvBEAAAAAB0QQBAAAAAdYEAgAAAAHjBAEAAAABgQUBAAAAAaYFAQAAAAGnBQEAAAABqAUBAAAAAakFAQAAAAGqBQEAAAABqwUQAAAAAawFEAAAAAGtBRAAAAABAgAAAFoAIDwAAMUPACADAAAAWAAgPAAAxQ8AID0AAMkPACAUAAAAWAAgEQAAuAsAIBgAAI8KACAvAQDqCAAhNQAAyQ8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIdEEAQDqCAAh1gQCAO4JACHjBAEAiwkAIYEFAQDqCAAhpgUBAOoIACGnBQEA6ggAIagFAQDqCAAhqQUBAOoIACGqBQEA6ggAIasFEAD-CQAhrAUQAP4JACGtBRAA_gkAIRIRAAC4CwAgGAAAjwoAIC8BAOoIACGrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHRBAEA6ggAIdYEAgDuCQAh4wQBAIsJACGBBQEA6ggAIaYFAQDqCAAhpwUBAOoIACGoBQEA6ggAIakFAQDqCAAhqgUBAOoIACGrBRAA_gkAIawFEAD-CQAhrQUQAP4JACELqwQBAAAAAa4EQAAAAAGvBEAAAAAB0QQBAAAAAdIEAQAAAAHTBAEAAAAB1QQAAADVBALWBAIAAAAB1wQCAAAAAdgEAgAAAAHZBAEAAAABBgEAAIMOACCrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABvQUQAAAAAQIAAADRAQAgPAAAyw8AIAMAAAADACA8AADLDwAgPQAAzw8AIAgAAAADACABAACCDgAgNQAAzw8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhvQUQAP4JACEGAQAAgg4AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhvQUQAP4JACEFqwQBAAAAAa4EQAAAAAGvBEAAAAAB1gQCAAAAAekFAQAAAAEZAQAAwA0AIBkAAOgLACAaAADrCwAgGwAA6QsAIB4AAOoLACAfAADsCwAgIAAA7gsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHKBAAAALoFAqwFEAAAAAG1BQEAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABugUQAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FAQAAAAG_BQEAAAABwAVAAAAAAcEFQAAAAAECAAAAewAgPAAA0Q8AIBweAADXDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICsAANkMACAsAADaDAAgLQAA2wwAIC4AANwMACAvAADdDAAgqwQBAAAAAa4EQAAAAAGvBEAAAAABvwQBAAAAAcAEAQAAAAHBBAEAAAABwgQBAAAAAcMEQAAAAAHEBAEAAAABxQQBAAAAAcYEAQAAAAHIBAAAAMgEAsoEAAAAygQCywRAAAAAAcwEQAAAAAHNBEAAAAABzgQgAAAAAc8EAgAAAAECAAAAmgYAIDwAANMPACAZAQAAwA0AIBMAAO0LACAZAADoCwAgGgAA6wsAIBsAAOkLACAeAADqCwAgHwAA7AsAIKsEAQAAAAGuBEAAAAABrwRAAAAAAbsEAQAAAAHKBAAAALoFAqwFEAAAAAG1BQEAAAABtgUBAAAAAbcFAQAAAAG4BQEAAAABugUQAAAAAbsFEAAAAAG8BRAAAAABvQUQAAAAAb4FAQAAAAG_BQEAAAABwAVAAAAAAcEFQAAAAAECAAAAewAgPAAA1Q8AIAgRAADMDQAgqwQBAAAAAa4EQAAAAAGvBEAAAAABpgUBAAAAAc8FAgAAAAHQBQIAAAAB0QUCAAAAAQIAAACNAwAgPAAA1w8AIAMAAABxACA8AADTDwAgPQAA2w8AIB4AAABxACAeAACVCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgNQAA2w8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAnAACRCQAgKAAAkgkAICkAAJMJACAqAACUCQAgKwAAlwkAICwAAJgJACAtAACZCQAgLgAAmgkAIC8AAJsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIQMAAABHACA8AADVDwAgPQAA3g8AIBsAAABHACABAAC_DQAgEwAApQsAIBkAAKALACAaAACjCwAgGwAAoQsAIB4AAKILACAfAACkCwAgNQAA3g8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEZAQAAvw0AIBMAAKULACAZAACgCwAgGgAAowsAIBsAAKELACAeAACiCwAgHwAApAsAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhygQAAJ4LugUirAUQAP4JACG1BQEA6ggAIbYFAQDqCAAhtwUBAOoIACG4BQEA6ggAIboFEAD-CQAhuwUQAP4JACG8BRAA_gkAIb0FEAD-CQAhvgUBAIsJACG_BQEAiwkAIcAFQACMCQAhwQVAAIwJACEDAAAAQQAgPAAA1w8AID0AAOEPACAKAAAAQQAgEQAAyw0AIDUAAOEPACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACGmBQEA6ggAIc8FAgDuCQAh0AUCAO4JACHRBQIA7gkAIQgRAADLDQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhpgUBAOoIACHPBQIA7gkAIdAFAgDuCQAh0QUCAO4JACELqwQBAAAAAa4EQAAAAAGvBEAAAAAB0AQBAAAAAdEEAQAAAAHTBAEAAAAB1QQAAADVBALWBAIAAAAB1wQCAAAAAdgEAgAAAAHZBAEAAAABAwAAAEcAIDwAANEPACA9AADlDwAgGwAAAEcAIAEAAL8NACAZAACgCwAgGgAAowsAIBsAAKELACAeAACiCwAgHwAApAsAICAAAKYLACA1AADlDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIRkBAAC_DQAgGQAAoAsAIBoAAKMLACAbAAChCwAgHgAAogsAIB8AAKQLACAgAACmCwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhuwQBAOoIACHKBAAAngu6BSKsBRAA_gkAIbUFAQDqCAAhtgUBAOoIACG3BQEA6ggAIbgFAQDqCAAhugUQAP4JACG7BRAA_gkAIbwFEAD-CQAhvQUQAP4JACG-BQEAiwkAIb8FAQCLCQAhwAVAAIwJACHBBUAAjAkAIQ8vAQAAAAGrBAEAAAABrgRAAAAAAa8EQAAAAAHRBAEAAAAB1gQCAAAAAeMEAQAAAAGBBQEAAAABpwUBAAAAAagFAQAAAAGpBQEAAAABqgUBAAAAAasFEAAAAAGsBRAAAAABrQUQAAAAAQ-rBAEAAAABrgRAAAAAAa8EQAAAAAHFBAEAAAABygQAAACLBQLbBAEAAAABgQUBAAAAAYIFAQAAAAGDBQEAAAABhAUBAAAAAYUFEAAAAAGGBRAAAAABhwUCAAAAAYgFAgAAAAGJBQIAAAABHB4AANcMACAgAADYDAAgJwAA0wwAICgAANQMACApAADVDAAgKgAA1gwAICwAANoMACAtAADbDAAgLgAA3AwAIC8AAN0MACCrBAEAAAABrgRAAAAAAa8EQAAAAAG_BAEAAAABwAQBAAAAAcEEAQAAAAHCBAEAAAABwwRAAAAAAcQEAQAAAAHFBAEAAAABxgQBAAAAAcgEAAAAyAQCygQAAADKBALLBEAAAAABzARAAAAAAc0EQAAAAAHOBCAAAAABzwQCAAAAAQIAAACaBgAgPAAA6A8AIAMAAABxACA8AADoDwAgPQAA7A8AIB4AAABxACAeAACVCQAgIAAAlgkAICcAAJEJACAoAACSCQAgKQAAkwkAICoAAJQJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgNQAA7A8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIb8EAQDqCAAhwAQBAOoIACHBBAEAiwkAIcIEAQCLCQAhwwRAAIwJACHEBAEAiwkAIcUEAQCLCQAhxgQBAIsJACHIBAAAjQnIBCLKBAAAjgnKBCLLBEAAjAkAIcwEQACMCQAhzQRAAIwJACHOBCAAjwkAIc8EAgCQCQAhHB4AAJUJACAgAACWCQAgJwAAkQkAICgAAJIJACApAACTCQAgKgAAlAkAICwAAJgJACAtAACZCQAgLgAAmgkAIC8AAJsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIQqrBAEAAAABrgRAAAAAAa8EQAAAAAG7BAEAAAABygQAAACQBQKLBQIAAAABjAUBAAAAAY0FAQAAAAGOBSAAAAABkAUCAAAAAQSrBAEAAAABrAQBAAAAAa4EQAAAAAGvBEAAAAABFAUAAIILACAGAACHCwAgBwAAgwsAIAsAAIULACCrBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAABxQQBAAAAAcYEAQAAAAHKBAAAAOkFAs4EIAAAAAHjBAEAAAABlgUBAAAAAZkFIAAAAAGcBQEAAAABnQUBAAAAAdQFAgAAAAHmBQEAAAAB5wUBAAAAAQIAAAAPACA8AADvDwAgAwAAAAsAIDwAAO8PACA9AADzDwAgFgAAAAsAIAUAAIALACAGAACoCQAgBwAAqQkAIAsAAKsJACA1AADzDwAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEAiwkAIcYEAQCLCQAhygQAAKYJ6QUizgQgAI8JACHjBAEAiwkAIZYFAQCLCQAhmQUgAI8JACGcBQEAiwkAIZ0FAQCLCQAh1AUCAJAJACHmBQEA6ggAIecFAQCLCQAhFAUAAIALACAGAACoCQAgBwAAqQkAIAsAAKsJACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcUEAQCLCQAhxgQBAIsJACHKBAAApgnpBSLOBCAAjwkAIeMEAQCLCQAhlgUBAIsJACGZBSAAjwkAIZwFAQCLCQAhnQUBAIsJACHUBQIAkAkAIeYFAQDqCAAh5wUBAIsJACECqwQBAAAAAeQEAQAAAAEDAAAAJQAgPAAAwg8AID0AAPcPACASAAAAJQAgNQAA9w8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhygQAAIoO7wUi4wQBAIsJACGTBQEA6ggAIZYFAQDqCAAhmQUgAI8JACGcBQEAiwkAIZ0FAQCLCQAh1AUCAO4JACHqBQEA6ggAIesFAQCLCQAh7AUBAIsJACHtBQEAiwkAIRCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACHABAEA6ggAIcoEAACKDu8FIuMEAQCLCQAhkwUBAOoIACGWBQEA6ggAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgDuCQAh6gUBAOoIACHrBQEAiwkAIewFAQCLCQAh7QUBAIsJACESqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHKBAAAAJkFAuMEAQAAAAGFBRAAAAABhgUQAAAAAZUFAQAAAAGWBQEAAAABlwUBAAAAAZkFIAAAAAGaBSAAAAABmwUgAAAAAZwFAQAAAAGdBQEAAAABngVAAAAAAQerBAEAAAABrgRAAAAAAa8EQAAAAAHABAEAAAAB4wQBAAAAAeYEAAAA5gQC5wQgAAAAAQMAAAALACA8AACzDwAgPQAA_A8AIBYAAAALACAFAACACwAgBgAAqAkAIAoAAKoJACALAACrCQAgNQAA_A8AIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAIsJACHGBAEAiwkAIcoEAACmCekFIs4EIACPCQAh4wQBAIsJACGWBQEAiwkAIZkFIACPCQAhnAUBAIsJACGdBQEAiwkAIdQFAgCQCQAh5gUBAOoIACHnBQEAiwkAIRQFAACACwAgBgAAqAkAIAoAAKoJACALAACrCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEAiwkAIcYEAQCLCQAhygQAAKYJ6QUizgQgAI8JACHjBAEAiwkAIZYFAQCLCQAhmQUgAI8JACGcBQEAiwkAIZ0FAQCLCQAh1AUCAJAJACHmBQEA6ggAIecFAQCLCQAhD6sEAQAAAAGuBEAAAAABrwRAAAAAAcAEAQAAAAHFBAEAAAABxgQBAAAAAcoEAAAA6QUCzgQgAAAAAeMEAQAAAAGWBQEAAAABmQUgAAAAAZwFAQAAAAGdBQEAAAAB1AUCAAAAAecFAQAAAAEcHgAA1wwAICAAANgMACAnAADTDAAgKQAA1QwAICoAANYMACArAADZDAAgLAAA2gwAIC0AANsMACAuAADcDAAgLwAA3QwAIKsEAQAAAAGuBEAAAAABrwRAAAAAAb8EAQAAAAHABAEAAAABwQQBAAAAAcIEAQAAAAHDBEAAAAABxAQBAAAAAcUEAQAAAAHGBAEAAAAByAQAAADIBALKBAAAAMoEAssEQAAAAAHMBEAAAAABzQRAAAAAAc4EIAAAAAHPBAIAAAABAgAAAJoGACA8AAD-DwAgBKsEAQAAAAGtBAEAAAABrgRAAAAAAa8EQAAAAAEDAAAAcQAgPAAA_g8AID0AAIMQACAeAAAAcQAgHgAAlQkAICAAAJYJACAnAACRCQAgKQAAkwkAICoAAJQJACArAACXCQAgLAAAmAkAIC0AAJkJACAuAACaCQAgLwAAmwkAIDUAAIMQACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG_BAEA6ggAIcAEAQDqCAAhwQQBAIsJACHCBAEAiwkAIcMEQACMCQAhxAQBAIsJACHFBAEAiwkAIcYEAQCLCQAhyAQAAI0JyAQiygQAAI4JygQiywRAAIwJACHMBEAAjAkAIc0EQACMCQAhzgQgAI8JACHPBAIAkAkAIRweAACVCQAgIAAAlgkAICcAAJEJACApAACTCQAgKgAAlAkAICsAAJcJACAsAACYCQAgLQAAmQkAIC4AAJoJACAvAACbCQAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhvwQBAOoIACHABAEA6ggAIcEEAQCLCQAhwgQBAIsJACHDBEAAjAkAIcQEAQCLCQAhxQQBAIsJACHGBAEAiwkAIcgEAACNCcgEIsoEAACOCcoEIssEQACMCQAhzARAAIwJACHNBEAAjAkAIc4EIACPCQAhzwQCAJAJACEZCwAAog0AIA8AANgKACAQAADZCgAgEQAA2goAIBIAANsKACAWAADdCgAgqwQBAAAAAa4EQAAAAAGvBEAAAAABwAQBAAAAAcUEAQAAAAHKBAAAAJkFAtoEAQAAAAHjBAEAAAABhQUQAAAAAYYFEAAAAAGVBQEAAAABlgUBAAAAAZcFAQAAAAGZBSAAAAABmgUgAAAAAZsFIAAAAAGcBQEAAAABnQUBAAAAAZ4FQAAAAAECAAAAIQAgPAAAhBAAIAUBAACBCQAgqwQBAAAAAa4EQAAAAAGvBEAAAAABuwQBAAAAAQIAAACyBgAgPAAAhhAAIAMAAAAfACA8AACEEAAgPQAAihAAIBsAAAAfACALAAChDQAgDwAAxwkAIBAAAMgJACARAADJCQAgEgAAygkAIBYAAMwJACA1AACKEAAgqwQBAOoIACGuBEAA6wgAIa8EQADrCAAhwAQBAOoIACHFBAEA6ggAIcoEAADFCZkFItoEAQCLCQAh4wQBAOoIACGFBRAAxAkAIYYFEADECQAhlQUBAIsJACGWBQEA6ggAIZcFAQDqCAAhmQUgAI8JACGaBSAAjwkAIZsFIACPCQAhnAUBAIsJACGdBQEAiwkAIZ4FQACMCQAhGQsAAKENACAPAADHCQAgEAAAyAkAIBEAAMkJACASAADKCQAgFgAAzAkAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIcAEAQDqCAAhxQQBAOoIACHKBAAAxQmZBSLaBAEAiwkAIeMEAQDqCAAhhQUQAMQJACGGBRAAxAkAIZUFAQCLCQAhlgUBAOoIACGXBQEA6ggAIZkFIACPCQAhmgUgAI8JACGbBSAAjwkAIZwFAQCLCQAhnQUBAIsJACGeBUAAjAkAIQMAAABoACA8AACGEAAgPQAAjRAAIAcAAABoACABAADzCAAgNQAAjRAAIKsEAQDqCAAhrgRAAOsIACGvBEAA6wgAIbsEAQDqCAAhBQEAAPMIACCrBAEA6ggAIa4EQADrCAAhrwRAAOsIACG7BAEA6ggAIQEBAAIMDAAoHnMbIHQWJwQDKGkSKWwBKnAlK3UQLHkmLXwXLoABJy-BAQgDAQACDAAkEwgEAgQAAxEABQUJAAYMACMkQhUlYwQmZB8ICwoHDAAUDyYNECwPETAFEjQQFTgRFjsJBAgMCAwADA0eCw4iBgYFAAIGDQgHEAgKFAkLFwcMAAoCCAAICQAGAwcYAAoZAAsaAAELAAcCDSMADiQAAgwADg4nBgEOKAABCQAGAgEAAgkABgIJAAYUABIDAQACDAATEzkRARM6AAUQPAARPQASPgAVPwAWQAADDAAiEQAFI0YWBBcAFRhIFyFhHyIAAgkBAAIMACETWx8ZShgaVRkbThoeUBsfVx4gXhYCGAAXGkwZAhgAFxkAGAEYABcDAQACGAAXHQAcAgwAHRxTGwEcVAABGAAXBAwAIBEABRgAFyBcFgEgXQACE18AIGAAASNiAAIlZQAmZgABE2cAAQFyAgEBAAIBAQACCR6EAQAghQEAKYIBACqDAQArhgEALIcBAC2IAQAuiQEAL4oBAAABAQACAQEAAgMMAC1CAC5DAC8AAAADDAAtQgAuQwAvAAAABQwANUIAOEMAOVQANlUANwAAAAAABQwANUIAOEMAOVQANlUANwAABQwAPkIAQUMAQlQAP1UAQAAAAAAABQwAPkIAQUMAQlQAP1UAQAEBAAIBAQACBQwAR0IASkMAS1QASFUASQAAAAAABQwAR0IASkMAS1QASFUASQIEAAMRAAUCBAADEQAFBQwAUEIAU0MAVFQAUVUAUgAAAAAABQwAUEIAU0MAVFQAUVUAUgIFAAIGiQIIAgUAAgaPAggFDABZQgBcQwBdVABaVQBbAAAAAAAFDABZQgBcQwBdVABaVQBbAggACAkABgIIAAgJAAYDDABiQgBjQwBkAAAAAwwAYkIAY0MAZAEBtwICAQG9AgIDDABpQgBqQwBrAAAAAwwAaUIAakMAawAABQwAcEIAc0MAdFQAcVUAcgAAAAAABQwAcEIAc0MAdFQAcVUAcgMBAAIYABcdABwDAQACGAAXHQAcBQwAeUIAfEMAfVQAelUAewAAAAAABQwAeUIAfEMAfVQAelUAewAAAAUMAIMBQgCGAUMAhwFUAIQBVQCFAQAAAAAABQwAgwFCAIYBQwCHAVQAhAFVAIUBAREABQERAAUFDACMAUIAjwFDAJABVACNAVUAjgEAAAAAAAUMAIwBQgCPAUMAkAFUAI0BVQCOAQEBAAIBAQACAwwAlQFCAJYBQwCXAQAAAAMMAJUBQgCWAUMAlwEBAQACAQEAAgUMAJwBQgCfAUMAoAFUAJ0BVQCeAQAAAAAABQwAnAFCAJ8BQwCgAVQAnQFVAJ4BARgAFwEYABcDDAClAUIApgFDAKcBAAAAAwwApQFCAKYBQwCnAQIRAAUYABcCEQAFGAAXBQwArAFCAK8BQwCwAVQArQFVAK4BAAAAAAAFDACsAUIArwFDALABVACtAVUArgEBAQACAQEAAgMMALUBQgC2AUMAtwEAAAADDAC1AUIAtgFDALcBARgAFwEYABcFDAC8AUIAvwFDAMABVAC9AVUAvgEAAAAAAAUMALwBQgC_AUMAwAFUAL0BVQC-AQILtwQHD7gEDQILvgQHD78EDQUMAMUBQgDIAUMAyQFUAMYBVQDHAQAAAAAABQwAxQFCAMgBQwDJAVQAxgFVAMcBAQkABgEJAAYFDADOAUIA0QFDANIBVADPAVUA0AEAAAAAAAUMAM4BQgDRAUMA0gFUAM8BVQDQAQIBAAIJAAYCAQACCQAGBQwA1wFCANoBQwDbAVQA2AFVANkBAAAAAAAFDADXAUIA2gFDANsBVADYAVUA2QEBCQAGAQkABgUMAOABQgDjAUMA5AFUAOEBVQDiAQAAAAAABQwA4AFCAOMBQwDkAVQA4QFVAOIBAhgAFxkAGAIYABcZABgFDADpAUIA7AFDAO0BVADqAVUA6wEAAAAAAAUMAOkBQgDsAUMA7QFUAOoBVQDrAQEYABcBGAAXAwwA8gFCAPMBQwD0AQAAAAMMAPIBQgDzAUMA9AEAAAADDAD6AUIA-wFDAPwBAAAAAwwA-gFCAPsBQwD8AQEI3AUIAQjiBQgDDACBAkIAggJDAIMCAAAAAwwAgQJCAIICQwCDAgELAAcBCwAHBQwAiAJCAIsCQwCMAlQAiQJVAIoCAAAAAAAFDACIAkIAiwJDAIwCVACJAlUAigIEFwAVGIoGFyGLBh8iAAIEFwAVGJEGFyGSBh8iAAIFDACRAkIAlAJDAJUCVACSAlUAkwIAAAAAAAUMAJECQgCUAkMAlQJUAJICVQCTAgAABQwAmgJCAJ0CQwCeAlQAmwJVAJwCAAAAAAAFDACaAkIAnQJDAJ4CVACbAlUAnAIBAQACAQEAAgMMAKMCQgCkAkMApQIAAAADDACjAkIApAJDAKUCAgkABhQAEgIJAAYUABIDDACqAkIAqwJDAKwCAAAAAwwAqgJCAKsCQwCsAjACATGLAQEyjAEBM40BATSOAQE2kAEBN5IBKTiTASo5lQEBOpcBKTuYASs-mQEBP5oBAUCbASlEngEsRZ8BMEahATFHogExSKUBMUmmATFKpwExS6kBMUyrASlNrAEyTq4BMU-wASlQsQEzUbIBMVKzATFTtAEpVrcBNFe4ATpYugENWbsBDVq9AQ1bvgENXL8BDV3BAQ1ewwEpX8QBO2DGAQ1hyAEpYskBPGPKAQ1kywENZcwBKWbPAT1n0AFDaNIBA2nTAQNq1QEDa9YBA2zXAQNt2QEDbtsBKW_cAURw3gEDceABKXLhAUVz4gEDdOMBA3XkASl25wFGd-gBTHjpAQR56gEEeusBBHvsAQR87QEEfe8BBH7xASl_8gFNgAH0AQSBAfYBKYIB9wFOgwH4AQSEAfkBBIUB-gEphgH9AU-HAf4BVYgB_wEIiQGAAgiKAYECCIsBggIIjAGDAgiNAYUCCI4BhwIpjwGIAlaQAYsCCJEBjQIpkgGOAleTAZACCJQBkQIIlQGSAimWAZUCWJcBlgJemAGXAgmZAZgCCZoBmQIJmwGaAgmcAZsCCZ0BnQIJngGfAimfAaACX6ABogIJoQGkAimiAaUCYKMBpgIJpAGnAgmlAagCKaYBqwJhpwGsAmWoAa0CJakBrgIlqgGvAiWrAbACJawBsQIlrQGzAiWuAbUCKa8BtgJmsAG5AiWxAbsCKbIBvAJnswG-AiW0Ab8CJbUBwAIptgHDAmi3AcQCbLgBxgIcuQHHAhy6AcoCHLsBywIcvAHMAhy9Ac4CHL4B0AIpvwHRAm3AAdMCHMEB1QIpwgHWAm7DAdcCHMQB2AIcxQHZAinGAdwCb8cB3QJ1yAHeAhvJAd8CG8oB4AIbywHhAhvMAeICG80B5AIbzgHmAinPAecCdtAB6QIb0QHrAinSAewCd9MB7QIb1AHuAhvVAe8CKdYB8gJ41wHzAn7YAfUCf9kB9gJ_2gH5An_bAfoCf9wB-wJ_3QH9An_eAf8CKd8BgAOAAeABggN_4QGEAyniAYUDgQHjAYYDf-QBhwN_5QGIAynmAYsDggHnAYwDiAHoAY4DFekBjwMV6gGRAxXrAZIDFewBkwMV7QGVAxXuAZcDKe8BmAOJAfABmgMV8QGcAynyAZ0DigHzAZ4DFfQBnwMV9QGgAyn2AaMDiwH3AaQDkQH4AaUDJvkBpgMm-gGnAyb7AagDJvwBqQMm_QGrAyb-Aa0DKf8BrgOSAYACsAMmgQKyAymCArMDkwGDArQDJoQCtQMmhQK2AymGArkDlAGHAroDmAGIArsDF4kCvAMXigK9AxeLAr4DF4wCvwMXjQLBAxeOAsMDKY8CxAOZAZACxgMXkQLIAymSAskDmgGTAsoDF5QCywMXlQLMAymWAs8DmwGXAtADoQGYAtIDHpkC0wMemgLVAx6bAtYDHpwC1wMenQLZAx6eAtsDKZ8C3AOiAaAC3gMeoQLgAymiAuEDowGjAuIDHqQC4wMepQLkAymmAucDpAGnAugDqAGoAukDH6kC6gMfqgLrAx-rAuwDH6wC7QMfrQLvAx-uAvEDKa8C8gOpAbAC9AMfsQL2AymyAvcDqgGzAvgDH7QC-QMftQL6Aym2Av0DqwG3Av4DsQG4Av8DJ7kCgAQnugKBBCe7AoIEJ7wCgwQnvQKFBCe-AocEKb8CiASyAcACigQnwQKMBCnCAo0EswHDAo4EJ8QCjwQnxQKQBCnGApMEtAHHApQEuAHIApYEGMkClwQYygKZBBjLApoEGMwCmwQYzQKdBBjOAp8EKc8CoAS5AdACogQY0QKkBCnSAqUEugHTAqYEGNQCpwQY1QKoBCnWAqsEuwHXAqwEwQHYAq0EBtkCrgQG2gKvBAbbArAEBtwCsQQG3QKzBAbeArUEKd8CtgTCAeACugQG4QK8BCniAr0EwwHjAsAEBuQCwQQG5QLCBCnmAsUExAHnAsYEygHoAscED-kCyAQP6gLJBA_rAsoED-wCywQP7QLNBA_uAs8EKe8C0ATLAfAC0gQP8QLUBCnyAtUEzAHzAtYED_QC1wQP9QLYBCn2AtsEzQH3AtwE0wH4At0EEPkC3gQQ-gLfBBD7AuAEEPwC4QQQ_QLjBBD-AuUEKf8C5gTUAYAD6AQQgQPqBCmCA-sE1QGDA-wEEIQD7QQQhQPuBCmGA_EE1gGHA_IE3AGIA_MEBYkD9AQFigP1BAWLA_YEBYwD9wQFjQP5BAWOA_sEKY8D_ATdAZAD_gQFkQOABSmSA4EF3gGTA4IFBZQDgwUFlQOEBSmWA4cF3wGXA4gF5QGYA4oFGZkDiwUZmgONBRmbA44FGZwDjwUZnQORBRmeA5MFKZ8DlAXmAaADlgUZoQOYBSmiA5kF5wGjA5oFGaQDmwUZpQOcBSmmA58F6AGnA6AF7gGoA6IFGqkDowUaqgOlBRqrA6YFGqwDpwUarQOpBRquA6sFKa8DrAXvAbADrgUasQOwBSmyA7EF8AGzA7IFGrQDswUatQO0BSm2A7cF8QG3A7gF9QG4A7oF9gG5A7sF9gG6A74F9gG7A78F9gG8A8AF9gG9A8IF9gG-A8QFKb8DxQX3AcADxwX2AcEDyQUpwgPKBfgBwwPLBfYBxAPMBfYBxQPNBSnGA9AF-QHHA9EF_QHIA9IFB8kD0wUHygPUBQfLA9UFB8wD1gUHzQPYBQfOA9oFKc8D2wX-AdAD3gUH0QPgBSnSA-EF_wHTA-MFB9QD5AUH1QPlBSnWA-gFgALXA-kFhALYA-oFC9kD6wUL2gPsBQvbA-0FC9wD7gUL3QPwBQveA_IFKd8D8wWFAuAD9QUL4QP3BSniA_gFhgLjA_kFC-QD-gUL5QP7BSnmA_4FhwLnA_8FjQLoA4AGFukDgQYW6gOCBhbrA4MGFuwDhAYW7QOGBhbuA4gGKe8DiQaOAvADjQYW8QOPBinyA5AGjwLzA5MGFvQDlAYW9QOVBin2A5gGkAL3A5kGlgL4A5sGAvkDnAYC-gOeBgL7A58GAvwDoAYC_QOiBgL-A6QGKf8DpQaXAoAEpwYCgQSpBimCBKoGmAKDBKsGAoQErAYChQStBimGBLAGmQKHBLEGnwKIBLMGEokEtAYSigS2BhKLBLcGEowEuAYSjQS6BhKOBLwGKY8EvQagApAEvwYSkQTBBimSBMIGoQKTBMMGEpQExAYSlQTFBimWBMgGogKXBMkGpgKYBMoGEZkEywYRmgTMBhGbBM0GEZwEzgYRnQTQBhGeBNIGKZ8E0wanAqAE1QYRoQTXBimiBNgGqAKjBNkGEaQE2gYRpQTbBimmBN4GqQKnBN8GrQI"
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
  status: "status",
  isFeatured: "isFeatured",
  isNewArrival: "isNewArrival",
  isBestSeller: "isBestSeller",
  metaTitle: "metaTitle",
  metaDescription: "metaDescription",
  publishedAt: "publishedAt",
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var ProductImagesScalarFieldEnum = {
  id: "id",
  productId: "productId",
  url: "url",
  alt: "alt",
  logo: "logo",
  isPrimary: "isPrimary",
  sortOrder: "sortOrder",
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
  price: "price",
  salePrice: "salePrice",
  stock: "stock",
  reservedStock: "reservedStock",
  lowStockThreshold: "lowStockThreshold",
  image: "image",
  status: "status",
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
  createdAt: "createdAt",
  updatedAt: "updatedAt"
};
var SizeChartMeasurementsScalarFieldEnum = {
  id: "id",
  sizeChartId: "sizeChartId",
  size: "size",
  measurements: "measurements",
  sortOrder: "sortOrder"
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
var getAllBrandApiFromDB = async (query) => {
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
  getAllBrandApiFromDB,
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
    const result = await BrandServices.getAllBrandApiFromDB(query);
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
var toBoolean = (value) => {
  return value === true || value === "true";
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
  isActive: z8.boolean().optional()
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
      isActive: true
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
var SizeChartServices = {
  createSizeChartOnDB,
  getAllSizeChartFromDB,
  getSpecificSizeChartFromDB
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
var SizeChartControllers = {
  createSizeChart,
  getAllSizeCharts,
  getSpecificSizeChart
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
var sizeChartRoutes = router6;

// src/routes/index.ts
var router7 = Router7();
router7.use("/auth", authRoutes);
router7.use("/user", userRoutes);
router7.use("/address", addressRoutes);
router7.use("/category", categoryRoutes);
router7.use("/brand", brandRoutes);
router7.use("/size-chart", sizeChartRoutes);
var routes_default = router7;

// src/middlewares/globalErrorHandler.ts
import httpStatus15 from "http-status";
import { ZodError } from "zod";
var globalErrorHandler = (error, req, res, next) => {
  let statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
  let message = "Something went wrong!";
  let errorName = "InternalServerError";
  let errors = [];
  if (error instanceof appError_default) {
    statusCode = error.statusCode;
    message = error.message;
    errorName = error.name;
  } else if (error instanceof ZodError) {
    statusCode = httpStatus15.BAD_REQUEST;
    message = "Validation failed!";
    errorName = "ZodError";
    errors = error.issues.map((issue) => ({
      field: issue.path.length ? issue.path.join(".") : "unknown",
      message: issue.message
    }));
  } else if (error instanceof prismaNamespace_exports.PrismaClientValidationError) {
    statusCode = httpStatus15.BAD_REQUEST;
    message = "Invalid database query. Please check the provided data.";
    errorName = "PrismaValidationError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientKnownRequestError) {
    errorName = "PrismaKnownRequestError";
    switch (error.code) {
      case "P2000":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "The provided value is too long for this database column.";
        break;
      case "P2001":
        statusCode = httpStatus15.NOT_FOUND;
        message = "The requested record does not exist.";
        break;
      case "P2002":
        statusCode = httpStatus15.CONFLICT;
        message = "A record with this value already exists.";
        break;
      case "P2003":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "Foreign key constraint failed.";
        break;
      case "P2004":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "A database constraint failed.";
        break;
      case "P2011":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "A required database field cannot be null.";
        break;
      case "P2012":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "A required value is missing.";
        break;
      case "P2014":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "The requested change violates a relation constraint.";
        break;
      case "P2015":
      case "P2018":
        statusCode = httpStatus15.NOT_FOUND;
        message = "A related record could not be found.";
        break;
      case "P2025":
        statusCode = httpStatus15.NOT_FOUND;
        message = "The requested record was not found.";
        break;
      case "P2023":
        statusCode = httpStatus15.BAD_REQUEST;
        message = "Invalid data provided for a database field.";
        break;
      default:
        statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
        message = "A database operation failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientInitializationError) {
    errorName = "PrismaInitializationError";
    switch (error.errorCode) {
      case "P1000":
        statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
        message = "Database authentication failed.";
        break;
      case "P1001":
        statusCode = httpStatus15.SERVICE_UNAVAILABLE;
        message = "Unable to connect to the database server.";
        break;
      case "P1002":
        statusCode = httpStatus15.SERVICE_UNAVAILABLE;
        message = "Database connection timed out.";
        break;
      case "P1003":
        statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
        message = "The requested database does not exist.";
        break;
      default:
        statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
        message = "Database initialization failed.";
    }
  } else if (error instanceof prismaNamespace_exports.PrismaClientUnknownRequestError) {
    statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
    message = "An unknown database query error occurred.";
    errorName = "PrismaUnknownRequestError";
  } else if (error instanceof prismaNamespace_exports.PrismaClientRustPanicError) {
    statusCode = httpStatus15.INTERNAL_SERVER_ERROR;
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