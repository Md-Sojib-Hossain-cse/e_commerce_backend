export const CONTACT_MESSAGE_DEFAULT_PAGE = 1;
export const CONTACT_MESSAGE_DEFAULT_LIMIT = 10;
export const CONTACT_MESSAGE_MAX_LIMIT = 100;

export const allowedContactMessageSortableFields = [
  "createdAt",
  "updatedAt",
  "name",
  "email",
  "subject",
  "status",
  "category",
] as const;
