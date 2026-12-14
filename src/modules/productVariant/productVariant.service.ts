import type { UploadApiResponse } from "cloudinary";
import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { deleteCloudinaryAssets, uploadImagesSafely } from "../../helper";
import { prisma } from "../../lib/prisma";
import uploadToCloudinary from "../../utils/uploadCloudinary";
import {
  allowedProductVariantSortableFields,
  PRODUCT_VARIANT_UPLOAD_BATCH_SIZE,
  productVariantUuidPattern,
  publicProductVariantSelect,
} from "./productVariant.consts";
import type {
  TCreateProductVariantsRequest,
  TUpdateProductVariantRequest,
} from "./productVariant.validations";
import type { TGetProductVariantsQuery } from "./productVariant.interface";
import {
  lockDefaultWarehouse,
  syncLegacyVariantInventory,
} from "../stockManagement/legacyStockSync";

const isValidUuid = (id: string) => productVariantUuidPattern.test(id);

const assertUuid = (id: string, label: string) => {
  if (!isValidUuid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${label}.`);
  }
};

const verifyVariantManager = async (performerId: string | undefined) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  const performer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      id: true,
      isDeleted: true,
      role: true,
      status: true,
    },
  });

  if (!performer || performer.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (
    performer.status !== "ACTIVE" ||
    (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN")
  ) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to manage product variants.",
    );
  }
  return performer.id;
};

const isValidImageFile = (file: Express.Multer.File) => {
  const buffer = file.buffer;
  if (!buffer.length) return false;

  switch (file.mimetype) {
    case "image/jpeg":
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case "image/png":
      return buffer
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "image/gif":
      return ["GIF87a", "GIF89a"].includes(buffer.toString("ascii", 0, 6));
    case "image/webp":
      return (
        buffer.toString("ascii", 0, 4) === "RIFF" &&
        buffer.toString("ascii", 8, 12) === "WEBP"
      );
    default:
      return false;
  }
};

const uploadImagesInBatches = async (
  tasks: (() => Promise<UploadApiResponse>)[],
) => {
  const uploadedImages: UploadApiResponse[] = [];

  for (
    let offset = 0;
    offset < tasks.length;
    offset += PRODUCT_VARIANT_UPLOAD_BATCH_SIZE
  ) {
    uploadedImages.push(
      ...(await uploadImagesSafely(
        tasks.slice(offset, offset + PRODUCT_VARIANT_UPLOAD_BATCH_SIZE),
      )),
    );
  }

  return uploadedImages;
};

const createProductVariantOnDB = async (
  performerId: string | undefined,
  payload: TCreateProductVariantsRequest,
  files: Express.Multer.File[],
) => {
  const uploadedPublicIds: string[] = [];

  try {
    const managerId = await verifyVariantManager(performerId);
    assertUuid(payload.productId, "product ID");

    if (files.length !== payload.variants.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Upload exactly one image for each variant.",
      );
    }

    if (files.some((file) => !isValidImageFile(file))) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Only valid JPEG, PNG, GIF, or WEBP variant images are allowed.",
      );
    }

    const product = await prisma.products.findFirst({
      where: {
        id: payload.productId,
        status: "ACTIVE",
        isDeleted: false,
      },
      select: { id: true },
    });

    if (!product) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "An active product with this ID was not found.",
      );
    }

    const skus = payload.variants.map((variant) => variant.sku);
    if (new Set(skus).size !== skus.length) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Variant SKUs must be unique within the request.",
      );
    }

    const existingSku = await prisma.productVariants.findFirst({
      where: {
        sku: { in: skus },
        isDeleted: false,
      },
      select: { sku: true },
    });

    if (existingSku) {
      throw new AppError(
        httpStatus.CONFLICT,
        `A variant with SKU "${existingSku.sku}" already exists.`,
      );
    }

    const uploadedImages = await uploadImagesInBatches(
      files.map((file) => async () => {
        const uploadedImage = await uploadToCloudinary(file, "variant-img");
        if (uploadedImage.public_id) {
          uploadedPublicIds.push(uploadedImage.public_id);
        }

        if (!uploadedImage.secure_url || !uploadedImage.public_id) {
          throw new AppError(
            httpStatus.INTERNAL_SERVER_ERROR,
            "Variant image upload failed.",
          );
        }
        return uploadedImage;
      }),
    );

    const result = await prisma.$transaction(async (tx) => {
      const currentProduct = await tx.products.findFirst({
        where: {
          id: payload.productId,
          status: "ACTIVE",
          isDeleted: false,
        },
        select: { id: true },
      });

      if (!currentProduct) {
        throw new AppError(
          httpStatus.NOT_FOUND,
          "An active product with this ID was not found.",
        );
      }

      await lockDefaultWarehouse(tx);
      await tx.productVariants.createMany({
        data: payload.variants.map((variant, index) => {
          const uploadedImage = uploadedImages[index];
          if (!uploadedImage) {
            throw new AppError(
              httpStatus.INTERNAL_SERVER_ERROR,
              "Variant image upload failed.",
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
            ...(variant.barcode !== undefined && {
              barcode: variant.barcode,
            }),
            ...(variant.color !== undefined && { color: variant.color }),
            ...(variant.colorCode !== undefined && {
              colorCode: variant.colorCode,
            }),
            ...(variant.size !== undefined && { size: variant.size }),
            ...(variant.unit_cost !== undefined && {
              unit_cost: variant.unit_cost,
            }),
          };
        }),
      });

      const createdVariants = await tx.productVariants.findMany({
        where: {
          productId: payload.productId,
          sku: { in: skus },
          isDeleted: false,
        },
        select: publicProductVariantSelect,
        orderBy: { createdAt: "asc" },
      });
      for (const variant of createdVariants) {
        await syncLegacyVariantInventory(tx, {
          variantId: variant.id,
          stock: variant.stock,
          reservedStock: variant.reservedStock,
          lowStockThreshold: variant.lowStockThreshold,
          performedById: managerId,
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
          cleanupError,
        );
      }
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A variant with one of these SKUs already exists.",
      );
    }

    throw error;
  }
};

const getAllProductVariantsFromDB = async (query: TGetProductVariantsQuery) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const sortBy =
    query.sortBy && allowedProductVariantSortableFields.includes(query.sortBy)
      ? query.sortBy
      : "createdAt";
  const sortOrder: Prisma.SortOrder =
    query.sortOrder === "asc" ? "asc" : "desc";
  const conditions: Prisma.ProductVariantsWhereInput[] = [
    { isDeleted: false },
    { status: { not: "INACTIVE" } },
    { product: { isDeleted: false, status: "ACTIVE" } },
  ];

  if (query.productId) conditions.push({ productId: query.productId });
  if (query.sku) {
    conditions.push({
      sku: { contains: query.sku, mode: "insensitive" },
    });
  }
  if (query.size) {
    conditions.push({
      size: { contains: query.size, mode: "insensitive" },
    });
  }
  if (query.color) {
    conditions.push({
      color: { contains: query.color, mode: "insensitive" },
    });
  }
  if (query.priceFrom !== undefined || query.priceTo !== undefined) {
    conditions.push({
      price: {
        ...(query.priceFrom !== undefined && { gte: query.priceFrom }),
        ...(query.priceTo !== undefined && { lte: query.priceTo }),
      },
    });
  }
  if (query.status && query.status !== "INACTIVE") {
    conditions.push({ status: query.status });
  }
  if (query.availability === "IN_STOCK") {
    conditions.push({
      status: { not: "OUT_OF_STOCK" },
      stock: { gt: 0 },
    });
  } else if (query.availability === "OUT_OF_STOCK") {
    conditions.push({
      OR: [{ status: "OUT_OF_STOCK" }, { stock: 0 }],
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
            name: { contains: query.searchTerm, mode: "insensitive" },
          },
        },
      ],
    });
  }

  const where: Prisma.ProductVariantsWhereInput = { AND: conditions };
  const [result, total] = await Promise.all([
    prisma.productVariants.findMany({
      where,
      select: publicProductVariantSelect,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.productVariants.count({ where }),
  ]);

  return {
    result,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getSpecificProductVariantFromDB = async (variantId: string) => {
  assertUuid(variantId, "product variant ID");

  const variant = await prisma.productVariants.findFirst({
    where: {
      id: variantId,
      isDeleted: false,
      status: { not: "INACTIVE" },
      product: { isDeleted: false, status: "ACTIVE" },
    },
    select: publicProductVariantSelect,
  });

  if (!variant) {
    throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
  }

  return variant;
};

const updateProductVariantOnDB = async (
  performerId: string | undefined,
  variantId: string,
  payload: TUpdateProductVariantRequest,
  file?: Express.Multer.File,
) => {
  let uploadedPublicId: string | undefined;

  try {
    const managerId = await verifyVariantManager(performerId);
    assertUuid(variantId, "product variant ID");

    if (!Object.keys(payload).length && !file) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Provide variant fields to update or a replacement image.",
      );
    }
    if (file && !isValidImageFile(file)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "The replacement must be a valid JPEG, PNG, GIF, or WEBP image.",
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
          select: { isDeleted: true },
        },
      },
    });

    if (!currentVariant || currentVariant.product.isDeleted) {
      throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
    }

    const nextPrice = payload.price ?? Number(currentVariant.price);
    const nextSalePrice =
      payload.salePrice === undefined
        ? currentVariant.salePrice === null
          ? null
          : Number(currentVariant.salePrice)
        : payload.salePrice;
    const nextStock = payload.stock ?? currentVariant.stock;
    const nextReservedStock =
      payload.reservedStock ?? currentVariant.reservedStock;

    if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Sale price must be lower than the regular price.",
      );
    }
    if (nextReservedStock > nextStock) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Reserved stock cannot exceed total stock.",
      );
    }

    if (payload.sku && payload.sku !== currentVariant.sku) {
      const duplicateSku = await prisma.productVariants.findFirst({
        where: {
          sku: payload.sku,
          isDeleted: false,
          id: { not: variantId },
        },
        select: { id: true },
      });
      if (duplicateSku) {
        throw new AppError(
          httpStatus.CONFLICT,
          "A variant with this SKU already exists.",
        );
      }
    }

    const data: Prisma.ProductVariantsUncheckedUpdateInput = {
      ...(payload.sku !== undefined && { sku: payload.sku }),
      ...(payload.barcode !== undefined && { barcode: payload.barcode }),
      ...(payload.color !== undefined && { color: payload.color }),
      ...(payload.colorCode !== undefined && {
        colorCode: payload.colorCode,
      }),
      ...(payload.size !== undefined && { size: payload.size }),
      ...(payload.unit_cost !== undefined && {
        unit_cost: payload.unit_cost,
      }),
      ...(payload.price !== undefined && { price: payload.price }),
      ...(payload.salePrice !== undefined && {
        salePrice: payload.salePrice,
      }),
      ...(payload.status !== undefined && { status: payload.status }),
    };

    let uploadedImage: UploadApiResponse | undefined;
    if (file) {
      uploadedImage = await uploadToCloudinary(file, "variant-img");
      uploadedPublicId = uploadedImage.public_id;
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          "Variant image upload failed.",
        );
      }
      data.image = uploadedImage.secure_url;
      data.imagePublicId = uploadedImage.public_id;
    }

    const updatedVariant = await prisma.$transaction(async (tx) => {
      if (
        payload.stock !== undefined ||
        payload.reservedStock !== undefined ||
        payload.lowStockThreshold !== undefined
      ) {
        await syncLegacyVariantInventory(tx, {
          variantId,
          ...(payload.stock !== undefined && { stock: payload.stock }),
          ...(payload.reservedStock !== undefined && {
            reservedStock: payload.reservedStock,
          }),
          ...(payload.lowStockThreshold !== undefined && {
            lowStockThreshold: payload.lowStockThreshold,
          }),
          performedById: managerId,
        });
      }

      const updateResult = Object.keys(data).length
        ? await tx.productVariants.updateMany({
            where: {
              id: variantId,
              isDeleted: false,
              ...(file && { imagePublicId: currentVariant.imagePublicId }),
            },
            data,
          })
        : { count: 1 };

      if (!updateResult.count) {
        const stillExists = await tx.productVariants.findFirst({
          where: { id: variantId, isDeleted: false },
          select: { id: true },
        });
        if (stillExists) {
          throw new AppError(
            httpStatus.CONFLICT,
            "The variant changed during the update. Please retry.",
          );
        }
        throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
      }

      return tx.productVariants.findFirst({
        where: { id: variantId, isDeleted: false },
        select: publicProductVariantSelect,
      });
    });

    if (!updatedVariant) {
      throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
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
          cleanupError,
        );
      }
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A variant with this SKU already exists.",
      );
    }
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
    }

    throw error;
  }
};

const deleteProductVariantFromDB = async (
  performerId: string | undefined,
  variantId: string,
) => {
  await verifyVariantManager(performerId);
  assertUuid(variantId, "product variant ID");

  const variant = await prisma.$transaction(async (tx) => {
    const rows = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "ProductVariants"
      WHERE "id" = ${variantId}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!rows[0]) {
      throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
    }

    const currentVariant = await tx.productVariants.findUnique({
      where: { id: variantId },
      select: { id: true, sku: true },
    });
    if (!currentVariant) {
      throw new AppError(httpStatus.NOT_FOUND, "Product variant not found.");
    }
    const inventory = await tx.inventories.aggregate({
      where: { variantId, isDeleted: false },
      _sum: { quantityOnHand: true, quantityReserved: true },
    });
    if (
      (inventory._sum.quantityOnHand ?? 0) > 0 ||
      (inventory._sum.quantityReserved ?? 0) > 0
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A variant with physical or reserved stock cannot be deleted.",
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        variantId,
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] },
        },
      },
      select: { id: true },
    });
    if (activeOperation) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A variant referenced by an active stock operation cannot be deleted.",
      );
    }
    await tx.productVariants.update({
      where: { id: variantId },
      data: { isDeleted: true },
    });
    return currentVariant;
  });

  return {
    id: variant.id,
    sku: variant.sku,
    isDeleted: true,
  };
};

export const ProductVariantServices = {
  createProductVariantOnDB,
  getAllProductVariantsFromDB,
  getSpecificProductVariantFromDB,
  updateProductVariantOnDB,
  deleteProductVariantFromDB,
};
