import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the price. Currently only USD is supported. */
export const CurrencySubscriptionPricingDetails = {
  Usd: "USD",
} as const;
export type CurrencySubscriptionPricingDetails =
  | (typeof CurrencySubscriptionPricingDetails)[keyof typeof CurrencySubscriptionPricingDetails]
  | (string & {});

export const currencySubscriptionPricingDetailsSchema: EnumSchema<CurrencySubscriptionPricingDetails> =
  s.enumOf<CurrencySubscriptionPricingDetails>(CurrencySubscriptionPricingDetails);
