import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteCapacitySchema, type QuoteCapacity } from "./quote-capacity.js";
import { quoteConstraintSchema, type QuoteConstraint } from "./quote-constraint.js";
import { quoteOptionSchema, type QuoteOption } from "./quote-option.js";
import { quoteStatusQuoteSummarySchema, type QuoteStatusQuoteSummary } from "./quote-status-quote-summary.js";
import { requestedPaymentOptionSchema, type RequestedPaymentOption } from "./requested-payment-option.js";
import { requestedPaymentTermSchema, type RequestedPaymentTerm } from "./requested-payment-term.js";

export type QuoteSummary = {
  /** The ID of the quote. */
  quoteId?: string;
  /** The ID of the account that owns the quote. */
  accountId?: string;
  /** The status of the quote. */
  quoteStatus?: QuoteStatusQuoteSummary;
  /** A message about the status of the quote. */
  statusMessage?: string;
  /** The ARN of the Outpost associated with the quote. */
  outpostArn?: string;
  /** The country code for the Outpost site location. */
  countryCode?: string;
  /** The capacity requirements specified in the quote request. */
  requestedCapacities?: QuoteCapacity[];
  /** The physical constraints specified in the quote request. */
  requestedConstraints?: QuoteConstraint[];
  /** The payment options specified in the quote request. */
  requestedPaymentOptions?: RequestedPaymentOption[];
  /** The payment terms specified in the quote request. */
  requestedPaymentTerms?: RequestedPaymentTerm[];
  /** The configuration and pricing options for the quote. */
  quoteOptions?: QuoteOption[];
  /** The ID of the order submitted for the quote. */
  submittedOrderId?: string;
  /** The date the quote was created. */
  createdDate?: Date;
  /** The date the quote expires. */
  expirationDate?: Date;
  /** The description of the quote. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteSummarySchema: Schema<QuoteSummary> = s.object<QuoteSummary>(
  {
    quoteId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    quoteStatus: s.optional(s.lazy(() => quoteStatusQuoteSummarySchema)),
    statusMessage: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    countryCode: s.optional(s.string()),
    requestedCapacities: s.optional(s.array(s.lazy(() => quoteCapacitySchema))),
    requestedConstraints: s.optional(s.array(s.lazy(() => quoteConstraintSchema))),
    requestedPaymentOptions: s.optional(s.array(s.lazy(() => requestedPaymentOptionSchema))),
    requestedPaymentTerms: s.optional(s.array(s.lazy(() => requestedPaymentTermSchema))),
    quoteOptions: s.optional(s.array(s.lazy(() => quoteOptionSchema))),
    submittedOrderId: s.optional(s.string()),
    createdDate: s.optional(s.dateTime()),
    expirationDate: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    _keysMap: {
      quoteId: "QuoteId",
      accountId: "AccountId",
      quoteStatus: "QuoteStatus",
      statusMessage: "StatusMessage",
      outpostArn: "OutpostArn",
      countryCode: "CountryCode",
      requestedCapacities: "RequestedCapacities",
      requestedConstraints: "RequestedConstraints",
      requestedPaymentOptions: "RequestedPaymentOptions",
      requestedPaymentTerms: "RequestedPaymentTerms",
      quoteOptions: "QuoteOptions",
      submittedOrderId: "SubmittedOrderId",
      createdDate: "CreatedDate",
      expirationDate: "ExpirationDate",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
