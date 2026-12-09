import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pricingOptionSchema, type PricingOption } from "./pricing-option.js";
import { pricingResultSchema, type PricingResult } from "./pricing-result.js";

export type GetRenewalPricingOutput = {
  /** The result of the pricing request. */
  pricingResult?: PricingResult;
  /** The pricing options for the specified Outpost. */
  pricingOptions?: PricingOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRenewalPricingOutputSchema: Schema<GetRenewalPricingOutput> =
  s.object<GetRenewalPricingOutput>(
    {
      pricingResult: s.optional(s.lazy(() => pricingResultSchema)),
      pricingOptions: s.optional(s.array(s.lazy(() => pricingOptionSchema))),
      _keysMap: {
        pricingResult: "PricingResult",
        pricingOptions: "PricingOptions",
      },
    },
    { additionalProperties: s.json() },
  );
