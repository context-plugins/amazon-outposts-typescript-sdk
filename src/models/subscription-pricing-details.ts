import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currencySubscriptionPricingDetailsSchema,
  type CurrencySubscriptionPricingDetails,
} from "./currency-subscription-pricing-details.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { paymentTermSchema, type PaymentTerm } from "./payment-term.js";

export type SubscriptionPricingDetails = {
  /** The payment option. */
  paymentOption?: PaymentOption;
  /** The payment term. */
  paymentTerm?: PaymentTerm;
  /** The upfront price. */
  upfrontPrice?: number;
  /** The monthly recurring price. */
  monthlyRecurringPrice?: number;
  /** The currency of the price. Currently only USD is supported. */
  currency?: CurrencySubscriptionPricingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionPricingDetailsSchema: Schema<SubscriptionPricingDetails> =
  s.object<SubscriptionPricingDetails>(
    {
      paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
      paymentTerm: s.optional(s.lazy(() => paymentTermSchema)),
      upfrontPrice: s.optional(s.float64()),
      monthlyRecurringPrice: s.optional(s.float64()),
      currency: s.optional(s.lazy(() => currencySubscriptionPricingDetailsSchema)),
      _keysMap: {
        paymentOption: "PaymentOption",
        paymentTerm: "PaymentTerm",
        upfrontPrice: "UpfrontPrice",
        monthlyRecurringPrice: "MonthlyRecurringPrice",
        currency: "Currency",
      },
    },
    { additionalProperties: s.json() },
  );
