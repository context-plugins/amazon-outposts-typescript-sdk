import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The maximum rack weight that this site can support. NO_LIMIT is over 2000 lbs (907 kg). */
export const MaximumSupportedWeightLbs = {
  NoLimit: "NO_LIMIT",
  Max1400Lbs: "MAX_1400_LBS",
  Max1600Lbs: "MAX_1600_LBS",
  Max1800Lbs: "MAX_1800_LBS",
  Max2000Lbs: "MAX_2000_LBS",
} as const;
export type MaximumSupportedWeightLbs =
  | (typeof MaximumSupportedWeightLbs)[keyof typeof MaximumSupportedWeightLbs]
  | (string & {});

export const maximumSupportedWeightLbsSchema: EnumSchema<MaximumSupportedWeightLbs> =
  s.enumOf<MaximumSupportedWeightLbs>(MaximumSupportedWeightLbs);
