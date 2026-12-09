import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteSpecificationTypeSchema, type QuoteSpecificationType } from "./quote-specification-type.js";
import {
  rackSpecificationDetailsSchema,
  type RackSpecificationDetails,
} from "./rack-specification-details.js";
import {
  serverSpecificationDetailsSchema,
  type ServerSpecificationDetails,
} from "./server-specification-details.js";

export type QuoteSpecification = {
  /**
   * The type of specification. Valid values are NEW_RACK, UPDATED_RACK, EXISTING_RACK, and SERVER.
   */
  quoteSpecificationType?: QuoteSpecificationType;
  existingRackSpecificationDetails?: RackSpecificationDetails;
  finalRackSpecificationDetails?: RackSpecificationDetails;
  serverSpecificationDetails?: ServerSpecificationDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteSpecificationSchema: Schema<QuoteSpecification> = s.object<QuoteSpecification>(
  {
    quoteSpecificationType: s.optional(s.lazy(() => quoteSpecificationTypeSchema)),
    existingRackSpecificationDetails: s.optional(s.lazy(() => rackSpecificationDetailsSchema)),
    finalRackSpecificationDetails: s.optional(s.lazy(() => rackSpecificationDetailsSchema)),
    serverSpecificationDetails: s.optional(s.lazy(() => serverSpecificationDetailsSchema)),
    _keysMap: {
      quoteSpecificationType: "QuoteSpecificationType",
      existingRackSpecificationDetails: "ExistingRackSpecificationDetails",
      finalRackSpecificationDetails: "FinalRackSpecificationDetails",
      serverSpecificationDetails: "ServerSpecificationDetails",
    },
  },
  { additionalProperties: s.json() },
);
