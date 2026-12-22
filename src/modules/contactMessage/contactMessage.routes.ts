import { Router } from "express";
import { uploadTextOnly } from "../../middlewares/multer";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { ContactMessageController } from "./contactMessage.controller";
import validateRequest from "../../middlewares/validateRequest";
import {
  createContactMessageValidationSchema,
  getAllContactMessagesQueryValidationSchema,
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
  "/:id",
  uploadTextOnly(),
  validateRequest({
    body: updateContactMessageValidationSchema,
  }),
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.UpdateSpecificContactMessage,
);

router.patch(
  "/change-status",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.ChangeContactMessageStatus,
);

router.delete(
  "/delete",
  auth(UserRoles.ADMIN, UserRoles.SUPER_ADMIN),
  ContactMessageController.DeleteContactMessage,
);

export const contactMessageRoutes = router;
