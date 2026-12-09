import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteCapacitySchema, type QuoteCapacity } from "./quote-capacity.js";
import { quoteConstraintSchema, type QuoteConstraint } from "./quote-constraint.js";
import { requestedPaymentOptionSchema, type RequestedPaymentOption } from "./requested-payment-option.js";
import { requestedPaymentTermSchema, type RequestedPaymentTerm } from "./requested-payment-term.js";

export type QuotesRequestUpdateQuote = {
  /**
   * The ID or ARN of the Outpost to associate with the quote. Specify an empty string to remove the
   * Outpost association.
   */
  outpostIdentifier?: string;
  /** The country code for the Outpost site location. */
  countryCode?: string;
  /** The updated capacity requirements for the quote. */
  requestedCapacities?: QuoteCapacity[];
  /** The updated physical constraints for the quote. */
  requestedConstraints?: QuoteConstraint[];
  /** The updated payment options to include in the quote pricing. */
  requestedPaymentOptions?: RequestedPaymentOption[];
  /** The updated payment terms to include in the quote pricing. */
  requestedPaymentTerms?: RequestedPaymentTerm[];
  /** A description for the quote. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quotesRequestUpdateQuoteSchema: Schema<QuotesRequestUpdateQuote> =
  s.object<QuotesRequestUpdateQuote>(
    {
      outpostIdentifier: s.optional(s.string()),
      countryCode: s.optional(s.string()),
      requestedCapacities: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
      requestedConstraints: s.optional(s.array(s.lazy(() => quoteConstraintSchema))),
      requestedPaymentOptions: s.optional(s.array(s.lazy(() => requestedPaymentOptionSchema))),
      requestedPaymentTerms: s.optional(s.array(s.lazy(() => requestedPaymentTermSchema))),
      description: s.optional(s.string()),
      _keysMap: {
        outpostIdentifier: "OutpostIdentifier",
        countryCode: "CountryCode",
        requestedCapacities: "RequestedCapacities",
        requestedConstraints: "RequestedConstraints",
        requestedPaymentOptions: "RequestedPaymentOptions",
        requestedPaymentTerms: "RequestedPaymentTerms",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
