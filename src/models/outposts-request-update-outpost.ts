import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supportedHardwareTypeOutpostsRequestSchema,
  type SupportedHardwareTypeOutpostsRequest,
} from "./supported-hardware-type-outposts-request.js";

export type OutpostsRequestUpdateOutpost = {
  name?: string;
  description?: string;
  /** The type of hardware for this Outpost. */
  supportedHardwareType?: SupportedHardwareTypeOutpostsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostsRequestUpdateOutpostSchema: Schema<OutpostsRequestUpdateOutpost> =
  s.object<OutpostsRequestUpdateOutpost>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      supportedHardwareType: s.optional(s.lazy(() => supportedHardwareTypeOutpostsRequestSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        supportedHardwareType: "SupportedHardwareType",
      },
    },
    { additionalProperties: s.json() },
  );
