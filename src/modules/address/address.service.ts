import httpStatus from "http-status";
import AppError from "../../errors/appError";
import type { TCreateAddress } from "./address.interface";
import { prisma } from "../../lib/prisma";
import { toBoolean } from "../../helper";

const createAddressOnDB = async (
  performerId: string,
  payload: TCreateAddress,
) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You do not have permission to create an address",
    );
  }

  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
    },
    select: {
      id: true,
      status: true,
    },
  });

  if (!performer || performer.status !== "ACTIVE") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Please try to login using a valid user account!",
    );
  }

  const safePayload = {
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    addressType: payload.addressType,
    addressLine: payload.addressLine.trim(),
    city: payload.city.trim(),
    district: payload.district.trim(),
    ...(payload.postalCode !== undefined && {
      postalCode: payload.postalCode.trim(),
    }),
    country: payload.country.trim(),
    ...(payload.landmark !== undefined && {
      landmark: payload.landmark.trim(),
    }),
    deliveryInstructions: payload.deliveryInstructions.trim(),
    ...(payload.isDefaultBilling !== undefined && {
      isDefaultBilling: toBoolean(payload.isDefaultBilling),
    }),
    ...(payload.isDefaultShipping !== undefined && {
      isDefaultShipping: toBoolean(payload.isDefaultShipping),
    }),
  };

  const result = await prisma.$transaction(async (tx) => {
    const addressCount = await tx.addresses.count({
      where: {
        userId: performer.id,
      },
    });

    if (addressCount >= 4) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        "You have already reached maximum amount of address , please delete one to add a new address or update existing!",
      );
    }

    if (safePayload.isDefaultBilling) {
      await tx.addresses.updateMany({
        where: {
          userId: performer.id,
          isDefaultBilling: true,
        },
        data: {
          isDefaultBilling: false,
        },
      });
    }

    if (safePayload.isDefaultShipping) {
      await tx.addresses.updateMany({
        where: {
          userId: performer.id,
          isDefaultShipping: true,
        },
        data: {
          isDefaultShipping: false,
        },
      });
    }

    const result = await tx.addresses.create({
      data: {
        userId: performer.id,
        ...safePayload,
      },
    });

    return result;
  });

  return result;
};

const getMyAddressesFromDB = async (performerId: string) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You do not have permission to access any address!",
    );
  }

  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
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
          updatedAt: true,
        },
        orderBy: {
          updatedAt: "desc",
        },
      },
    },
  });

  if (!performer) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found!");
  }

  if (performer.status !== "ACTIVE") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Your account has been deactivated or suspended , please contact our support team for further details!",
    );
  }

  return performer.addresses;
};

const getSpecificAddress = async (performerId: string, addressId: string) => {
  if (!performerId) {
    throw new AppError(
      httpStatus.UNAUTHORIZED,
      "You do not have permission to access this user address!",
    );
  }
  if (!addressId) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Please try to access a valid address!",
    );
  }

  const performer = await prisma.users.findUnique({
    where: {
      id: performerId,
      isDeleted: false,
    },
    select: {
      id: true,
      status: true,
      role: true,
    },
  });

  if (!performer) {
    throw new AppError(httpStatus.NOT_FOUND, "User not Found!");
  }

  if (performer.status !== "ACTIVE") {
    throw new AppError(
      httpStatus.FORBIDDEN,
      "Your account has been deactivated or suspended please try to contact our support for any further information!",
    );
  }

  const isAdmin =
    performer.role === "ADMIN" || performer.role === "SUPER_ADMIN";

  const address = await prisma.addresses.findFirst({
    where: {
      id: addressId,
      ...(isAdmin ? {} : { userId: performer.id }),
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
      updatedAt: true,
    },
  });

  if (!address) {
    throw new AppError(httpStatus.NOT_FOUND, "Address not found!");
  }

  return address;
};

export const AddressServices = {
  createAddressOnDB,
  getMyAddressesFromDB,
  getSpecificAddress,
};
