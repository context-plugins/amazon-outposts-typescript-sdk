import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OutpostGenerationFilter = {
  Generation2: "GENERATION_2",
  Generation1: "GENERATION_1",
} as const;
export type OutpostGenerationFilter =
  | (typeof OutpostGenerationFilter)[keyof typeof OutpostGenerationFilter]
  | (string & {});

export const outpostGenerationFilterSchema: EnumSchema<OutpostGenerationFilter> =
  s.enumOf<OutpostGenerationFilter>(OutpostGenerationFilter);
