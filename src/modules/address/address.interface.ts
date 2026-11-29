import type { AddressType } from "../../../generated/prisma/enums";

export type TCreateAddress = {
  name: string;
  phone: string;
  addressType: AddressType;
  addressLine: string;
  city: string;
  district: string;
  postalCode?: string;
  country: string;
  landmark?: string;
  deliveryInstructions: string;
  isDefaultBilling?: boolean;
  isDefaultShipping?: boolean;
};
