import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the quote. */
export const QuoteStatusQuoteSummary = {
  Created: "CREATED",
  OrderSubmitted: "ORDER_SUBMITTED",
  Expired: "EXPIRED",
} as const;
export type QuoteStatusQuoteSummary =
  | (typeof QuoteStatusQuoteSummary)[keyof typeof QuoteStatusQuoteSummary]
  | (string & {});

export const quoteStatusQuoteSummarySchema: EnumSchema<QuoteStatusQuoteSummary> =
  s.enumOf<QuoteStatusQuoteSummary>(QuoteStatusQuoteSummary);
