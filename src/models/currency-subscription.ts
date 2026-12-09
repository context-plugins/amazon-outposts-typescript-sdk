import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The currency of the subscription price. Currently only USD is supported. */
export const CurrencySubscription = {
  Usd: "USD",
} as const;
export type CurrencySubscription =
  | (typeof CurrencySubscription)[keyof typeof CurrencySubscription]
  | (string & {});

export const currencySubscriptionSchema: EnumSchema<CurrencySubscription> =
  s.enumOf<CurrencySubscription>(CurrencySubscription);
