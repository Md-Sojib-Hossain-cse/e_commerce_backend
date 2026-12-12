import type { UploadApiResponse } from "cloudinary";
import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import AppError from "../../errors/appError";
import { deleteCloudinaryAssets } from "../../helper";
import { prisma } from "../../lib/prisma";
import uploadToCloudinary from "../../utils/uploadCloudinary";
import type {
  TGetProductImagesQuery,
  TProductImageMetadata,
  TUpdateProductImage,
} from "./productImage.interface";

const publicProductImageSelect = {
  id: true,
  productId: true,
  url: true,
  alt: true,
  logo: true,
  isPrimary: true,
  sortOrder: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductImagesSelect;

const isValidUuid = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );

const assertUuid = (id: string, label: string) => {
  if (!isValidUuid(id)) {
    throw new AppError(httpStatus.BAD_REQUEST, `Invalid ${label}.`);
  }
};

const verifyProductImageManager = async (performerId: string | undefined) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  const performer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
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
      "You do not have permission to manage product images.",
    );
  }
};

const verifyProductExists = async (productId: string) => {
  const product = await prisma.products.findFirst({
    where: { id: productId, isDeleted: false },
    select: { id: true },
  });

  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
  }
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

const validateImageFile = (file?: Express.Multer.File) => {
  if (!file || !isValidImageFile(file)) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "A valid JPEG, PNG, GIF, or WEBP image is required.",
    );
  }
  return file;
};

const createProductImageOnDB = async (
  performerId: string | undefined,
  productId: string,
  metadata: TProductImageMetadata | undefined,
  file?: Express.Multer.File,
) => {
  const uploadedPublicIds: string[] = [];

  try {
    await verifyProductImageManager(performerId);
    assertUuid(productId, "product ID");
    const validFile = validateImageFile(file);

    await verifyProductExists(productId);

    const uploadedImage = await uploadToCloudinary(
      validFile,
      "product-gallery",
    );
    if (uploadedImage.public_id) {
      uploadedPublicIds.push(uploadedImage.public_id);
    }

    if (!uploadedImage.secure_url || !uploadedImage.public_id) {
      throw new AppError(
        httpStatus.INTERNAL_SERVER_ERROR,
        "Product image upload failed.",
      );
    }

    return await prisma.$transaction(async (tx) => {
      const product = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true },
      });

      if (!product) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
      }

      return tx.productImages.create({
        data: {
          productId,
          url: uploadedImage.secure_url,
          imagePublicId: uploadedImage.public_id,
          sortOrder: metadata?.sortOrder ?? 0,
          ...(metadata?.alt !== undefined && { alt: metadata.alt }),
          ...(metadata?.logo !== undefined && { logo: metadata.logo }),
          ...(metadata?.isPrimary !== undefined && {
            isPrimary: metadata.isPrimary,
          }),
        },
        select: publicProductImageSelect,
      });
    });
  } catch (error) {
    if (uploadedPublicIds.length) {
      try {
        await deleteCloudinaryAssets(uploadedPublicIds);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up newly uploaded product images:",
          cleanupError,
        );
      }
    }

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2003"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
    }

    throw error;
  }
};

const getAllProductImagesFromDB = async (
  productId: string,
  query: TGetProductImagesQuery,
) => {
  assertUuid(productId, "product ID");
  await verifyProductExists(productId);

  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const sortBy =
    query.sortBy === "createdAt" || query.sortBy === "updatedAt"
      ? query.sortBy
      : "sortOrder";
  const sortOrder: Prisma.SortOrder =
    query.sortOrder === "desc" ? "desc" : "asc";
  const where: Prisma.ProductImagesWhereInput = {
    productId,
    isDeleted: false,
  };

  const [result, total] = await Promise.all([
    prisma.productImages.findMany({
      where,
      select: publicProductImageSelect,
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.productImages.count({ where }),
  ]);

  return {
    result,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getSpecificProductImageFromDB = async (
  productId: string,
  imageId: string,
) => {
  assertUuid(productId, "product ID");
  assertUuid(imageId, "product image ID");

  const [product, image] = await Promise.all([
    prisma.products.findFirst({
      where: { id: productId, isDeleted: false },
      select: { id: true },
    }),
    prisma.productImages.findFirst({
      where: {
        id: imageId,
        productId,
        isDeleted: false,
      },
      select: publicProductImageSelect,
    }),
  ]);

  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
  }
  if (!image) {
    throw new AppError(httpStatus.NOT_FOUND, "Product image not found.");
  }

  return image;
};

const updateProductImageOnDB = async (
  performerId: string | undefined,
  productId: string,
  imageId: string,
  payload: TUpdateProductImage,
  file?: Express.Multer.File,
) => {
  let uploadedPublicId: string | undefined;

  try {
    await verifyProductImageManager(performerId);
    assertUuid(productId, "product ID");
    assertUuid(imageId, "product image ID");

    if (
      !file &&
      payload.alt === undefined &&
      payload.logo === undefined &&
      payload.isPrimary === undefined &&
      payload.sortOrder === undefined
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Provide image metadata or a replacement image.",
      );
    }

    if (file && !isValidImageFile(file)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "The replacement must be a valid JPEG, PNG, GIF, or WEBP image.",
      );
    }

    const [product, currentImage] = await Promise.all([
      prisma.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true },
      }),
      prisma.productImages.findFirst({
        where: {
          id: imageId,
          productId,
          isDeleted: false,
        },
        select: {
          id: true,
          imagePublicId: true,
        },
      }),
    ]);

    if (!product) {
      throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
    }
    if (!currentImage) {
      throw new AppError(httpStatus.NOT_FOUND, "Product image not found.");
    }

    const data: Prisma.ProductImagesUncheckedUpdateInput = {
      ...(payload.alt !== undefined && { alt: payload.alt }),
      ...(payload.logo !== undefined && { logo: payload.logo }),
      ...(payload.isPrimary !== undefined && {
        isPrimary: payload.isPrimary,
      }),
      ...(payload.sortOrder !== undefined && {
        sortOrder: payload.sortOrder,
      }),
    };

    let uploadedImage: UploadApiResponse | undefined;
    if (file) {
      uploadedImage = await uploadToCloudinary(file, "product-gallery");
      uploadedPublicId = uploadedImage.public_id;

      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          "Product image upload failed.",
        );
      }

      data.url = uploadedImage.secure_url;
      data.imagePublicId = uploadedImage.public_id;
    }

    const updatedImage = await prisma.$transaction(async (tx) => {
      const currentProduct = await tx.products.findFirst({
        where: { id: productId, isDeleted: false },
        select: { id: true },
      });
      if (!currentProduct) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
      }

      const updateResult = await tx.productImages.updateMany({
        where: {
          id: imageId,
          productId,
          isDeleted: false,
          imagePublicId: currentImage.imagePublicId,
        },
        data,
      });

      if (!updateResult.count) {
        const latestImage = await tx.productImages.findFirst({
          where: { id: imageId, productId, isDeleted: false },
          select: { id: true },
        });
        if (!latestImage) {
          throw new AppError(
            httpStatus.NOT_FOUND,
            "Product image not found.",
          );
        }
        throw new AppError(
          httpStatus.CONFLICT,
          "Product image changed during the update. Please retry.",
        );
      }

      const updated = await tx.productImages.findFirst({
        where: { id: imageId, productId, isDeleted: false },
        select: publicProductImageSelect,
      });

      if (!updated) {
        throw new AppError(httpStatus.NOT_FOUND, "Product image not found.");
      }
      return updated;
    });

    if (uploadedImage) {
      try {
        await deleteCloudinaryAssets([currentImage.imagePublicId]);
      } catch (cleanupError) {
        console.error(
          "Failed to clean up replaced product image:",
          cleanupError,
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
          cleanupError,
        );
      }
    }

    throw error;
  }
};

const deleteProductImageFromDB = async (
  performerId: string | undefined,
  productId: string,
  imageId: string,
) => {
  await verifyProductImageManager(performerId);
  assertUuid(productId, "product ID");
  assertUuid(imageId, "product image ID");

  return prisma.$transaction(async (tx) => {
    const product = await tx.products.findFirst({
      where: { id: productId, isDeleted: false },
      select: { id: true },
    });
    if (!product) {
      throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
    }

    const image = await tx.productImages.findFirst({
      where: { id: imageId, productId },
      select: { id: true, isDeleted: true },
    });
    if (!image) {
      throw new AppError(httpStatus.NOT_FOUND, "Product image not found.");
    }
    if (image.isDeleted) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Product image has already been deleted.",
      );
    }

    const updateResult = await tx.productImages.updateMany({
      where: {
        id: imageId,
        productId,
        isDeleted: false,
      },
      data: { isDeleted: true },
    });
    if (!updateResult.count) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Product image has already been deleted.",
      );
    }

    return tx.productImages.findFirst({
      where: { id: imageId, productId },
      select: {
        id: true,
        productId: true,
        isDeleted: true,
      },
    });
  });
};

export const ProductImageServices = {
  createProductImageOnDB,
  getAllProductImagesFromDB,
  getSpecificProductImageFromDB,
  updateProductImageOnDB,
  deleteProductImageFromDB,
};
