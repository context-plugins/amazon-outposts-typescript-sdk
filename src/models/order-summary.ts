import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderTypeSchema, type OrderType } from "./order-type.js";
import { statusSchema, type Status } from "./status.js";

export type OrderSummary = {
  /** The ID of the Outpost. */
  outpostId?: string;
  /** The ID of the order. */
  orderId?: string;
  /** The type of order. */
  orderType?: OrderType;
  /**
   * The status of the order. PREPARING - Order is received and is being prepared. IN_PROGRESS -
   * Order is either being built, shipped, or installed. For more information, see the LineItem
   * status. COMPLETED - Order is complete. CANCELLED - Order is cancelled. ERROR - Customer should
   * contact support. The following statuses are deprecated: RECEIVED, PENDING, PROCESSING,
   * INSTALLING, and FULFILLED.
   */
  status?: Status;
  /** The status of all line items in the order. */
  lineItemCountsByStatus?: Record<string, number>;
  /** The submission date for the order. */
  orderSubmissionDate?: Date;
  /** The fulfilment date for the order. */
  orderFulfilledDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderSummarySchema: Schema<OrderSummary> = s.object<OrderSummary>(
  {
    outpostId: s.optional(s.string()),
    orderId: s.optional(s.string()),
    orderType: s.optional(s.lazy(() => orderTypeSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    lineItemCountsByStatus: s.optional(s.record(s.string(), s.int())),
    orderSubmissionDate: s.optional(s.dateTime()),
    orderFulfilledDate: s.optional(s.dateTime()),
    _keysMap: {
      outpostId: "OutpostId",
      orderId: "OrderId",
      orderType: "OrderType",
      status: "Status",
      lineItemCountsByStatus: "LineItemCountsByStatus",
      orderSubmissionDate: "OrderSubmissionDate",
      orderFulfilledDate: "OrderFulfilledDate",
    },
  },
  { additionalProperties: s.json() },
);
