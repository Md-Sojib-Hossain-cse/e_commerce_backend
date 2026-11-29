import { Router } from "express";
import { validateSchema } from "../../middlewares/validateSchema";
import {
  createAddressValidationSchema,
  updateAddressValidationSchema,
} from "./address.validations";
import { AddressControllers } from "./address.controller";
import { auth } from "../../middlewares/auth";
import { UserRoles } from "../../../generated/prisma/enums";
import { uploadTextOnly } from "../../middlewares/multer";

const router = Router();

router.post(
  "/",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER,
  ),
  uploadTextOnly(),
  validateSchema(createAddressValidationSchema),
  AddressControllers.createAddress,
);

router.get(
  "/",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER,
  ),
  AddressControllers.getMyAddresses,
);

router.get(
  "/:id",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER,
  ),
  AddressControllers.getSpecificAddress,
);

router.patch(
  "/:id/update",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER,
  ),
  uploadTextOnly(),
  validateSchema(updateAddressValidationSchema),
  AddressControllers.updateSpecificAddress,
);

router.delete(
  "/:id/delete",
  auth(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.STUFF,
    UserRoles.CUSTOMER,
  ),
  AddressControllers.deleteSpecificAddress,
);

export const addressRoutes = router;
