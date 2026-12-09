import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rack scaling type supported by the catalog item. Valid values are SINGLE_RACK and MULTI_RACK.
 */
export const RackScalingType = {
  SingleRack: "SINGLE_RACK",
  MultiRack: "MULTI_RACK",
} as const;
export type RackScalingType = (typeof RackScalingType)[keyof typeof RackScalingType] | (string & {});

export const rackScalingTypeSchema: EnumSchema<RackScalingType> = s.enumOf<RackScalingType>(RackScalingType);
