import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineItemSchema, type LineItem } from "./line-item.js";
import { orderTypeSchema, type OrderType } from "./order-type.js";
import {
  paymentOptionAwsOutpostsOrdersApiSchema,
  type PaymentOptionAwsOutpostsOrdersApi,
} from "./payment-option-aws-outposts-orders-api.js";
import { paymentTermSchema, type PaymentTerm } from "./payment-term.js";
import {
  statusAwsOutpostsOrdersApiSchema,
  type StatusAwsOutpostsOrdersApi,
} from "./status-aws-outposts-orders-api.js";

export type Order = {
  /** The ID of the Outpost in the order. */
  outpostId?: string;
  /** The ID of the quote associated with the order. */
  quoteIdentifier?: string;
  /** The ID of the quote option associated with the order. */
  quoteOptionIdentifier?: string;
  /** The ID of the order. */
  orderId?: string;
  /**
   * The status of the order. PREPARING - Order is received and being prepared. IN_PROGRESS - Order
   * is either being built or shipped. To get more details, see the line item status. DELIVERED -
   * Order was delivered to the Outpost site. COMPLETED - Order is complete. CANCELLED - Order is
   * cancelled. ERROR - Customer should contact support. The following status are deprecated:
   * RECEIVED, PENDING, PROCESSING, INSTALLING, and FULFILLED.
   */
  status?: StatusAwsOutpostsOrdersApi;
  /** The line items for the order */
  lineItems?: LineItem[];
  /** The payment option for the order. */
  paymentOption?: PaymentOptionAwsOutpostsOrdersApi;
  /** The submission date for the order. */
  orderSubmissionDate?: Date;
  /** The fulfillment date of the order. */
  orderFulfilledDate?: Date;
  /** The payment term. */
  paymentTerm?: PaymentTerm;
  /** The type of order. */
  orderType?: OrderType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderSchema: Schema<Order> = s.object<Order>(
  {
    outpostId: s.optional(s.string()),
    quoteIdentifier: s.optional(s.string()),
    quoteOptionIdentifier: s.optional(s.string()),
    orderId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsOutpostsOrdersApiSchema)),
    lineItems: s.optional(s.array(s.lazy(() => lineItemSchema))),
    paymentOption: s.optional(s.lazy(() => paymentOptionAwsOutpostsOrdersApiSchema)),
    orderSubmissionDate: s.optional(s.dateTime()),
    orderFulfilledDate: s.optional(s.dateTime()),
    paymentTerm: s.optional(s.lazy(() => paymentTermSchema)),
    orderType: s.optional(s.lazy(() => orderTypeSchema)),
    _keysMap: {
      outpostId: "OutpostId",
      quoteIdentifier: "QuoteIdentifier",
      quoteOptionIdentifier: "QuoteOptionIdentifier",
      orderId: "OrderId",
      status: "Status",
      lineItems: "LineItems",
      paymentOption: "PaymentOption",
      orderSubmissionDate: "OrderSubmissionDate",
      orderFulfilledDate: "OrderFulfilledDate",
      paymentTerm: "PaymentTerm",
      orderType: "OrderType",
    },
  },
  { additionalProperties: s.json() },
);
