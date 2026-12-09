import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AddressTypeGetSiteAddress = {
  ShippingAddress: "SHIPPING_ADDRESS",
  OperatingAddress: "OPERATING_ADDRESS",
} as const;
export type AddressTypeGetSiteAddress =
  | (typeof AddressTypeGetSiteAddress)[keyof typeof AddressTypeGetSiteAddress]
  | (string & {});

export const addressTypeGetSiteAddressSchema: EnumSchema<AddressTypeGetSiteAddress> =
  s.enumOf<AddressTypeGetSiteAddress>(AddressTypeGetSiteAddress);
