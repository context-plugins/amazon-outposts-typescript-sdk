import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The use of the rack. Valid values are COMPUTE and NETWORKING. */
export const RackUse = {
  Networking: "NETWORKING",
  Compute: "COMPUTE",
} as const;
export type RackUse = (typeof RackUse)[keyof typeof RackUse] | (string & {});

export const rackUseSchema: EnumSchema<RackUse> = s.enumOf<RackUse>(RackUse);
