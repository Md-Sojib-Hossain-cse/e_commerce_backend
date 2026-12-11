import type { UploadApiResponse } from "cloudinary";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type {
  TCreateProduct,
  TGalleryUploadData,
  TGetAllProductQuery,
  TProductImages,
  TVariantUploadData,
} from "./product.interface";
import httpStatus from "http-status";
import uploadToCloudinary from "../../utils/uploadCloudinary";
import type { Prisma } from "../../../generated/prisma/client";
import { randomUUID } from "crypto";
import { deleteCloudinaryAssets, uploadImagesSafely } from "../../helper";

// 1. Stage 1 — Authentication and authorization
//    - Check performerId.
//    - Find the user.
//    - Verify ACTIVE status.
//    - Verify ADMIN or SUPER_ADMIN role.
// 2. Stage 2 — Validate product information
//    - Check required product fields.
//    - Validate product name and slug.
//    - Check whether the slug already exists.
//    - Validate price, stock-related fields, and other constraints.
// 3. Stage 3 — Validate related records
//    - Verify brand exists and is active, if provided.
//    - Verify size chart exists, if provided.
//    - Verify every category exists and is usable.
//    - Check duplicate category IDs.
// 4. Stage 4 — Validate uploaded images
//    - Main product image is required.
//    - Gallery images must match gallery metadata.
//    - Variant images must match variant metadata.
//    - Check file types, sizes, and missing files.
// 5. Stage 5 — Synchronize metadata and images

//    Create temporary in-memory structures associating each gallery item and variant with its image.
// 6. Stage 6 — Upload images to Cloudinary

//    Upload the main image, gallery images, and variant images. Keep their URLs and public IDs.
// 7. Stage 7 — Create database records

//    Use a Prisma transaction to create the product and its related records.
// 8. Stage 8 — Cleanup and return

//    If database creation fails, delete the Cloudinary assets uploaded during this operation. Return the created product with its relevant relations.

const createProductOnDB = async (
  performerId: string,
  payload: TCreateProduct,
  images?: TProductImages,
) => {
  const uploadedPublicIds: string[] = [];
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
      publishedAt,
    } = payload.product;

    //if they available then fetch them
    let variantData: TVariantUploadData[] = [];
    let galleryData: TGalleryUploadData[] = [];
    let categoriesData: string[] = [];

    //Check performerId.
    if (!performerId) {
      throw new AppError(httpStatus.UNAUTHORIZED, "Authentication Required!");
    }

    //Find the user.
    const performer = await prisma.users.findUnique({
      where: {
        id: performerId,
        isDeleted: false,
      },
      select: {
        status: true,
        role: true,
      },
    });

    if (!performer) {
      throw new AppError(httpStatus.NOT_FOUND, "User not found!");
    }

    //Verify ACTIVE status && Verify ADMIN or SUPER_ADMIN role.
    if (
      performer.status !== "ACTIVE" ||
      (performer.role !== "SUPER_ADMIN" && performer.role !== "ADMIN")
    ) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        "You do not have permission to create a product!",
      );
    }

    if (
      !name?.trim() ||
      !shortDescription?.trim() ||
      !Number.isFinite(price) ||
      (price as number) <= 0
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Please provide valid information to create product!",
      );
    }

    if (
      salePrice !== undefined &&
      (!Number.isFinite(salePrice) ||
        (salePrice as number) <= 0 ||
        (salePrice as number) > (price as number))
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Sale price must be greater than zero and equal to or lower than the original price!",
      );
    }

    const validSlug =
      slug?.trim().toLowerCase() ||
      name.trim().toLowerCase().replace(/\s+/g, "-");

    if (!mainProductImage?.buffer?.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Main product image is required!",
      );
    }

    // Validate all local image metadata before starting external uploads.
    if (variants?.length) {
      if (variantImages.length !== variants.length) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Variant images count does not match variants count!",
        );
      }

      if (variantImages.some((image) => !image?.buffer?.length)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "One or more variant images are missing!",
        );
      }
    }

    // Gallery image validation
    if (gallery?.length) {
      if (galleryImages.length !== gallery.length) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Gallery images count does not match gallery items count!",
        );
      }

      if (galleryImages.some((image) => !image?.buffer?.length)) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "One or more gallery images are missing!",
        );
      }
    }

    const uniqueCategoryIds = [...new Set(categories ?? [])];
    const [
      existingProduct,
      targetedBrand,
      targetedSizeChart,
      existingCategories,
    ] = await Promise.all([
      prisma.products.findUnique({
        where: { slug: validSlug },
        select: { id: true },
      }),
      brandId
        ? prisma.brands.findUnique({
            where: { id: brandId },
            select: { id: true },
          })
        : Promise.resolve(null),
      sizeChartId
        ? prisma.sizeCharts.findUnique({
            where: { id: sizeChartId },
            select: { id: true },
          })
        : Promise.resolve(null),
      uniqueCategoryIds.length
        ? prisma.categories.findMany({
            where: {
              id: { in: uniqueCategoryIds },
              status: "ACTIVE",
              isDeleted: false,
            },
            select: { id: true },
          })
        : Promise.resolve([]),
    ]);

    if (existingProduct) {
      throw new AppError(
        httpStatus.CONFLICT,
        "Product with this slug already exists!",
      );
    }

    if (brandId && !targetedBrand) {
      throw new AppError(httpStatus.NOT_FOUND, "Please assign a valid brand!");
    }

    if (sizeChartId && !targetedSizeChart) {
      throw new AppError(
        httpStatus.NOT_FOUND,
        "Please assign a valid size chart!",
      );
    }

    if (existingCategories.length !== uniqueCategoryIds.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more categories are invalid, inactive, or deleted!",
      );
    }

    categoriesData = existingCategories.map((category) => category.id);

    const uploadImage = async (
      file: Express.Multer.File,
      folder: string,
      errorMessage: string,
    ): Promise<UploadApiResponse> => {
      const uploadedImage = await uploadToCloudinary(file, folder);

      if (uploadedImage.public_id) {
        uploadedPublicIds.push(uploadedImage.public_id);
      }

      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, errorMessage);
      }

      return uploadedImage;
    };

    const uploadTasks = [
      () =>
        uploadImage(
          mainProductImage,
          "product-img",
          "Something went wrong while uploading product image!",
        ),
      ...(variants ?? []).map((_, index) => {
        const file = variantImages[index];
        if (!file) {
          throw new AppError(
            httpStatus.BAD_REQUEST,
            `Variant image at index ${index} is missing!`,
          );
        }

        return () =>
          uploadImage(file, "variant-img", "Variant image upload failed!");
      }),
      ...(gallery ?? []).map((_, index) => {
        const file = galleryImages[index];
        if (!file) {
          throw new AppError(
            httpStatus.BAD_REQUEST,
            `Gallery image at index ${index} is missing!`,
          );
        }

        return () =>
          uploadImage(file, "product-gallery", "Gallery image upload failed!");
      }),
    ];
    const uploadedImages = await uploadImagesSafely(uploadTasks);
    const uploadedProductImage = uploadedImages[0];
    if (!uploadedProductImage) {
      throw new AppError(
        httpStatus.INTERNAL_SERVER_ERROR,
        "Product image upload failed!",
      );
    }

    variantData = (variants ?? []).map((variant, index) => {
      const uploadedImage = uploadedImages[index + 1];
      if (!uploadedImage) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          "Variant image upload failed!",
        );
      }

      return {
        ...variant,
        image: uploadedImage.secure_url,
        imagePublicId: uploadedImage.public_id,
      };
    });

    const galleryOffset = 1 + (variants?.length ?? 0);
    galleryData = (gallery ?? []).map((item, index) => {
      const uploadedImage = uploadedImages[galleryOffset + index];
      if (!uploadedImage) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          "Gallery image upload failed!",
        );
      }

      return {
        ...item,
        url: uploadedImage.secure_url,
        imagePublicId: uploadedImage.public_id,
      };
    });

    const productCreateData: Prisma.ProductsUncheckedCreateInput = {
      name: name.trim(),
      slug: validSlug,
      shortDescription: shortDescription.trim(),
      description: description.trim(),
      price,
      image: uploadedProductImage.secure_url,
      imagePublicId: uploadedProductImage.public_id,

      ...(brandId !== undefined && { brandId }),
      ...(sizeChartId !== undefined && { sizeChartId }),
      ...(salePrice !== undefined && { salePrice }),
      ...(status !== undefined && { status }),
      ...(isFeatured !== undefined && { isFeatured }),
      ...(isNewArrival !== undefined && { isNewArrival }),
      ...(isBestSeller !== undefined && { isBestSeller }),
      ...(metaTitle !== undefined && { metaTitle }),
      ...(metaDescription !== undefined && { metaDescription }),
      ...(publishedAt && { publishedAt }),
    };

    const result = await prisma.$transaction(async (tx) => {
      //creating product
      const product = await tx.products.create({
        data: productCreateData,
        select: {
          id: true,
          name: true,
          slug: true,
        },
      });

      //create category product if category exists
      if (categoriesData?.length) {
        await tx.categoryProducts.createMany({
          data: categoriesData.map((categoryId) => ({
            id: randomUUID(),
            productId: product.id,
            categoryId,
          })),
        });
      }

      //create variant data
      if (variantData.length) {
        await tx.productVariants.createMany({
          data: variantData.map((variant) => ({
            ...variant,
            productId: product.id,
          })),
        });
      }

      //create gallery data
      if (galleryData.length) {
        await tx.productImages.createMany({
          data: galleryData.map((gData) => ({
            ...gData,
            productId: product.id,
          })),
        });
      }

      return product;
    });

    return result;
  } catch (error) {
    // Wait for all uploads to settle before reaching this cleanup.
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

const getALlProductsFromDB = async (query: TGetAllProductQuery) => {};

export const ProductServices = {
  createProductOnDB,
  getALlProductsFromDB,
};
