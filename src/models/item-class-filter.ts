import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ItemClassFilter = {
  Rack: "RACK",
  Server: "SERVER",
} as const;
export type ItemClassFilter = (typeof ItemClassFilter)[keyof typeof ItemClassFilter] | (string & {});

export const itemClassFilterSchema: EnumSchema<ItemClassFilter> = s.enumOf<ItemClassFilter>(ItemClassFilter);
