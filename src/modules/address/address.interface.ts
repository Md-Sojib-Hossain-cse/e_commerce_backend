import type { Address } from "nodemailer";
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

export type TUpdateAddress = {
  name?: string;
  phone?: string;
  addressType?: AddressType;
  addressLine?: string;
  city?: string;
  district?: string;
  postalCode?: string;
  country?: string;
  landmark?: string;
  deliveryInstructions?: string;
  isDefaultBilling?: boolean;
  isDefaultShipping?: boolean;
};
