import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The power option that you can provide for hardware. */
export const PowerPhase = {
  SinglePhase: "SINGLE_PHASE",
  ThreePhase: "THREE_PHASE",
} as const;
export type PowerPhase = (typeof PowerPhase)[keyof typeof PowerPhase] | (string & {});

export const powerPhaseSchema: EnumSchema<PowerPhase> = s.enumOf<PowerPhase>(PowerPhase);
