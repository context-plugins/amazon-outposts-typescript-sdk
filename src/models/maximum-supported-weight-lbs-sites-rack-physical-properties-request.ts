import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The maximum rack weight that this site can support. NO_LIMIT is over 2000lbs. */
export const MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest = {
  NoLimit: "NO_LIMIT",
  Max1400Lbs: "MAX_1400_LBS",
  Max1600Lbs: "MAX_1600_LBS",
  Max1800Lbs: "MAX_1800_LBS",
  Max2000Lbs: "MAX_2000_LBS",
} as const;
export type MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest =
  | (typeof MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest)[keyof typeof MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const maximumSupportedWeightLbsSitesRackPhysicalPropertiesRequestSchema: EnumSchema<MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest> =
  s.enumOf<MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest>(
    MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest,
  );
