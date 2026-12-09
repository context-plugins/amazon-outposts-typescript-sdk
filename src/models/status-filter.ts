import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusFilter = {
  Active: "ACTIVE",
  Retiring: "RETIRING",
  Isolated: "ISOLATED",
  Installing: "INSTALLING",
} as const;
export type StatusFilter = (typeof StatusFilter)[keyof typeof StatusFilter] | (string & {});

export const statusFilterSchema: EnumSchema<StatusFilter> = s.enumOf<StatusFilter>(StatusFilter);
