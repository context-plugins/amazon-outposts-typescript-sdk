import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the quote. CREATED - The quote has been created and is available for review.
 * ORDER_SUBMITTED - An order has been submitted for the quote. EXPIRED - The quote has expired and
 * can no longer be used to submit an order.
 */
export const QuoteStatus = {
  Created: "CREATED",
  OrderSubmitted: "ORDER_SUBMITTED",
  Expired: "EXPIRED",
} as const;
export type QuoteStatus = (typeof QuoteStatus)[keyof typeof QuoteStatus] | (string & {});

export const quoteStatusSchema: EnumSchema<QuoteStatus> = s.enumOf<QuoteStatus>(QuoteStatus);
