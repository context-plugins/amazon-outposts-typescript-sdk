import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The rack unit height. HEIGHT_42U - 42 rack units. HEIGHT_2U - 2 rack units. HEIGHT_1U - 1 rack
 * unit.
 */
export const RackUnitHeight = {
  Height42U: "HEIGHT_42U",
  Height2U: "HEIGHT_2U",
  Height1U: "HEIGHT_1U",
} as const;
export type RackUnitHeight = (typeof RackUnitHeight)[keyof typeof RackUnitHeight] | (string & {});

export const rackUnitHeightSchema: EnumSchema<RackUnitHeight> = s.enumOf<RackUnitHeight>(RackUnitHeight);
