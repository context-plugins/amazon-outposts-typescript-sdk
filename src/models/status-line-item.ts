import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the line item. */
export const StatusLineItem = {
  Preparing: "PREPARING",
  Building: "BUILDING",
  Shipped: "SHIPPED",
  Delivered: "DELIVERED",
  Installing: "INSTALLING",
  Installed: "INSTALLED",
  Error: "ERROR",
  Cancelled: "CANCELLED",
  Replaced: "REPLACED",
} as const;
export type StatusLineItem = (typeof StatusLineItem)[keyof typeof StatusLineItem] | (string & {});

export const statusLineItemSchema: EnumSchema<StatusLineItem> = s.enumOf<StatusLineItem>(StatusLineItem);
