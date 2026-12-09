import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The power option that you can provide for hardware. Single-phase AC feed: 200 V to 277 V, 50 Hz
 * or 60 Hz Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz
 */
export const PowerPhaseSitesRackPhysicalPropertiesRequest = {
  SinglePhase: "SINGLE_PHASE",
  ThreePhase: "THREE_PHASE",
} as const;
export type PowerPhaseSitesRackPhysicalPropertiesRequest =
  | (typeof PowerPhaseSitesRackPhysicalPropertiesRequest)[keyof typeof PowerPhaseSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const powerPhaseSitesRackPhysicalPropertiesRequestSchema: EnumSchema<PowerPhaseSitesRackPhysicalPropertiesRequest> =
  s.enumOf<PowerPhaseSitesRackPhysicalPropertiesRequest>(PowerPhaseSitesRackPhysicalPropertiesRequest);
