import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The number of uplinks each Outpost network device. */
export const UplinkCount = {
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
export type UplinkCount = (typeof UplinkCount)[keyof typeof UplinkCount] | (string & {});

export const uplinkCountSchema: EnumSchema<UplinkCount> = s.enumOf<UplinkCount>(UplinkCount);
