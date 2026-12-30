import type { CategoryProductsWhereInput } from "../../../generated/prisma/models";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import { allowedCategoryProductSortableFields } from "./categoryProduct.consts";
import type {
  TCreateCategoryProduct,
  TDeleteBulkProduct,
  TGetAllCategoryProductsQuery,
} from "./categoryProduct.interface";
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

const GetAllCategoryProductsFromDB = async (
  query: TGetAllCategoryProductsQuery,
) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  type SortField = (typeof allowedCategoryProductSortableFields)[number];

  const sortBy: SortField =
    typeof query.sortBy === "string" &&
    allowedCategoryProductSortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "productId";
  const sortOrder = query.sortOrder;

  const andConditions: CategoryProductsWhereInput[] = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId,
    });
  }

  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId,
    });
  }

  andConditions.push({ isDeleted: false });

  //   if (query.isDeleted) {
  //     andConditions.push({
  //       isDeleted: toBoolean(query.isDeleted),
  //     });
  //   }

  const result = await prisma.categoryProducts.findMany({
    where: {
      AND: andConditions,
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
              name: true,
            },
          },
          description: true,
          image: true,
          isBestSeller: true,
          isFeatured: true,
          isNewArrival: true,
          price: true,
        },
      },
      categoryId: true,
      productId: true,
    },
    orderBy: { [sortBy]: sortOrder },
  });
  return result;
};

const GetSpecificCategoryProductFromDB = async (id: string) => {
  if (!id) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Category product!");
  }

  const result = await prisma.categoryProducts.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
          metaTitle: true,
          metaDescription: true,
        },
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
            },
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
              rating: true,
            },
          },
          status: true,
        },
      },
    },
  });

  return result;
};

const UpdateSpecificCategoryProductInDB = async (
  performerId: string,
  id: string,
  payload: TCreateCategoryProduct,
) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "Only admin or super admin can update category product!",
    );
  }

  if (!id) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Category product!");
  }

  if (!Object.keys(payload).length) {
    throw new AppError(httpStatus.BAD_REQUEST, "Insufficient information!");
  }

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

  if (
    (performer.role !== "ADMIN" && performer.role !== "SUPER_ADMIN") ||
    performer.status !== "ACTIVE"
  ) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to update category product!",
    );
  }
  if (payload.categoryId) {
    const isCategoryValid = await prisma.categories.findUnique({
      where: {
        id: payload.categoryId,
      },
      select: {
        id: true,
      },
    });

    if (!isCategoryValid) {
      throw new AppError(httpStatus.NOT_FOUND, "Invalid category!");
    }
  }

  if (payload.productId) {
    const isProductValid = await prisma.products.findUnique({
      where: {
        id: payload.productId,
      },
      select: {
        id: true,
      },
    });

    if (!isProductValid) {
      throw new AppError(httpStatus.NOT_FOUND, "Invalid category!");
    }
  }

  const isCategoryProductExists = await prisma.categoryProducts.findUnique({
    where: {
      id: id,
    },
    select: {
      id: true,
    },
  });

  if (!isCategoryProductExists) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid category product!");
  }

  const result = await prisma.categoryProducts.update({
    where: {
      id,
    },
    data: payload,
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });

  return result;
};

const DeleteSpecificCategoryProductFromDB = async (
  performerId: string,
  id: string,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication needed!");
  }

  const isDeletable = await prisma.categoryProducts.findUnique({
    where: {
      id,
      isDeleted: false,
    },
  });

  if (!isDeletable) {
    throw new AppError(httpStatus.NOT_FOUND, "Category product not found!");
  }

  const result = await prisma.categoryProducts.update({
    where: {
      id,
    },
    data: {
      isDeleted: true,
    },
  });
  return result;
};

const DeleteBulkCategoryProductFromDB = async (
  performerId: string,
  payload: TDeleteBulkProduct,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication Required!");
  }

  const uniqueCategoryProductIds = Array.from(new Set(payload.ids));

  const isAllCategoryProductsValid = await prisma.categoryProducts.findMany({
    where: {
      id: {
        in: uniqueCategoryProductIds,
      },
      isDeleted: false,
    },
    select: {
      id: true,
    },
  });

  if (isAllCategoryProductsValid.length !== uniqueCategoryProductIds.length) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "One or more category products are invalid!",
    );
  }

  const result = await prisma.categoryProducts.updateMany({
    where: {
      id: {
        in: uniqueCategoryProductIds,
      },
    },
    data: {
      isDeleted: true,
    },
  });

  return result && { success: true };
};

const GetAllProductsOfSpecificCategoryFromDB = async (
  slug: string,
  query: TGetAllCategoryProductsQuery,
) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  type SortField = (typeof allowedCategoryProductSortableFields)[number];

  const sortBy: SortField =
    typeof query.sortBy === "string" &&
    allowedCategoryProductSortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "productId";
  const sortOrder = query.sortOrder;

  const andConditions: CategoryProductsWhereInput[] = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId,
    });
  }

  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId,
    });
  }

  andConditions.push({ isDeleted: false });

  if (!slug) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Category!");
  }

  const result = await prisma.categoryProducts.findMany({
    where: {
      ...(slug !== "all" && {
        category: {
          slug: slug.trim().toLowerCase(),
        },
      }),
      AND: andConditions,
    },
    skip,
    take: limit,
    orderBy: {
      [sortBy]: sortOrder,
    },
    select: {
      id: true,
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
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
              slug: true,
            },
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
              rating: true,
            },
          },
          status: true,
          createdAt: true,
        },
      },
    },
  });

  return result;
};

const GetCategoriesAssignedToSpecificProductFromDB = async (
  productId: string,
  query: TGetAllCategoryProductsQuery,
) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  type SortField = (typeof allowedCategoryProductSortableFields)[number];

  const sortBy: SortField =
    typeof query.sortBy === "string" &&
    allowedCategoryProductSortableFields.includes(query.sortBy as SortField)
      ? (query.sortBy as SortField)
      : "productId";
  const sortOrder = query.sortOrder;

  const andConditions: CategoryProductsWhereInput[] = [];
  if (query.productId) {
    andConditions.push({
      productId: query.productId,
    });
  }

  if (query.categoryId) {
    andConditions.push({
      categoryId: query.categoryId,
    });
  }

  andConditions.push({ isDeleted: false });

  if (!productId) {
    throw new AppError(httpStatus.NOT_FOUND, "Invalid Product!");
  }

  const result = await prisma.categoryProducts.findMany({
    where: {
      productId,
      AND: andConditions,
    },
    skip,
    take: limit,
    orderBy: {
      [sortBy]: sortOrder,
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
              slug: true,
            },
          },
          name: true,
          slug: true,
        },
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
          metaDescription: true,
        },
      },
    },
  });

  return result;
};

export const CategoryProductServices = {
  AssignAProductToCategoryOnDB,
  AssignMultipleProductsToCategoryOnDB,
  GetAllCategoryProductsFromDB,
  GetSpecificCategoryProductFromDB,
  UpdateSpecificCategoryProductInDB,
  DeleteSpecificCategoryProductFromDB,
  DeleteBulkCategoryProductFromDB,
  GetAllProductsOfSpecificCategoryFromDB,
  GetCategoriesAssignedToSpecificProductFromDB,
};
