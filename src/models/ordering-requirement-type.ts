import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of ordering requirement. Indicates which check failed or passed.
 * OUTPOST_ACTIVE_CHECK_ERROR - The Outpost must be in an active state.
 * MAXIMUM_ALLOWED_ORDERS_CHECK_ERROR - The maximum number of allowed orders has been reached.
 * VALID_ZIP_CODE_CHECK_ERROR - The site address must have a valid zip code.
 * RACK_PHYSICAL_PROPERTIES_CHECK_ERROR - The rack physical properties do not meet requirements.
 * OPERATING_ADDRESS_EXISTENCE_CHECK_ERROR - The site must have an operating address.
 * SHIPPING_ADDRESS_EXISTENCE_CHECK_ERROR - The site must have a shipping address.
 * COUNTRY_CODE_MISMATCH_CHECK_ERROR
 */
export const OrderingRequirementType = {
  OutpostActiveCheckError: "OUTPOST_ACTIVE_CHECK_ERROR",
  MaximumAllowedOrdersCheckError: "MAXIMUM_ALLOWED_ORDERS_CHECK_ERROR",
  ValidZipCodeCheckError: "VALID_ZIP_CODE_CHECK_ERROR",
  RackPhysicalPropertiesCheckError: "RACK_PHYSICAL_PROPERTIES_CHECK_ERROR",
  OperatingAddressExistenceCheckError: "OPERATING_ADDRESS_EXISTENCE_CHECK_ERROR",
  ShippingAddressExistenceCheckError: "SHIPPING_ADDRESS_EXISTENCE_CHECK_ERROR",
  CountryCodeMismatchCheckError: "COUNTRY_CODE_MISMATCH_CHECK_ERROR",
  OutpostGenerationMismatchError: "OUTPOST_GENERATION_MISMATCH_ERROR",
  Unsupported: "UNSUPPORTED",
  OutpostIdMissingOnQuoteError: "OUTPOST_ID_MISSING_ON_QUOTE_ERROR",
  EnterpriseSupportError: "ENTERPRISE_SUPPORT_ERROR",
  ShippingAddressMissingContactNameError: "SHIPPING_ADDRESS_MISSING_CONTACT_NAME_ERROR",
  ShippingAddressMissingContactNumberError: "SHIPPING_ADDRESS_MISSING_CONTACT_NUMBER_ERROR",
  ShippingAddressMissingContactInfoError: "SHIPPING_ADDRESS_MISSING_CONTACT_INFO_ERROR",
  OutpostStateChangedError: "OUTPOST_STATE_CHANGED_ERROR",
  OutpostNotFoundError: "OUTPOST_NOT_FOUND_ERROR",
  OutpostRenewalRequiredError: "OUTPOST_RENEWAL_REQUIRED_ERROR",
} as const;
export type OrderingRequirementType =
  | (typeof OrderingRequirementType)[keyof typeof OrderingRequirementType]
  | (string & {});

export const orderingRequirementTypeSchema: EnumSchema<OrderingRequirementType> =
  s.enumOf<OrderingRequirementType>(OrderingRequirementType);
