import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacitySummarySchema, type CapacitySummary } from "./capacity-summary.js";
import { pricingOptionSchema, type PricingOption } from "./pricing-option.js";
import { quoteCapacitySchema, type QuoteCapacity } from "./quote-capacity.js";
import { quoteSpecificationSchema, type QuoteSpecification } from "./quote-specification.js";

export type QuoteOption = {
  /** The ID of the quote option. */
  quoteOptionIdentifier?: string;
  /** The capacities included in this quote option. */
  capacities?: QuoteCapacity[];
  capacitySummary?: CapacitySummary;
  /** The physical specifications for the racks or servers in this quote option. */
  specifications?: QuoteSpecification[];
  /** The pricing options for this quote option. */
  pricingOptions?: PricingOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteOptionSchema: Schema<QuoteOption> = s.object<QuoteOption>(
  {
    quoteOptionIdentifier: s.optional(s.string()),
    capacities: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
    capacitySummary: s.optional(s.lazy(() => capacitySummarySchema)),
    specifications: s.optional(s.array(s.lazy(() => quoteSpecificationSchema))),
    pricingOptions: s.optional(s.array(s.lazy(() => pricingOptionSchema))),
    _keysMap: {
      quoteOptionIdentifier: "QuoteOptionIdentifier",
      capacities: "Capacities",
      capacitySummary: "CapacitySummary",
      specifications: "Specifications",
      pricingOptions: "PricingOptions",
    },
  },
  { additionalProperties: s.json() },
);
