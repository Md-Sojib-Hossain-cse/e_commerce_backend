import { z } from "zod";
import { AddressType } from "../../../generated/prisma/enums";

// Create Address
export const createAddressValidationSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name cannot exceed 50 characters."),

  phone: z
    .string()
    .trim()
    .regex(
      /^\+?[1-9]\d{6,14}$/,
      "Please provide a valid phone number (7–15 digits, optionally starting with +).",
    ),

  addressType: z.nativeEnum(AddressType, {
    message: "Please provide a valid address type.",
  }),

  addressLine: z
    .string()
    .trim()
    .min(5, "Address line must be at least 5 characters long.")
    .max(100, "Address line cannot exceed 100 characters."),

  city: z
    .string()
    .trim()
    .min(2, "City must be at least 2 characters long.")
    .max(30, "City cannot exceed 30 characters."),

  district: z
    .string()
    .trim()
    .min(2, "District must be at least 2 characters long.")
    .max(30, "District cannot exceed 30 characters."),

  postalCode: z
    .string()
    .trim()
    .max(6, "Postal code cannot exceed 6 characters.")
    .optional()
    .nullable(),

  country: z
    .string()
    .trim()
    .min(2, "Country must be at least 2 characters long.")
    .max(30, "Country cannot exceed 30 characters."),

  landmark: z.string().trim().optional().nullable(),

  deliveryInstructions: z
    .string()
    .trim()
    .max(150, "Delivery instructions cannot exceed 150 characters.")
    .default(""),

  isDefaultBilling: z.enum(["true", "false"]).optional().default("false"),

  isDefaultShipping: z.enum(["true", "false"]).optional().default("false"),
});

// Update Address
export const updateAddressSchema = createAddressValidationSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Please provide at least one field to update.",
  });

export const updateAddressValidationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters long.")
      .max(50, "Name cannot exceed 50 characters.")
      .optional(),

    phone: z
      .string()
      .trim()
      .regex(
        /^\+?[1-9]\d{6,14}$/,
        "Please provide a valid phone number (7–15 digits, optionally starting with +).",
      )
      .optional(),

    addressType: z
      .nativeEnum(AddressType, {
        message: "Please provide a valid address type.",
      })
      .optional(),

    addressLine: z
      .string()
      .trim()
      .min(5, "Address line must be at least 5 characters long.")
      .max(100, "Address line cannot exceed 100 characters.")
      .optional(),

    city: z
      .string()
      .trim()
      .min(2, "City must be at least 2 characters long.")
      .max(30, "City cannot exceed 30 characters.")
      .optional(),

    district: z
      .string()
      .trim()
      .min(2, "District must be at least 2 characters long.")
      .max(30, "District cannot exceed 30 characters.")
      .optional(),

    postalCode: z
      .string()
      .trim()
      .max(6, "Postal code cannot exceed 6 characters.")
      .nullable()
      .optional(),

    country: z
      .string()
      .trim()
      .min(2, "Country must be at least 2 characters long.")
      .max(30, "Country cannot exceed 30 characters.")
      .optional(),

    landmark: z.string().trim().nullable().optional(),

    deliveryInstructions: z
      .string()
      .trim()
      .max(150, "Delivery instructions cannot exceed 150 characters.")
      .optional(),

    isDefaultBilling: z.enum(["true", "false"]).optional(),

    isDefaultShipping: z.enum(["true", "false"]).optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "Please provide at least one field to update.",
  });
