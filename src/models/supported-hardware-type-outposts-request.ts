import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of hardware for this Outpost. */
export const SupportedHardwareTypeOutpostsRequest = {
  Rack: "RACK",
  Server: "SERVER",
} as const;
export type SupportedHardwareTypeOutpostsRequest =
  | (typeof SupportedHardwareTypeOutpostsRequest)[keyof typeof SupportedHardwareTypeOutpostsRequest]
  | (string & {});

export const supportedHardwareTypeOutpostsRequestSchema: EnumSchema<SupportedHardwareTypeOutpostsRequest> =
  s.enumOf<SupportedHardwareTypeOutpostsRequest>(SupportedHardwareTypeOutpostsRequest);
