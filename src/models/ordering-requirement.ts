import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderingRequirementTypeSchema, type OrderingRequirementType } from "./ordering-requirement-type.js";
import {
  statusAwsOutpostsQuotesApiSchema,
  type StatusAwsOutpostsQuotesApi,
} from "./status-aws-outposts-quotes-api.js";

export type OrderingRequirement = {
  /** A message about the ordering requirement. */
  statusMessage?: string;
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
  orderingRequirementType?: OrderingRequirementType;
  /** The status of the ordering requirement. Valid values are PASS, FAIL, and EXEMPT. */
  status?: StatusAwsOutpostsQuotesApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderingRequirementSchema: Schema<OrderingRequirement> = s.object<OrderingRequirement>(
  {
    statusMessage: s.optional(s.string()),
    orderingRequirementType: s.optional(s.lazy(() => orderingRequirementTypeSchema)),
    status: s.optional(s.lazy(() => statusAwsOutpostsQuotesApiSchema)),
    _keysMap: {
      statusMessage: "StatusMessage",
      orderingRequirementType: "OrderingRequirementType",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
