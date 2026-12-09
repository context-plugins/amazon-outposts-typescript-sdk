import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteCapacitySchema, type QuoteCapacity } from "./quote-capacity.js";
import { quoteConstraintSchema, type QuoteConstraint } from "./quote-constraint.js";
import { requestedPaymentOptionSchema, type RequestedPaymentOption } from "./requested-payment-option.js";
import { requestedPaymentTermSchema, type RequestedPaymentTerm } from "./requested-payment-term.js";

export type QuotesRequest = {
  /**
   * The ID or ARN of the Outpost to associate with the quote. If not specified, the quote is
   * created without an Outpost association.
   */
  outpostIdentifier?: string;
  /** The country code for the Outpost site location. */
  countryCode: string;
  /**
   * The capacity requirements for the quote. Each entry specifies a capacity type (such as Amazon
   * EC2), the unit, and the quantity. For Amazon EC2, the quantity is the number of additional
   * instances to add to the Outpost. For Amazon EBS and Amazon S3, the quantity is the total
   * desired end-state capacity of the Outpost.
   */
  requestedCapacities: QuoteCapacity[];
  /**
   * The physical constraints for the quote, such as maximum number of racks, maximum power draw per
   * rack, or maximum weight per rack.
   */
  requestedConstraints?: QuoteConstraint[];
  /**
   * The payment options to include in the quote pricing. If not specified, all available payment
   * options are returned.
   */
  requestedPaymentOptions?: RequestedPaymentOption[];
  /**
   * The payment terms to include in the quote pricing. If not specified, all available payment
   * terms are returned.
   */
  requestedPaymentTerms?: RequestedPaymentTerm[];
  /** A description for the quote. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quotesRequestSchema: Schema<QuotesRequest> = s.object<QuotesRequest>(
  {
    outpostIdentifier: s.optional(s.string()),
    countryCode: s.string(),
    requestedCapacities: s.array(s.lazy(() => quoteCapacitySchema)),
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
