import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteConstraintTypeSchema, type QuoteConstraintType } from "./quote-constraint-type.js";

export type QuoteConstraint = {
  /**
   * The type of constraint. Valid values are RACK_MAXIMUM, RACK_MAX_POWER_KVA, RACK_MAX_WEIGHT_LBS,
   * and RACK_SPACE_CONSTRAINED.
   */
  quoteConstraintType?: QuoteConstraintType;
  /** The value of the constraint. */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteConstraintSchema: Schema<QuoteConstraint> = s.object<QuoteConstraint>(
  {
    quoteConstraintType: s.optional(s.lazy(() => quoteConstraintTypeSchema)),
    value: s.optional(s.string()),
    _keysMap: {
      quoteConstraintType: "QuoteConstraintType",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
