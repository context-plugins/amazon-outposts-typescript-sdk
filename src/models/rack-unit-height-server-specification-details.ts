import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The rack unit height of the server. HEIGHT_2U - 2 rack units. HEIGHT_1U - 1 rack unit. */
export const RackUnitHeightServerSpecificationDetails = {
  Height42U: "HEIGHT_42U",
  Height2U: "HEIGHT_2U",
  Height1U: "HEIGHT_1U",
} as const;
export type RackUnitHeightServerSpecificationDetails =
  | (typeof RackUnitHeightServerSpecificationDetails)[keyof typeof RackUnitHeightServerSpecificationDetails]
  | (string & {});

export const rackUnitHeightServerSpecificationDetailsSchema: EnumSchema<RackUnitHeightServerSpecificationDetails> =
  s.enumOf<RackUnitHeightServerSpecificationDetails>(RackUnitHeightServerSpecificationDetails);
