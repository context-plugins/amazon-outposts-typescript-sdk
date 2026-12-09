import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type CapacityTaskFailure = {
  /** The reason that the specified capacity task failed. */
  reason: string;
  /** The type of failure. */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityTaskFailureSchema: Schema<CapacityTaskFailure> = s.object<CapacityTaskFailure>(
  {
    reason: s.string(),
    type: s.optional(s.lazy(() => typeSchema)),
    _keysMap: {
      reason: "Reason",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
