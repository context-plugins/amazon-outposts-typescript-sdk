import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of a catalog item. */
export const ItemStatus = {
  Available: "AVAILABLE",
  Discontinued: "DISCONTINUED",
} as const;
export type ItemStatus = (typeof ItemStatus)[keyof typeof ItemStatus] | (string & {});

export const itemStatusSchema: EnumSchema<ItemStatus> = s.enumOf<ItemStatus>(ItemStatus);
