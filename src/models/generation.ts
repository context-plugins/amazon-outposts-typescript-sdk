import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Outpost generation. Valid values are GENERATION_1 for first-generation rack deployments and
 * GENERATION_2 for second-generation rack deployments.
 */
export const Generation = {
  Generation2: "GENERATION_2",
  Generation1: "GENERATION_1",
} as const;
export type Generation = (typeof Generation)[keyof typeof Generation] | (string & {});

export const generationSchema: EnumSchema<Generation> = s.enumOf<Generation>(Generation);
