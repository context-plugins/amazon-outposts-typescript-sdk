import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of specification. Valid values are NEW_RACK, UPDATED_RACK, EXISTING_RACK, and SERVER.
 */
export const QuoteSpecificationType = {
  UpdatedRack: "UPDATED_RACK",
  NewRack: "NEW_RACK",
  ExistingRack: "EXISTING_RACK",
  Server: "SERVER",
} as const;
export type QuoteSpecificationType =
  | (typeof QuoteSpecificationType)[keyof typeof QuoteSpecificationType]
  | (string & {});

export const quoteSpecificationTypeSchema: EnumSchema<QuoteSpecificationType> =
  s.enumOf<QuoteSpecificationType>(QuoteSpecificationType);
