import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rack scaling type. Valid values are SINGLE_RACK for single-rack Outposts and MULTI_RACK for
 * multi-rack Outposts that can expand across multiple racks.
 */
export const RackScalingTypeAwsOutpostsOutpostsApi = {
  SingleRack: "SINGLE_RACK",
  MultiRack: "MULTI_RACK",
} as const;
export type RackScalingTypeAwsOutpostsOutpostsApi =
  | (typeof RackScalingTypeAwsOutpostsOutpostsApi)[keyof typeof RackScalingTypeAwsOutpostsOutpostsApi]
  | (string & {});

export const rackScalingTypeAwsOutpostsOutpostsApiSchema: EnumSchema<RackScalingTypeAwsOutpostsOutpostsApi> =
  s.enumOf<RackScalingTypeAwsOutpostsOutpostsApi>(RackScalingTypeAwsOutpostsOutpostsApi);
