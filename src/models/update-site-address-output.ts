import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressTypeVariantSppsnuSchema,
  type AddressTypeVariantSppsnu,
} from "./address-type-variant-sppsnu.js";
import { addressSchema, type Address } from "./address.js";

export type UpdateSiteAddressOutput = {
  /** The type of the address. */
  addressType?: AddressTypeVariantSppsnu;
  address?: Address;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSiteAddressOutputSchema: Schema<UpdateSiteAddressOutput> =
  s.object<UpdateSiteAddressOutput>(
    {
      addressType: s.optional(s.lazy(() => addressTypeVariantSppsnuSchema)),
      address: s.optional(s.lazy(() => addressSchema)),
      _keysMap: {
        addressType: "AddressType",
        address: "Address",
      },
    },
    { additionalProperties: s.json() },
  );
