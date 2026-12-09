import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingTypeSchema, type PricingType } from "./pricing-type.js";
import {
  subscriptionPricingDetailsSchema,
  type SubscriptionPricingDetails,
} from "./subscription-pricing-details.js";

export type PricingOption = {
  /** The type of pricing model. */
  pricingType?: PricingType;
  subscriptionPricingDetails?: SubscriptionPricingDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pricingOptionSchema: Schema<PricingOption> = s.object<PricingOption>(
  {
    pricingType: s.optional(s.lazy(() => pricingTypeSchema)),
    subscriptionPricingDetails: s.optional(s.lazy(() => subscriptionPricingDetailsSchema)),
    _keysMap: {
      pricingType: "PricingType",
      subscriptionPricingDetails: "SubscriptionPricingDetails",
    },
  },
  { additionalProperties: s.json() },
);
