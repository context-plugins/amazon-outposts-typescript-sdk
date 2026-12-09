import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of pricing model. */
export const PricingType = {
  Subscription: "SUBSCRIPTION",
} as const;
export type PricingType = (typeof PricingType)[keyof typeof PricingType] | (string & {});

export const pricingTypeSchema: EnumSchema<PricingType> = s.enumOf<PricingType>(PricingType);
