import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The power draw available at the hardware placement position for the rack. */
export const PowerDrawKva = {
  Power5Kva: "POWER_5_KVA",
  Power10Kva: "POWER_10_KVA",
  Power15Kva: "POWER_15_KVA",
  Power30Kva: "POWER_30_KVA",
} as const;
export type PowerDrawKva = (typeof PowerDrawKva)[keyof typeof PowerDrawKva] | (string & {});

export const powerDrawKvaSchema: EnumSchema<PowerDrawKva> = s.enumOf<PowerDrawKva>(PowerDrawKva);
