import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The uplink speed the rack should support for the connection to the Region. */
export const UplinkGbpsSitesRackPhysicalPropertiesRequest = {
  Uplink1G: "UPLINK_1G",
  Uplink10G: "UPLINK_10G",
  Uplink40G: "UPLINK_40G",
  Uplink100G: "UPLINK_100G",
} as const;
export type UplinkGbpsSitesRackPhysicalPropertiesRequest =
  | (typeof UplinkGbpsSitesRackPhysicalPropertiesRequest)[keyof typeof UplinkGbpsSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const uplinkGbpsSitesRackPhysicalPropertiesRequestSchema: EnumSchema<UplinkGbpsSitesRackPhysicalPropertiesRequest> =
  s.enumOf<UplinkGbpsSitesRackPhysicalPropertiesRequest>(UplinkGbpsSitesRackPhysicalPropertiesRequest);
