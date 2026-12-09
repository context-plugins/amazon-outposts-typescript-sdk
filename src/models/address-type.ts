import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the address you receive. */
export const AddressType = {
  ShippingAddress: "SHIPPING_ADDRESS",
  OperatingAddress: "OPERATING_ADDRESS",
} as const;
export type AddressType = (typeof AddressType)[keyof typeof AddressType] | (string & {});

export const addressTypeSchema: EnumSchema<AddressType> = s.enumOf<AddressType>(AddressType);
