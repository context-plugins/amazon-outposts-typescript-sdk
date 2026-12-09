import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressTypeSchema, type AddressType } from "./address-type.js";
import { addressSchema, type Address } from "./address.js";

export type GetSiteAddressOutput = {
  siteId?: string;
  /** The type of the address you receive. */
  addressType?: AddressType;
  address?: Address;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSiteAddressOutputSchema: Schema<GetSiteAddressOutput> = s.object<GetSiteAddressOutput>(
  {
    siteId: s.optional(s.string()),
    addressType: s.optional(s.lazy(() => addressTypeSchema)),
    address: s.optional(s.lazy(() => addressSchema)),
    _keysMap: {
      siteId: "SiteId",
      addressType: "AddressType",
      address: "Address",
    },
  },
  { additionalProperties: s.json() },
);
