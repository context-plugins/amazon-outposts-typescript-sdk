import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of constraint. Valid values are RACK_MAXIMUM, RACK_MAX_POWER_KVA, RACK_MAX_WEIGHT_LBS,
 * and RACK_SPACE_CONSTRAINED.
 */
export const QuoteConstraintType = {
  RackMaximum: "RACK_MAXIMUM",
  RackMaxPowerKva: "RACK_MAX_POWER_KVA",
  RackMaxWeightLbs: "RACK_MAX_WEIGHT_LBS",
  RackSpaceConstrained: "RACK_SPACE_CONSTRAINED",
} as const;
export type QuoteConstraintType =
  | (typeof QuoteConstraintType)[keyof typeof QuoteConstraintType]
  | (string & {});

export const quoteConstraintTypeSchema: EnumSchema<QuoteConstraintType> =
  s.enumOf<QuoteConstraintType>(QuoteConstraintType);
