import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The uplink speed the rack supports for the connection to the Region. */
export const UplinkGbps = {
  Uplink1G: "UPLINK_1G",
  Uplink10G: "UPLINK_10G",
  Uplink40G: "UPLINK_40G",
  Uplink100G: "UPLINK_100G",
} as const;
export type UplinkGbps = (typeof UplinkGbps)[keyof typeof UplinkGbps] | (string & {});

export const uplinkGbpsSchema: EnumSchema<UplinkGbps> = s.enumOf<UplinkGbps>(UplinkGbps);
