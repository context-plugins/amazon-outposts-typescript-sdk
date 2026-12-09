import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutpostsDecommissionRequest = {
  /** Validates the request without starting the decommission process. */
  validateOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostsDecommissionRequestSchema: Schema<OutpostsDecommissionRequest> =
  s.object<OutpostsDecommissionRequest>(
    {
      validateOnly: s.optional(s.boolean()),
      _keysMap: {
        validateOnly: "ValidateOnly",
      },
    },
    { additionalProperties: s.json() },
  );
