import z from "zod";
import {
  ContactMessageCategory,
  ContactMessageStatus,
} from "../../../generated/prisma/enums";

import {
  allowedContactMessageSortableFields,
  CONTACT_MESSAGE_DEFAULT_LIMIT,
  CONTACT_MESSAGE_DEFAULT_PAGE,
  CONTACT_MESSAGE_MAX_LIMIT,
} from "./contactMessage.consts";

// =============================================
// 1. CREATE CONTACT MESSAGE
// =============================================

export const createContactMessageValidationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name cannot exceed 50 characters"),

    email: z
      .string()
      .trim()
      .email("Please provide a valid email address")
      .max(50, "Email cannot exceed 50 characters"),

    phone: z
      .string()
      .trim()
      .max(15, "Phone cannot exceed 15 characters")
      .optional()
      .nullable(),

    subject: z
      .string()
      .trim()
      .min(3, "Subject must be at least 3 characters")
      .max(50, "Subject cannot exceed 50 characters"),

    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters")
      .max(5000, "Message cannot exceed 5000 characters"),

    category: z
      .nativeEnum(ContactMessageCategory)
      .default(ContactMessageCategory.GENERAL),
  })
  .strict();

export type TCreateContactMessagePayload = z.infer<
  typeof createContactMessageValidationSchema
>;

// =============================================
// 2. GET ALL CONTACT MESSAGES QUERY
// =============================================

export const getAllContactMessagesQueryValidationSchema = z
  .object({
    // Search
    searchTerm: z.string().trim().optional(),

    name: z.string().trim().optional(),

    email: z.string().trim().optional(),

    // Pagination
    page: z.coerce.number().int().min(1).default(CONTACT_MESSAGE_DEFAULT_PAGE),

    limit: z.coerce
      .number()
      .int()
      .min(1)
      .max(CONTACT_MESSAGE_MAX_LIMIT)
      .default(CONTACT_MESSAGE_DEFAULT_LIMIT),

    // Sorting
    sortBy: z.enum(allowedContactMessageSortableFields).default("createdAt"),

    sortOrder: z.enum(["asc", "desc"]).default("desc"),

    // Filters
    category: z.nativeEnum(ContactMessageCategory).optional(),

    status: z.nativeEnum(ContactMessageStatus).optional(),

    userId: z.string().uuid().optional(),

    // Include deleted messages
    isDeleted: z
      .enum(["true", "false"])
      .transform((value) => value === "true")
      .optional(),

    // Date filters
    createdAtFrom: z.coerce.date().optional(),

    createdAtTo: z.coerce.date().optional(),
  })
  .strict()
  .refine(
    (data) =>
      !data.createdAtFrom ||
      !data.createdAtTo ||
      data.createdAtFrom <= data.createdAtTo,
    {
      message: "createdAtFrom must be earlier than or equal to createdAtTo",
      path: ["createdAtTo"],
    },
  );

export type TGetAllContactMessagesQuery = z.infer<
  typeof getAllContactMessagesQueryValidationSchema
>;

// =============================================
// 3. GET CONTACT MESSAGE BY ID
// =============================================

export const getContactMessageByIdValidationSchema = z
  .object({
    id: z.string().uuid("Please provide a valid contact message ID"),
  })
  .strict();

export type TGetContactMessageById = z.infer<
  typeof getContactMessageByIdValidationSchema
>;

// =============================================
// 4. UPDATE CONTACT MESSAGE
// =============================================

export const updateContactMessageValidationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name cannot exceed 50 characters")
      .optional(),

    email: z
      .string()
      .trim()
      .email("Please provide a valid email address")
      .max(50, "Email cannot exceed 50 characters")
      .optional(),

    phone: z
      .string()
      .trim()
      .max(15, "Phone cannot exceed 15 characters")
      .optional()
      .nullable(),

    subject: z
      .string()
      .trim()
      .min(3, "Subject must be at least 3 characters")
      .max(50, "Subject cannot exceed 50 characters")
      .optional(),

    message: z
      .string()
      .trim()
      .min(10, "Message must be at least 10 characters")
      .max(5000, "Message cannot exceed 5000 characters")
      .optional(),

    category: z.nativeEnum(ContactMessageCategory).optional(),

    adminNote: z
      .string()
      .trim()
      .max(5000, "Admin note cannot exceed 5000 characters")
      .optional()
      .nullable(),

    repliedAt: z.coerce.date().optional().nullable(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required to update contact message",
  });

export type TUpdateContactMessagePayload = z.infer<
  typeof updateContactMessageValidationSchema
>;

// =============================================
// 5. UPDATE CONTACT MESSAGE STATUS
// =============================================

export const updateContactMessageStatusValidationSchema = z
  .object({
    status: z.nativeEnum(ContactMessageStatus),
  })
  .strict();

export type TUpdateContactMessageStatusPayload = z.infer<
  typeof updateContactMessageStatusValidationSchema
>;

// =============================================
// 6. MARK CONTACT MESSAGE AS READ
// =============================================

export const markContactMessageReadValidationSchema = z.object({}).strict();

// =============================================
// 7. DELETE CONTACT MESSAGE
// =============================================

export const deleteContactMessageValidationSchema = z.object({}).strict();

// =============================================
// 8. RESTORE CONTACT MESSAGE
// =============================================

export const restoreContactMessageValidationSchema = z.object({}).strict();
