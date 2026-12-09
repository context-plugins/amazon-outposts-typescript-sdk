import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The position of the power feed. */
export const PowerFeedDrop = {
  AboveRack: "ABOVE_RACK",
  BelowRack: "BELOW_RACK",
} as const;
export type PowerFeedDrop = (typeof PowerFeedDrop)[keyof typeof PowerFeedDrop] | (string & {});

export const powerFeedDropSchema: EnumSchema<PowerFeedDrop> = s.enumOf<PowerFeedDrop>(PowerFeedDrop);
