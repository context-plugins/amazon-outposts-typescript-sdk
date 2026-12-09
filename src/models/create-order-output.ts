import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderSchema, type Order } from "./order.js";

export type CreateOrderOutput = {
  order?: Order;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOrderOutputSchema: Schema<CreateOrderOutput> = s.object<CreateOrderOutput>(
  {
    order: s.optional(s.lazy(() => orderSchema)),
    _keysMap: {
      order: "Order",
    },
  },
  { additionalProperties: s.json() },
);
