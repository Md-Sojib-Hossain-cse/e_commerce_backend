import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import type { TCreateCategoryProduct } from "./categoryProduct.interface";
import httpStatus from "http-status";

const AssignAProductToCategoryOnDB = async (
  performerId: string,
  payload: TCreateCategoryProduct,
) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Only admin or super admin can assign a product to category!",
    );
  }
  const { categoryId, productId } = payload;
  const isValidCategory = await prisma.categories.findUnique({
    where: {
      id: categoryId,
      isDeleted: false,
    },
    select: {
      status: true,
    },
  });

  if (!isValidCategory?.status) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Category!");
  }

  const isValidProduct = await prisma.products.findUnique({
    where: {
      id: productId,
      isDeleted: false,
    },
    select: {
      status: true,
    },
  });

  if (!isValidProduct?.status) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Product!");
  }

  const isAlreadyAssigned = await prisma.categoryProducts.findFirst({
    where: {
      productId,
      categoryId,
    },
  });

  if (isAlreadyAssigned) {
    throw new AppError(
      httpStatus.CONFLICT,
      "Product is already assigned to target category.",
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
          status: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          status: true,
        },
      },
    },
  });

  return result;
};

const AssignMultipleProductsToCategoryOnDB = async (
  performerId: string,
  payload: TCreateCategoryProduct[],
) => {
  // 1. Authentication check
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication required.");
  }

  // 2. Payload validation
  if (!payload.length) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please provide at least one category product!",
    );
  }

  // 3. Find performer
  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
    },
    select: {
      role: true,
      status: true,
    },
  });

  if (!performer) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (performer.status !== "ACTIVE") {
    throw new AppError(httpStatus.FORBIDDEN, "Your account is not active.");
  }

  if (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only admins can assign products to categories.",
    );
  }

  // 4. Check duplicate pairs in request
  const uniquePairs = new Set(
    payload.map((item) => `${item.productId}:${item.categoryId}`),
  );

  if (uniquePairs.size !== payload.length) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Duplicate product-category pairs found in request.",
    );
  }

  // 5. Extract unique product and category IDs
  const uniqueProductIds = [...new Set(payload.map((item) => item.productId))];

  const uniqueCategoryIds = [
    ...new Set(payload.map((item) => item.categoryId)),
  ];

  console.log(uniqueProductIds);

  // 6. Verify products and categories
  const [existingProducts, existingCategories] = await Promise.all([
    prisma.products.findMany({
      where: {
        id: { in: uniqueProductIds },
      },
      select: {
        id: true,
      },
    }),

    prisma.categories.findMany({
      where: {
        id: { in: uniqueCategoryIds },
      },
      select: {
        id: true,
      },
    }),
  ]);

  if (existingProducts.length !== uniqueProductIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more provided products were not found.",
    );
  }

  if (existingCategories.length !== uniqueCategoryIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more provided categories were not found.",
    );
  }

  // 7. Check existing product-category relationships
  const existingCategoryProducts = await prisma.categoryProducts.findMany({
    where: {
      OR: payload.map((item) => ({
        productId: item.productId,
        categoryId: item.categoryId,
      })),
    },
    select: {
      productId: true,
      categoryId: true,
    },
  });

  if (existingCategoryProducts.length > 0) {
    throw new AppError(
      httpStatus.CONFLICT,
      "One or more product-category relationships already exist.",
    );
  }

  // 8. Bulk create
  const result = await prisma.categoryProducts.createMany({
    data: payload,
  });

  // 9. Return result
  return {
    count: result.count,
    message: `${result.count} products assigned to categories successfully.`,
  };
};

const GetAllCategoryProductFromDB = async () => {};

const GetSpecificCategoryProductFromDB = async () => {};

const UpdateSpecificCategoryProductInDB = async () => {};

const DeleteSpecificCategoryProductFromDB = async () => {};

const DeleteBulkCategoryProductFromDB = async () => {};

const GetAllProductsOfSpecificCategoryFromDB = async () => {};

const GetCategoriesAssignedToSpecificProductFromDB = async () => {};

export const CategoryProductServices = {
  AssignAProductToCategoryOnDB,
  AssignMultipleProductsToCategoryOnDB,
  GetAllCategoryProductFromDB,
  GetSpecificCategoryProductFromDB,
  UpdateSpecificCategoryProductInDB,
  DeleteSpecificCategoryProductFromDB,
  DeleteBulkCategoryProductFromDB,
  GetAllProductsOfSpecificCategoryFromDB,
  GetCategoriesAssignedToSpecificProductFromDB,
};
