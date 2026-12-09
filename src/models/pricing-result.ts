import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the pricing request. */
export const PricingResult = {
  Priced: "PRICED",
  UnableToPrice: "UNABLE_TO_PRICE",
} as const;
export type PricingResult = (typeof PricingResult)[keyof typeof PricingResult] | (string & {});

export const pricingResultSchema: EnumSchema<PricingResult> = s.enumOf<PricingResult>(PricingResult);
