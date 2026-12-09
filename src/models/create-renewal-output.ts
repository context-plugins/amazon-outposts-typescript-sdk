import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySchema, type Currency } from "./currency.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { paymentTermSchema, type PaymentTerm } from "./payment-term.js";

export type CreateRenewalOutput = {
  /** The payment option. */
  paymentOption?: PaymentOption;
  /** The payment term. */
  paymentTerm?: PaymentTerm;
  /** The ID of the Outpost. */
  outpostId?: string;
  /** The upfront price of the renewal. */
  upfrontPrice?: number;
  /** The monthly recurring price of the renewal. */
  monthlyRecurringPrice?: number;
  /** The currency of the renewal price. */
  currency?: Currency;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRenewalOutputSchema: Schema<CreateRenewalOutput> = s.object<CreateRenewalOutput>(
  {
    paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
    paymentTerm: s.optional(s.lazy(() => paymentTermSchema)),
    outpostId: s.optional(s.string()),
    upfrontPrice: s.optional(s.float64()),
    monthlyRecurringPrice: s.optional(s.float64()),
    currency: s.optional(s.lazy(() => currencySchema)),
    _keysMap: {
      paymentOption: "PaymentOption",
      paymentTerm: "PaymentTerm",
      outpostId: "OutpostId",
      upfrontPrice: "UpfrontPrice",
      monthlyRecurringPrice: "MonthlyRecurringPrice",
      currency: "Currency",
    },
  },
  { additionalProperties: s.json() },
);
