import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { paymentTermSchema, type PaymentTerm } from "./payment-term.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type GetOutpostBillingInformationOutput = {
  nextToken?: string;
  /** The subscription details for the specified Outpost. */
  subscriptions?: Subscription[];
  /**
   * The date the current contract term ends for the specified Outpost. You must start the renewal
   * or decommission process at least 5 business days before the current term for your Amazon Web
   * Services Outposts ends. Failing to complete these steps at least 5 business days before the
   * current term ends might result in unanticipated charges.
   */
  contractEndDate?: string;
  /** The payment term. */
  paymentTerm?: PaymentTerm;
  /** The payment option. */
  paymentOption?: PaymentOption;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutpostBillingInformationOutputSchema: Schema<GetOutpostBillingInformationOutput> =
  s.object<GetOutpostBillingInformationOutput>(
    {
      nextToken: s.optional(s.string()),
      subscriptions: s.optional(s.array(s.lazy(() => subscriptionSchema))),
      contractEndDate: s.optional(s.string()),
      paymentTerm: s.optional(s.lazy(() => paymentTermSchema)),
      paymentOption: s.optional(s.lazy(() => paymentOptionSchema)),
      _keysMap: {
        nextToken: "NextToken",
        subscriptions: "Subscriptions",
        contractEndDate: "ContractEndDate",
        paymentTerm: "PaymentTerm",
        paymentOption: "PaymentOption",
      },
    },
    { additionalProperties: s.json() },
  );
