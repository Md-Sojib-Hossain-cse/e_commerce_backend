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

const AssignMultipleProductsToCategoryOnDB = async () => {};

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
