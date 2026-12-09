import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Racks come with two Outpost network devices. Depending on the supported uplink speed at the site,
 * the Outpost network devices provide a variable number of uplinks. Specify the number of uplinks
 * for each Outpost network device that you intend to use to connect the rack to your network. Note
 * the correlation between UplinkGbps and UplinkCount. 1Gbps - Uplinks available: 1, 2, 4, 6, 8
 * 10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16 40 and 100 Gbps- Uplinks available: 1, 2, 4
 */
export const UplinkCountSitesRackPhysicalPropertiesRequest = {
  UplinkCount1: "UPLINK_COUNT_1",
  UplinkCount2: "UPLINK_COUNT_2",
  UplinkCount3: "UPLINK_COUNT_3",
  UplinkCount4: "UPLINK_COUNT_4",
  UplinkCount5: "UPLINK_COUNT_5",
  UplinkCount6: "UPLINK_COUNT_6",
  UplinkCount7: "UPLINK_COUNT_7",
  UplinkCount8: "UPLINK_COUNT_8",
  UplinkCount12: "UPLINK_COUNT_12",
  UplinkCount16: "UPLINK_COUNT_16",
} as const;
export type UplinkCountSitesRackPhysicalPropertiesRequest =
  | (typeof UplinkCountSitesRackPhysicalPropertiesRequest)[keyof typeof UplinkCountSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const uplinkCountSitesRackPhysicalPropertiesRequestSchema: EnumSchema<UplinkCountSitesRackPhysicalPropertiesRequest> =
  s.enumOf<UplinkCountSitesRackPhysicalPropertiesRequest>(UplinkCountSitesRackPhysicalPropertiesRequest);
