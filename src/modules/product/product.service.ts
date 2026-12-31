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
import { Prisma } from "../../../generated/prisma/client";
import { randomUUID } from "crypto";
import { deleteCloudinaryAssets, uploadImagesSafely } from "../../helper";
import type { TUpdateProductPayload } from "./product.validations";
import {
  lockDefaultWarehouse,
  syncLegacyVariantInventory,
} from "../stockManagement/legacyStockSync";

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
        await lockDefaultWarehouse(tx);
        await tx.productVariants.createMany({
          data: variantData.map((variant) => ({
            ...variant,
            productId: product.id,
          })),
        });
        const createdVariants = await tx.productVariants.findMany({
          where: {
            productId: product.id,
            sku: { in: variantData.map((variant) => variant.sku) },
            isDeleted: false,
          },
          select: {
            id: true,
            stock: true,
            reservedStock: true,
            lowStockThreshold: true,
          },
        });
        for (const variant of createdVariants) {
          await syncLegacyVariantInventory(tx, {
            variantId: variant.id,
            stock: variant.stock,
            reservedStock: variant.reservedStock,
            lowStockThreshold: variant.lowStockThreshold,
            performedById: performerId,
          });
        }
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

const verifyProductManager = async (performerId: string | undefined) => {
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
      "You do not have permission to manage products.",
    );
  }
  return performer.id;
};

const uploadImagesInBatches = async (
  tasks: (() => Promise<void>)[],
  batchSize = 3,
) => {
  for (let offset = 0; offset < tasks.length; offset += batchSize) {
    await uploadImagesSafely(tasks.slice(offset, offset + batchSize));
  }
};

const updateProductOnDB = async (
  performerId: string | undefined,
  productId: string,
  payload: TUpdateProductPayload,
  images?: TProductImages,
) => {
  const uploadedPublicIds: string[] = [];

  try {
    const managerId = await verifyProductManager(performerId);

    if (!isValidProductId(productId)) {
      throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
    }

    const productFields = payload.product ?? {};
    const hasProductFields = Object.keys(productFields).length > 0;
    const mainImage = images?.image?.[0];
    const variantImages = images?.variant ?? [];
    const galleryImages = images?.gallery ?? [];
    const variants = payload.variants;
    const gallery = payload.gallery;
    const categories = payload.categories;

    if (
      !hasProductFields &&
      categories === undefined &&
      variants === undefined &&
      gallery === undefined &&
      !mainImage &&
      !variantImages.length &&
      !galleryImages.length
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Provide at least one product field, relationship, or replacement image.",
      );
    }

    if ((images?.image?.length ?? 0) > 1) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Only one main product image can be uploaded.",
      );
    }

    if (mainImage && !mainImage.buffer.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "The replacement product image is empty.",
      );
    }

    if (variants === undefined && variantImages.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Variant images require a variants array.",
      );
    }

    if (gallery === undefined && galleryImages.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Gallery images require a gallery array.",
      );
    }

    if (
      variantImages.length &&
      variantImages.length !== (variants?.length ?? 0)
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Variant image count must match the supplied variants.",
      );
    }

    if (variantImages.some((file) => !file?.buffer?.length)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more variant images are empty.",
      );
    }

    if (
      galleryImages.length &&
      galleryImages.length !== (gallery?.length ?? 0)
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Gallery image count must match the supplied gallery items.",
      );
    }

    if (galleryImages.some((file) => !file?.buffer?.length)) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more gallery images are empty.",
      );
    }

    if (
      (variants ?? []).some((variant) => !variant.id) &&
      !variantImages.length
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "New variants require an image.",
      );
    }

    if ((gallery ?? []).some((item) => !item.id) && !galleryImages.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "New gallery items require an image.",
      );
    }

    const variantIds = (variants ?? [])
      .map((variant) => variant.id)
      .filter((id): id is string => id !== undefined);
    const galleryIds = (gallery ?? [])
      .map((item) => item.id)
      .filter((id): id is string => id !== undefined);

    if (new Set(variantIds).size !== variantIds.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "A variant can only appear once in the update.",
      );
    }

    if (new Set(galleryIds).size !== galleryIds.length) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "A gallery item can only appear once in the update.",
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
            lowStockThreshold: true,
          },
        },
        gallery: {
          where: { isDeleted: false },
          select: {
            id: true,
            imagePublicId: true,
          },
        },
      },
    });

    if (!targetedProduct) {
      throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
    }

    const requestedPrice = productFields.price ?? Number(targetedProduct.price);
    const requestedSalePrice =
      productFields.salePrice === undefined
        ? targetedProduct.salePrice === null
          ? null
          : Number(targetedProduct.salePrice)
        : productFields.salePrice;
    if (requestedSalePrice !== null && requestedSalePrice >= requestedPrice) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Sale price must be lower than the regular price.",
      );
    }

    const existingVariantIds = new Set(
      targetedProduct.variant.map((variant) => variant.id),
    );
    const existingGalleryIds = new Set(
      targetedProduct.gallery.map((item) => item.id),
    );

    if (variantIds.some((id) => !existingVariantIds.has(id))) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more variants do not belong to this product.",
      );
    }

    if (galleryIds.some((id) => !existingGalleryIds.has(id))) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more gallery items do not belong to this product.",
      );
    }

    const existingVariantsById = new Map(
      targetedProduct.variant.map((variant) => [variant.id, variant]),
    );
    for (const variant of variants ?? []) {
      const currentVariant = variant.id
        ? existingVariantsById.get(variant.id)
        : undefined;
      const nextPrice =
        variant.price ?? (currentVariant ? Number(currentVariant.price) : 0);
      const nextSalePrice =
        variant.salePrice === undefined
          ? currentVariant?.salePrice === null ||
            currentVariant?.salePrice === undefined
            ? null
            : Number(currentVariant.salePrice)
          : variant.salePrice;
      const nextStock = variant.stock ?? currentVariant?.stock ?? 0;
      const nextReservedStock =
        variant.reservedStock ?? currentVariant?.reservedStock ?? 0;

      if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Variant sale price must be lower than its regular price.",
        );
      }

      if (nextReservedStock > nextStock) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Reserved stock cannot exceed total stock.",
        );
      }
    }

    const uniqueCategoryIds = [...new Set(categories ?? [])];
    const [slugConflict, targetedBrand, targetedSizeChart, existingCategories] =
      await Promise.all([
        productFields.slug
          ? prisma.products.findFirst({
              where: {
                slug: productFields.slug,
                id: { not: productId },
              },
              select: { id: true },
            })
          : Promise.resolve(null),
        productFields.brandId
          ? prisma.brands.findUnique({
              where: { id: productFields.brandId },
              select: { id: true },
            })
          : Promise.resolve(null),
        productFields.sizeChartId
          ? prisma.sizeCharts.findFirst({
              where: {
                id: productFields.sizeChartId,
                isDeleted: false,
                isActive: true,
              },
              select: { id: true },
            })
          : Promise.resolve(null),
        categories !== undefined && uniqueCategoryIds.length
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

    if (slugConflict) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A product with this slug already exists.",
      );
    }

    if (
      productFields.brandId !== undefined &&
      productFields.brandId !== null &&
      !targetedBrand
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Brand not found.");
    }

    if (
      productFields.sizeChartId !== undefined &&
      productFields.sizeChartId !== null &&
      !targetedSizeChart
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Size chart not found.");
    }

    if (
      categories !== undefined &&
      existingCategories.length !== uniqueCategoryIds.length
    ) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "One or more categories are invalid, inactive, or deleted.",
      );
    }

    const productUpdateData: Prisma.ProductsUncheckedUpdateInput = {
      ...(productFields.brandId !== undefined && {
        brandId: productFields.brandId,
      }),
      ...(productFields.sizeChartId !== undefined && {
        sizeChartId: productFields.sizeChartId,
      }),
      ...(productFields.name !== undefined && { name: productFields.name }),
      ...(productFields.slug !== undefined && { slug: productFields.slug }),
      ...(productFields.shortDescription !== undefined && {
        shortDescription: productFields.shortDescription,
      }),
      ...(productFields.description !== undefined && {
        description: productFields.description,
      }),
      ...(productFields.price !== undefined && {
        price: productFields.price,
      }),
      ...(productFields.salePrice !== undefined && {
        salePrice: productFields.salePrice,
      }),
      ...(productFields.status !== undefined && {
        status: productFields.status,
      }),
      ...(productFields.isFeatured !== undefined && {
        isFeatured: productFields.isFeatured,
      }),
      ...(productFields.isNewArrival !== undefined && {
        isNewArrival: productFields.isNewArrival,
      }),
      ...(productFields.isBestSeller !== undefined && {
        isBestSeller: productFields.isBestSeller,
      }),
      ...(productFields.metaTitle !== undefined && {
        metaTitle: productFields.metaTitle,
      }),
      ...(productFields.metaDescription !== undefined && {
        metaDescription: productFields.metaDescription,
      }),
      ...(productFields.publishedAt !== undefined && {
        publishedAt: productFields.publishedAt,
      }),
    };

    let uploadedMainImage: UploadApiResponse | undefined;
    const uploadedVariantImages: (UploadApiResponse | undefined)[] = [];
    const uploadedGalleryImages: (UploadApiResponse | undefined)[] = [];
    const uploadTasks: (() => Promise<void>)[] = [];

    const uploadAndTrack = async (
      file: Express.Multer.File,
      folder: string,
    ) => {
      const uploadedImage = await uploadToCloudinary(file, folder);
      if (uploadedImage.public_id) {
        uploadedPublicIds.push(uploadedImage.public_id);
      }
      if (!uploadedImage.secure_url || !uploadedImage.public_id) {
        throw new AppError(
          httpStatus.INTERNAL_SERVER_ERROR,
          "Image upload failed.",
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
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "A variant image is missing.",
        );
      }
      uploadTasks.push(async () => {
        uploadedVariantImages[index] = await uploadAndTrack(
          file,
          "variant-img",
        );
      });
    }

    for (let index = 0; index < galleryImages.length; index += 1) {
      const file = galleryImages[index];
      if (!file) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "A gallery image is missing.",
        );
      }
      uploadTasks.push(async () => {
        uploadedGalleryImages[index] = await uploadAndTrack(
          file,
          "product-gallery",
        );
      });
    }

    await uploadImagesInBatches(uploadTasks);

    if (uploadedMainImage) {
      productUpdateData.image = uploadedMainImage.secure_url;
      productUpdateData.imagePublicId = uploadedMainImage.public_id;
    }

    const obsoletePublicIds: string[] = [];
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
              lowStockThreshold: true,
            },
          },
          gallery: {
            where: { isDeleted: false },
            select: {
              id: true,
              imagePublicId: true,
            },
          },
        },
      });

      if (!currentProduct) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
      }
      if (variants !== undefined) {
        await lockDefaultWarehouse(tx);
      }

      const nextPrice = productFields.price ?? Number(currentProduct.price);
      const nextSalePrice =
        productFields.salePrice === undefined
          ? currentProduct.salePrice === null
            ? null
            : Number(currentProduct.salePrice)
          : productFields.salePrice;
      if (nextSalePrice !== null && nextSalePrice >= nextPrice) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "Sale price must be lower than the regular price.",
        );
      }

      const currentVariantIds = new Set(
        currentProduct.variant.map((variant) => variant.id),
      );
      const currentGalleryIds = new Set(
        currentProduct.gallery.map((item) => item.id),
      );
      if (variantIds.some((id) => !currentVariantIds.has(id))) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "One or more variants do not belong to this product.",
        );
      }
      if (galleryIds.some((id) => !currentGalleryIds.has(id))) {
        throw new AppError(
          httpStatus.BAD_REQUEST,
          "One or more gallery items do not belong to this product.",
        );
      }

      if (uploadedMainImage) {
        obsoletePublicIds.push(currentProduct.imagePublicId);
      }

      const selectedProduct = Object.keys(productUpdateData).length
        ? await tx.products.update({
            where: { id: productId, isDeleted: false },
            data: productUpdateData,
            select: {
              id: true,
              name: true,
              slug: true,
              status: true,
              image: true,
            },
          })
        : await tx.products.findFirst({
            where: { id: productId, isDeleted: false },
            select: {
              id: true,
              name: true,
              slug: true,
              status: true,
              image: true,
            },
          });

      if (!selectedProduct) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
      }

      if (categories !== undefined) {
        await tx.categoryProducts.deleteMany({ where: { productId } });
        if (uniqueCategoryIds.length) {
          await tx.categoryProducts.createMany({
            data: uniqueCategoryIds.map((categoryId) => ({
              id: randomUUID(),
              productId,
              categoryId,
            })),
          });
        }
      }

      if (gallery !== undefined) {
        const retainedIds = galleryIds;
        const removedWhere: Prisma.ProductImagesWhereInput = {
          productId,
          isDeleted: false,
          ...(retainedIds.length ? { id: { notIn: retainedIds } } : {}),
        };
        const removedGallery = await tx.productImages.findMany({
          where: removedWhere,
          select: { id: true, imagePublicId: true },
        });
        obsoletePublicIds.push(
          ...removedGallery.map((item) => item.imagePublicId),
        );
        if (removedGallery.length) {
          await tx.productImages.updateMany({
            where: { id: { in: removedGallery.map((item) => item.id) } },
            data: { isDeleted: true },
          });
        }

        const currentGalleryById = new Map(
          currentProduct.gallery.map((item) => [item.id, item]),
        );
        for (let index = 0; index < gallery.length; index += 1) {
          const item = gallery[index];
          if (!item) continue;

          const uploadedImage = uploadedGalleryImages[index];
          if (item.id) {
            const existing = currentGalleryById.get(item.id);
            if (!existing) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "A gallery item does not belong to this product.",
              );
            }

            const data: Prisma.ProductImagesUncheckedUpdateInput = {
              ...(item.alt !== undefined && { alt: item.alt }),
              ...(item.logo !== undefined && { logo: item.logo }),
              ...(item.isPrimary !== undefined && {
                isPrimary: item.isPrimary,
              }),
              ...(item.sortOrder !== undefined && {
                sortOrder: item.sortOrder,
              }),
              ...(uploadedImage && {
                url: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
              }),
            };
            if (uploadedImage) {
              obsoletePublicIds.push(existing.imagePublicId);
            }
            if (Object.keys(data).length) {
              await tx.productImages.update({
                where: { id: item.id },
                data,
              });
            }
          } else {
            if (!uploadedImage || item.sortOrder === undefined) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "New gallery items require an image and sort order.",
              );
            }

            await tx.productImages.create({
              data: {
                productId,
                url: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
                sortOrder: item.sortOrder,
                ...(item.alt !== undefined && { alt: item.alt }),
                ...(item.logo !== undefined && { logo: item.logo }),
                ...(item.isPrimary !== undefined && {
                  isPrimary: item.isPrimary,
                }),
              },
            });
          }
        }
      }

      if (variants !== undefined) {
        const retainedIds = variantIds;
        const removedWhere: Prisma.ProductVariantsWhereInput = {
          productId,
          isDeleted: false,
          ...(retainedIds.length ? { id: { notIn: retainedIds } } : {}),
        };
        const removedVariants = await tx.productVariants.findMany({
          where: removedWhere,
          select: { id: true, imagePublicId: true },
        });
        if (removedVariants.length) {
          const removedVariantIds = removedVariants.map(
            (variant) => variant.id,
          );
          for (const variantId of [...removedVariantIds].sort()) {
            await tx.$queryRaw<{ id: string }[]>`
              SELECT "id" FROM "ProductVariants"
              WHERE "id" = ${variantId}::uuid AND "isDeleted" = false
              FOR UPDATE
            `;
          }
          const inventories = await tx.inventories.findMany({
            where: {
              variantId: { in: removedVariantIds },
              isDeleted: false,
            },
            select: {
              variantId: true,
              quantityOnHand: true,
              quantityReserved: true,
            },
          });
          if (
            inventories.some(
              (inventory) =>
                inventory.quantityOnHand > 0 || inventory.quantityReserved > 0,
            )
          ) {
            throw new AppError(
              httpStatus.CONFLICT,
              "Variants with physical or reserved stock cannot be removed.",
            );
          }
          const activeOperation = await tx.stockOperationItems.findFirst({
            where: {
              variantId: { in: removedVariantIds },
              operation: {
                status: {
                  in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"],
                },
              },
            },
            select: { id: true },
          });
          if (activeOperation) {
            throw new AppError(
              httpStatus.CONFLICT,
              "Variants referenced by active stock operations cannot be removed.",
            );
          }
        }
        obsoletePublicIds.push(
          ...removedVariants.map((variant) => variant.imagePublicId),
        );
        if (removedVariants.length) {
          await tx.productVariants.updateMany({
            where: { id: { in: removedVariants.map((variant) => variant.id) } },
            data: { isDeleted: true },
          });
        }

        const currentVariantsById = new Map(
          currentProduct.variant.map((variant) => [variant.id, variant]),
        );
        for (let index = 0; index < variants.length; index += 1) {
          const variant = variants[index];
          if (!variant) continue;

          const uploadedImage = uploadedVariantImages[index];
          if (variant.id) {
            const existing = currentVariantsById.get(variant.id);
            if (!existing) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "A variant does not belong to this product.",
              );
            }
            const nextVariantPrice = variant.price ?? Number(existing.price);
            const nextVariantSalePrice =
              variant.salePrice === undefined
                ? existing.salePrice === null
                  ? null
                  : Number(existing.salePrice)
                : variant.salePrice;
            const nextVariantStock = variant.stock ?? existing.stock;
            const nextVariantReserved =
              variant.reservedStock ?? existing.reservedStock;
            if (
              nextVariantSalePrice !== null &&
              nextVariantSalePrice >= nextVariantPrice
            ) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "Variant sale price must be lower than its regular price.",
              );
            }
            if (nextVariantReserved > nextVariantStock) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "Reserved stock cannot exceed total stock.",
              );
            }

            const data: Prisma.ProductVariantsUncheckedUpdateInput = {
              ...(variant.sku !== undefined && { sku: variant.sku }),
              ...(variant.barcode !== undefined && {
                barcode: variant.barcode,
              }),
              ...(variant.color !== undefined && { color: variant.color }),
              ...(variant.colorCode !== undefined && {
                colorCode: variant.colorCode,
              }),
              ...(variant.size !== undefined && { size: variant.size }),
              ...(variant.price !== undefined && { price: variant.price }),
              ...(variant.salePrice !== undefined && {
                salePrice: variant.salePrice,
              }),
              ...(variant.status !== undefined && {
                status: variant.status,
              }),
              ...(uploadedImage && {
                image: uploadedImage.secure_url,
                imagePublicId: uploadedImage.public_id,
              }),
            };
            if (uploadedImage) {
              obsoletePublicIds.push(existing.imagePublicId);
            }
            if (Object.keys(data).length) {
              await tx.productVariants.update({
                where: { id: variant.id },
                data,
              });
            }
            if (
              variant.stock !== undefined ||
              variant.reservedStock !== undefined ||
              variant.lowStockThreshold !== undefined
            ) {
              await syncLegacyVariantInventory(tx, {
                variantId: variant.id,
                ...(variant.stock !== undefined && { stock: variant.stock }),
                ...(variant.reservedStock !== undefined && {
                  reservedStock: variant.reservedStock,
                }),
                lowStockThreshold:
                  variant.lowStockThreshold ?? existing.lowStockThreshold,
                performedById: managerId,
              });
            }
          } else {
            if (
              !uploadedImage ||
              variant.sku === undefined ||
              variant.price === undefined ||
              variant.stock === undefined
            ) {
              throw new AppError(
                httpStatus.BAD_REQUEST,
                "New variants require an image, SKU, price, and stock.",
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
                ...(salePrice !== undefined && { salePrice }),
                ...(variant.barcode !== undefined && {
                  barcode: variant.barcode,
                }),
                ...(variant.color !== undefined && { color: variant.color }),
                ...(variant.colorCode !== undefined && {
                  colorCode: variant.colorCode,
                }),
                ...(variant.size !== undefined && { size: variant.size }),
              },
              select: { id: true },
            });
            await syncLegacyVariantInventory(tx, {
              variantId: createdVariant.id,
              stock: variant.stock,
              reservedStock: variant.reservedStock ?? 0,
              lowStockThreshold: variant.lowStockThreshold ?? 10,
              performedById: managerId,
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
          cleanupError,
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

    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A product with this slug already exists.",
      );
    }
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
    }

    throw error;
  }
};

const deleteProductFromDB = async (
  performerId: string | undefined,
  productId: string,
) => {
  await verifyProductManager(performerId);

  if (!isValidProductId(productId)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
  }

  return prisma.$transaction(async (tx) => {
    const productRows = await tx.$queryRaw<{ id: string }[]>`
      SELECT "id" FROM "Products"
      WHERE "id" = ${productId}::uuid AND "isDeleted" = false
      FOR UPDATE
    `;
    if (!productRows[0]) {
      const existingProduct = await tx.products.findUnique({
        where: { id: productId },
        select: { id: true },
      });
      if (!existingProduct) {
        throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
      }
      throw new AppError(
        httpStatus.CONFLICT,
        "Product has already been deleted.",
      );
    }

    const variants = await tx.productVariants.findMany({
      where: { productId, isDeleted: false },
      select: { id: true },
      orderBy: { id: "asc" },
    });
    for (const variant of variants) {
      await tx.$queryRaw<{ id: string }[]>`
        SELECT "id" FROM "ProductVariants"
        WHERE "id" = ${variant.id}::uuid AND "isDeleted" = false
        FOR UPDATE
      `;
    }
    const inventory = await tx.inventories.aggregate({
      where: {
        variantId: { in: variants.map((variant) => variant.id) },
        isDeleted: false,
      },
      _sum: { quantityOnHand: true, quantityReserved: true },
    });
    if (
      (inventory._sum.quantityOnHand ?? 0) > 0 ||
      (inventory._sum.quantityReserved ?? 0) > 0
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A product with physical or reserved stock cannot be deleted.",
      );
    }
    const activeOperation = await tx.stockOperationItems.findFirst({
      where: {
        variantId: { in: variants.map((variant) => variant.id) },
        operation: {
          status: { in: ["PENDING", "APPROVED", "IN_TRANSIT", "RESERVED"] },
        },
      },
      select: { id: true },
    });
    if (activeOperation) {
      throw new AppError(
        httpStatus.CONFLICT,
        "A product referenced by active stock operations cannot be deleted.",
      );
    }

    return tx.products.update({
      where: { id: productId },
      data: { isDeleted: true },
      select: {
        id: true,
        name: true,
        slug: true,
        isDeleted: true,
      },
    });
  });
};

const getALlProductsFromDB = async (query: TGetAllProductQuery) => {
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
    "updatedAt",
  ] as const;
  type SortField = (typeof sortableFields)[number];
  const sortBy: SortField =
    query.sortBy && sortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "createdAt";
  const sortOrder: Prisma.SortOrder =
    query.sortOrder === "asc" ? "asc" : "desc";
  const orderBy: Prisma.ProductsOrderByWithRelationInput = {
    [sortBy]: sortOrder,
  };
  const conditions: Prisma.ProductsWhereInput[] = [
    { isDeleted: false },
    { status: "ACTIVE" },
  ];

  if (query.status) conditions.push({ status: query.status });
  if (query.isFeatured !== undefined) {
    conditions.push({ isFeatured: query.isFeatured });
  }
  if (query.isNewArrival !== undefined) {
    conditions.push({ isNewArrival: query.isNewArrival });
  }
  if (query.isBestSeller !== undefined) {
    conditions.push({ isBestSeller: query.isBestSeller });
  }
  if (query.isDiscounted !== undefined) {
    conditions.push({
      salePrice: {
        not: null,
        lt: prisma.products.fields.price,
      },
    });
  }
  if (query.brandId) conditions.push({ brandId: query.brandId });
  if (query.sizeChartId) conditions.push({ sizeChartId: query.sizeChartId });

  if (query.categoryId) {
    conditions.push({
      categoryProducts: {
        some: {
          categoryId: query.categoryId,
          category: { isDeleted: false, status: "ACTIVE" },
        },
      },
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
  if (query.publishedAtFrom || query.publishedAtTo) {
    conditions.push({
      publishedAt: {
        ...(query.publishedAtFrom && { gte: query.publishedAtFrom }),
        ...(query.publishedAtTo && { lte: query.publishedAtTo }),
      },
    });
  }
  if (query.createdAtFrom || query.createdAtTo) {
    conditions.push({
      createdAt: {
        ...(query.createdAtFrom && { gte: query.createdAtFrom }),
        ...(query.createdAtTo && { lte: query.createdAtTo }),
      },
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
            mode: "insensitive",
          },
        },
      ],
    });
  }

  const where: Prisma.ProductsWhereInput = { AND: conditions };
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
            logo: true,
          },
        },
        categoryProducts: {
          where: {
            category: { isDeleted: false, status: "ACTIVE" },
          },
          select: {
            category: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
          },
        },
      },
      orderBy,
      skip,
      take: limit,
    }),
    prisma.products.count({ where }),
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

const isValidProductId = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );

const getSpecificProductFromDB = async (productId: string) => {
  if (!isValidProductId(productId)) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
  }

  const product = await prisma.products.findFirst({
    where: {
      id: productId,
      isDeleted: false,
      status: "ACTIVE",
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
          logo: true,
        },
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
              sortOrder: true,
            },
            orderBy: { sortOrder: "asc" },
          },
        },
      },
      categoryProducts: {
        where: {
          category: { isDeleted: false, status: "ACTIVE" },
        },
        select: {
          category: {
            select: {
              id: true,
              name: true,
              slug: true,
              image: true,
            },
          },
        },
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
          status: true,
        },
      },
      gallery: {
        where: { isDeleted: false },
        select: {
          id: true,
          url: true,
          alt: true,
          logo: true,
          isPrimary: true,
          sortOrder: true,
        },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found.");
  }

  return product;
};

export const ProductServices = {
  createProductOnDB,
  getALlProductsFromDB,
  getSpecificProductFromDB,
  updateProductOnDB,
  deleteProductFromDB,
};
