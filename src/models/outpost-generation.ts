import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Outpost generation. Valid values are GENERATION_1 for first-generation rack deployments and
 * GENERATION_2 for second-generation rack deployments. This value is not set for server form
 * factors.
 */
export const OutpostGeneration = {
  Generation2: "GENERATION_2",
  Generation1: "GENERATION_1",
} as const;
export type OutpostGeneration = (typeof OutpostGeneration)[keyof typeof OutpostGeneration] | (string & {});

export const outpostGenerationSchema: EnumSchema<OutpostGeneration> =
  s.enumOf<OutpostGeneration>(OutpostGeneration);
