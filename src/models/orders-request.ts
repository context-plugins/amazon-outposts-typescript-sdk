import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineItemRequestSchema, type LineItemRequest } from "./line-item-request.js";
import {
  paymentOptionOrdersRequestSchema,
  type PaymentOptionOrdersRequest,
} from "./payment-option-orders-request.js";
import {
  paymentTermOrdersRequestSchema,
  type PaymentTermOrdersRequest,
} from "./payment-term-orders-request.js";

export type OrdersRequest = {
  /** The ID or the Amazon Resource Name (ARN) of the Outpost. */
  outpostIdentifier: string;
  /** The ID of the quote to use for the order. */
  quoteIdentifier?: string;
  /** The ID of the quote option to use for the order. */
  quoteOptionIdentifier?: string;
  /** The line items that make up the order. */
  lineItems?: LineItemRequest[];
  /** The payment option. */
  paymentOption: PaymentOptionOrdersRequest;
  /** The payment terms. */
  paymentTerm?: PaymentTermOrdersRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ordersRequestSchema: Schema<OrdersRequest> = s.object<OrdersRequest>(
  {
    outpostIdentifier: s.string(),
    quoteIdentifier: s.optional(s.string()),
    quoteOptionIdentifier: s.optional(s.string()),
    lineItems: s.optional(s.array(s.lazy(() => lineItemRequestSchema))),
    paymentOption: paymentOptionOrdersRequestSchema,
    paymentTerm: s.optional(s.lazy(() => paymentTermOrdersRequestSchema)),
    _keysMap: {
      outpostIdentifier: "OutpostIdentifier",
      quoteIdentifier: "QuoteIdentifier",
      quoteOptionIdentifier: "QuoteOptionIdentifier",
      lineItems: "LineItems",
      paymentOption: "PaymentOption",
      paymentTerm: "PaymentTerm",
    },
  },
  { additionalProperties: s.json() },
);
