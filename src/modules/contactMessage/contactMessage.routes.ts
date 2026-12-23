import { Router } from "express";
import { uploadTextOnly } from "../../middlewares/multer";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { ContactMessageController } from "./contactMessage.controller";
import validateRequest from "../../middlewares/validateRequest";
import {
  createContactMessageValidationSchema,
  getAllContactMessagesQueryValidationSchema,
  updateContactMessageStatusValidationSchema,
  updateContactMessageValidationSchema,
} from "./contactMessage.validation";

const router = Router();

router.post(
  "/",
  auth(UserRoles.CUSTOMER),
  uploadTextOnly(),
  validateRequest({
    body: createContactMessageValidationSchema,
  }),
  ContactMessageController.SubmitContactMessage,
);

router.get(
  "/",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  validateRequest({
    params: getAllContactMessagesQueryValidationSchema,
  }),
  ContactMessageController.GetAllContactMessages,
);

router.get(
  "/:id",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.GetSpecificContactMessage,
);

router.patch(
  "/:id/update",
  uploadTextOnly(),
  validateRequest({
    body: updateContactMessageValidationSchema,
  }),
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.UpdateSpecificContactMessage,
);

router.patch(
  "/:id/change-status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  uploadTextOnly(),
  validateRequest({
    body: updateContactMessageStatusValidationSchema,
  }),
  ContactMessageController.ChangeContactMessageStatus,
);

// router.patch(
//   "/:id/read",
//   auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
//   ContactMessageController.MarkMessageAsRead,
// );

router.delete(
  "/:id/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.DeleteContactMessage,
);

router.patch(
  "/:id/restore",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.RestoreContactMessage,
);

export const contactMessageRoutes = router;
