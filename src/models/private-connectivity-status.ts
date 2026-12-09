import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of private connectivity for the Outpost. Valid values are ENABLED and DISABLED. */
export const PrivateConnectivityStatus = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type PrivateConnectivityStatus =
  | (typeof PrivateConnectivityStatus)[keyof typeof PrivateConnectivityStatus]
  | (string & {});

export const privateConnectivityStatusSchema: EnumSchema<PrivateConnectivityStatus> =
  s.enumOf<PrivateConnectivityStatus>(PrivateConnectivityStatus);
