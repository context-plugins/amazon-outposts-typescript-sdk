import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of order. */
export const OrderType = {
  Outpost: "OUTPOST",
  Replacement: "REPLACEMENT",
} as const;
export type OrderType = (typeof OrderType)[keyof typeof OrderType] | (string & {});

export const orderTypeSchema: EnumSchema<OrderType> = s.enumOf<OrderType>(OrderType);
