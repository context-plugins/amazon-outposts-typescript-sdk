import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hardware type. */
export const SupportedHardwareType = {
  Rack: "RACK",
  Server: "SERVER",
} as const;
export type SupportedHardwareType =
  | (typeof SupportedHardwareType)[keyof typeof SupportedHardwareType]
  | (string & {});

export const supportedHardwareTypeSchema: EnumSchema<SupportedHardwareType> =
  s.enumOf<SupportedHardwareType>(SupportedHardwareType);
