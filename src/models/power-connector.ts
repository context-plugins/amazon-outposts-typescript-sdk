import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The power connector for the hardware. */
export const PowerConnector = {
  L630P: "L6_30P",
  Iec309: "IEC309",
  Ah530P7W: "AH530P7W",
  Ah532P6W: "AH532P6W",
  Cs8365C: "CS8365C",
} as const;
export type PowerConnector = (typeof PowerConnector)[keyof typeof PowerConnector] | (string & {});

export const powerConnectorSchema: EnumSchema<PowerConnector> = s.enumOf<PowerConnector>(PowerConnector);
