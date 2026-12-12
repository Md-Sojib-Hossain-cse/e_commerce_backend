import httpStatus from "http-status";
import { Prisma } from "../../../generated/prisma/client";
import type { UserRoles } from "../../../generated/prisma/enums";
import AppError from "../../errors/appError";
import { prisma } from "../../lib/prisma";
import {
  allowedProductReviewSortableFields,
  PRODUCT_REVIEW_DEFAULT_LIMIT,
  PRODUCT_REVIEW_DEFAULT_PAGE,
  PRODUCT_REVIEW_MAX_LIMIT,
  PUBLIC_PRODUCT_REVIEW_STATUS,
} from "./productReview.consts";
import type {
  TGetProductReviewsQuery,
  TModerateProductReviewPayload,
  TUpdateProductReviewPayload,
} from "./productReview.interface";
import type { TCreateProductReviewRequest } from "./productReview.validations";

const createProductReviewOnDB = async (
  performerId: string | undefined,
  payload: TCreateProductReviewRequest,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  const reviewer = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      isDeleted: true,
      role: true,
      status: true,
    },
  });

  if (!reviewer || reviewer.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (reviewer.status !== "ACTIVE" || reviewer.role !== "CUSTOMER") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only active customers can create product reviews.",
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

  try {
    return await prisma.productReviews.create({
      data: {
        productId: product.id,
        userId: performerId,
        rating: payload.rating,
        comment: payload.comment,
        status: "PENDING",
        isVerifiedPurchase: false,
        ...(payload.title !== undefined && { title: payload.title }),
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
            image: true,
          },
        },
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new AppError(
        httpStatus.CONFLICT,
        "You have already reviewed this product.",
      );
    }

    throw error;
  }
};

const getSpecificProductReviewFromDB = async (
  reviewId: string,
  viewerRole?: UserRoles,
) => {
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      reviewId,
    )
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product review ID.");
  }

  const isModerator = viewerRole === "ADMIN" || viewerRole === "SUPER_ADMIN";
  const review = await prisma.productReviews.findFirst({
    where: {
      id: reviewId,
      ...(!isModerator && { status: PUBLIC_PRODUCT_REVIEW_STATUS }),
      product: {
        isDeleted: false,
        ...(!isModerator && { status: "ACTIVE" }),
      },
      user: { isDeleted: false },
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
          image: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
          slug: true,
          image: true,
        },
      },
    },
  });

  if (!review) {
    throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
  }

  return review;
};

const updateProductReviewOnDB = async (
  performerId: string | undefined,
  reviewId: string,
  payload: TUpdateProductReviewPayload,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      reviewId,
    )
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product review ID.");
  }

  const [performer, review] = await Promise.all([
    prisma.users.findUnique({
      where: { id: performerId },
      select: {
        isDeleted: true,
        role: true,
        status: true,
      },
    }),
    prisma.productReviews.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        userId: true,
        status: true,
        product: {
          select: { isDeleted: true },
        },
      },
    }),
  ]);

  if (!performer || performer.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (performer.status !== "ACTIVE") {
    throw new AppError(httpStatus.FORBIDDEN, "Your account is not active.");
  }

  const isAdministrator =
    performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to update product reviews.",
    );
  }

  if (!review || review.product.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
  }

  if (!isAdministrator && review.userId !== performerId) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You can only update your own product reviews.",
    );
  }

  const data: Prisma.ProductReviewsUpdateInput = {
    ...(payload.rating !== undefined && { rating: payload.rating }),
    ...(payload.title !== undefined && { title: payload.title }),
    ...(payload.comment !== undefined && { comment: payload.comment }),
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
        updatedAt: true,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
    }

    throw error;
  }
};

const deleteProductReviewFromDB = async (
  performerId: string | undefined,
  reviewId: string,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      reviewId,
    )
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product review ID.");
  }

  const [performer, review] = await Promise.all([
    prisma.users.findUnique({
      where: { id: performerId },
      select: {
        isDeleted: true,
        role: true,
        status: true,
      },
    }),
    prisma.productReviews.findUnique({
      where: { id: reviewId },
      select: {
        id: true,
        userId: true,
      },
    }),
  ]);

  if (!performer || performer.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (performer.status !== "ACTIVE") {
    throw new AppError(httpStatus.FORBIDDEN, "Your account is not active.");
  }

  const isAdministrator =
    performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";
  if (performer.role !== "CUSTOMER" && !isAdministrator) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You do not have permission to delete product reviews.",
    );
  }

  if (!review) {
    throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
  }

  if (!isAdministrator && review.userId !== performerId) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "You can only delete your own product reviews.",
    );
  }

  try {
    return await prisma.productReviews.delete({
      where: { id: reviewId },
      select: {
        id: true,
        productId: true,
        userId: true,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
    }

    throw error;
  }
};

const getAllProductReviewsFromDB = async (
  query: TGetProductReviewsQuery,
  viewerRole?: UserRoles,
) => {
  const page = Math.max(
    PRODUCT_REVIEW_DEFAULT_PAGE,
    Number(query.page) || PRODUCT_REVIEW_DEFAULT_PAGE,
  );
  const limit = Math.min(
    PRODUCT_REVIEW_MAX_LIMIT,
    Math.max(1, Number(query.limit) || PRODUCT_REVIEW_DEFAULT_LIMIT),
  );
  const sortBy =
    query.sortBy && allowedProductReviewSortableFields.includes(query.sortBy)
      ? query.sortBy
      : "createdAt";
  const sortOrder: Prisma.SortOrder =
    query.sortOrder === "asc" ? "asc" : "desc";
  const isModerator = viewerRole === "ADMIN" || viewerRole === "SUPER_ADMIN";
  const conditions: Prisma.ProductReviewsWhereInput[] = [
    {
      product: {
        isDeleted: false,
        ...(!isModerator && { status: "ACTIVE" }),
      },
    },
    { user: { isDeleted: false } },
    ...(!isModerator
      ? [{ status: PUBLIC_PRODUCT_REVIEW_STATUS }]
      : query.status
        ? [{ status: query.status }]
        : []),
  ];

  if (query.productId) conditions.push({ productId: query.productId });
  if (query.userId) conditions.push({ userId: query.userId });
  if (query.rating !== undefined) conditions.push({ rating: query.rating });

  if (query.searchTerm) {
    conditions.push({
      OR: [
        { title: { contains: query.searchTerm, mode: "insensitive" } },
        { comment: { contains: query.searchTerm, mode: "insensitive" } },
      ],
    });
  }

  const where: Prisma.ProductReviewsWhereInput = { AND: conditions };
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
            image: true,
          },
        },
        product: {
          select: {
            id: true,
            name: true,
            slug: true,
            image: true,
          },
        },
      },
      orderBy: { [sortBy]: sortOrder },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.productReviews.count({ where }),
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

const getProductReviewStatisticsFromDB = async (productId: string) => {
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      productId,
    )
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product ID.");
  }

  const where: Prisma.ProductReviewsWhereInput = {
    productId,
    status: PUBLIC_PRODUCT_REVIEW_STATUS,
    product: {
      isDeleted: false,
      status: "ACTIVE",
    },
    user: { isDeleted: false },
  };
  const [product, aggregate, ratingGroups, verifiedPurchaseReviewCount] =
    await Promise.all([
      prisma.products.findFirst({
        where: {
          id: productId,
          isDeleted: false,
          status: "ACTIVE",
        },
        select: { id: true },
      }),
      prisma.productReviews.aggregate({
        where,
        _avg: { rating: true },
        _count: { _all: true },
      }),
      prisma.productReviews.groupBy({
        by: ["rating"],
        where,
        _count: { _all: true },
      }),
      prisma.productReviews.count({
        where: {
          ...where,
          isVerifiedPurchase: true,
        },
      }),
    ]);

  if (!product) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      "An active product with this ID was not found.",
    );
  }

  const distributionByRating = new Map(
    ratingGroups.map((group) => [group.rating, group._count._all]),
  );
  const ratingDistribution = [1, 2, 3, 4, 5].map((rating) => ({
    rating,
    count: distributionByRating.get(rating) ?? 0,
  }));

  return {
    productId,
    averageRating: aggregate._avg.rating,
    totalReviews: aggregate._count._all,
    verifiedPurchaseReviewCount,
    ratingDistribution,
  };
};

const getPendingProductReviewsFromDB = async (query: TGetProductReviewsQuery) =>
  getAllProductReviewsFromDB(
    {
      ...query,
      status: "PENDING",
    },
    "ADMIN",
  );

const moderateProductReviewOnDB = async (
  performerId: string | undefined,
  reviewId: string,
  payload: TModerateProductReviewPayload,
) => {
  if (!performerId) {
    throw new AppError(httpStatus.UNAUTHORIZED, "Authentication is required.");
  }

  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      reviewId,
    )
  ) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid product review ID.");
  }

  const moderator = await prisma.users.findUnique({
    where: { id: performerId },
    select: {
      isDeleted: true,
      role: true,
      status: true,
    },
  });

  if (!moderator || moderator.isDeleted) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found.");
  }

  if (
    moderator.status !== "ACTIVE" ||
    (moderator.role !== "ADMIN" && moderator.role !== "SUPER_ADMIN")
  ) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Only active admins can moderate product reviews.",
    );
  }

  const review = await prisma.productReviews.findFirst({
    where: {
      id: reviewId,
      product: { isDeleted: false },
    },
    select: { id: true },
  });

  if (!review) {
    throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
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
        updatedAt: true,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new AppError(httpStatus.NOT_FOUND, "Product review not found.");
    }

    throw error;
  }
};

export const ProductReviewServices = {
  createProductReviewOnDB,
  getAllProductReviewsFromDB,
  getSpecificProductReviewFromDB,
  updateProductReviewOnDB,
  deleteProductReviewFromDB,
  getProductReviewStatisticsFromDB,
  getPendingProductReviewsFromDB,
  moderateProductReviewOnDB,
};
