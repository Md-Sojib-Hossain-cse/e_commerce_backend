import type { TCreateContactMessagePayload } from "./contactMessage.validation";

export type {
  TCreateContactMessagePayload,
  TGetAllContactMessagesQuery,
  TGetContactMessageById,
  TUpdateContactMessagePayload,
  TUpdateContactMessageStatusPayload,
} from "./contactMessage.validation";

export type TCreateContactMessage = TCreateContactMessagePayload & {
  userId: string;
};
