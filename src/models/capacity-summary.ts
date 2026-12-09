import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteCapacitySchema, type QuoteCapacity } from "./quote-capacity.js";

export type CapacitySummary = {
  /** The existing capacities on the Outpost before the quote is fulfilled. */
  existingCapacities?: QuoteCapacity[];
  /** The final capacities on the Outpost after the quote is fulfilled. */
  finalCapacities?: QuoteCapacity[];
  /** The change in capacity between the existing and final state. */
  capacityChange?: QuoteCapacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacitySummarySchema: Schema<CapacitySummary> = s.object<CapacitySummary>(
  {
    existingCapacities: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
    finalCapacities: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
    capacityChange: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
    _keysMap: {
      existingCapacities: "ExistingCapacities",
      finalCapacities: "FinalCapacities",
      capacityChange: "CapacityChange",
    },
  },
  { additionalProperties: s.json() },
);
