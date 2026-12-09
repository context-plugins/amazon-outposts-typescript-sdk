import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSummarySchema, type OrderSummary } from "./order-summary.js";

export type ListOrdersOutput = {
  /** Information about the orders. */
  orders?: OrderSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrdersOutputSchema: Schema<ListOrdersOutput> = s.object<ListOrdersOutput>(
  {
    orders: s.optional(s.array(s.lazy(() => orderSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      orders: "Orders",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
