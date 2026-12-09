import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the power feed comes above or below the rack. */
export const PowerFeedDropSitesRackPhysicalPropertiesRequest = {
  AboveRack: "ABOVE_RACK",
  BelowRack: "BELOW_RACK",
} as const;
export type PowerFeedDropSitesRackPhysicalPropertiesRequest =
  | (typeof PowerFeedDropSitesRackPhysicalPropertiesRequest)[keyof typeof PowerFeedDropSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const powerFeedDropSitesRackPhysicalPropertiesRequestSchema: EnumSchema<PowerFeedDropSitesRackPhysicalPropertiesRequest> =
  s.enumOf<PowerFeedDropSitesRackPhysicalPropertiesRequest>(PowerFeedDropSitesRackPhysicalPropertiesRequest);
