import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Address = {
  /** The name of the contact. */
  contactName: string;
  /** The phone number of the contact, including the country code (for example, +12065550100). */
  contactPhoneNumber: string;
  /** The first line of the address. */
  addressLine1: string;
  /** The second line of the address. */
  addressLine2?: string;
  /** The third line of the address. */
  addressLine3?: string;
  /** The city for the address. */
  city: string;
  /** The state for the address. */
  stateOrRegion: string;
  /** The district or county for the address. */
  districtOrCounty?: string;
  /** The postal code for the address. */
  postalCode: string;
  /** The ISO-3166 two-letter country code for the address. */
  countryCode: string;
  /** The municipality for the address. */
  municipality?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addressSchema: Schema<Address> = s.object<Address>(
  {
    contactName: s.string(),
    contactPhoneNumber: s.string(),
    addressLine1: s.string(),
    addressLine2: s.optional(s.string()),
    addressLine3: s.optional(s.string()),
    city: s.string(),
    stateOrRegion: s.string(),
    districtOrCounty: s.optional(s.string()),
    postalCode: s.string(),
    countryCode: s.string(),
    municipality: s.optional(s.string()),
    _keysMap: {
      contactName: "ContactName",
      contactPhoneNumber: "ContactPhoneNumber",
      addressLine1: "AddressLine1",
      addressLine2: "AddressLine2",
      addressLine3: "AddressLine3",
      city: "City",
      stateOrRegion: "StateOrRegion",
      districtOrCounty: "DistrictOrCounty",
      postalCode: "PostalCode",
      countryCode: "CountryCode",
      municipality: "Municipality",
    },
  },
  { additionalProperties: s.json() },
);
