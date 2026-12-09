import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the address. */
export const AddressTypeVariantSppsnu = {
  ShippingAddress: "SHIPPING_ADDRESS",
  OperatingAddress: "OPERATING_ADDRESS",
} as const;
export type AddressTypeVariantSppsnu =
  | (typeof AddressTypeVariantSppsnu)[keyof typeof AddressTypeVariantSppsnu]
  | (string & {});

export const addressTypeVariantSppsnuSchema: EnumSchema<AddressTypeVariantSppsnu> =
  s.enumOf<AddressTypeVariantSppsnu>(AddressTypeVariantSppsnu);
