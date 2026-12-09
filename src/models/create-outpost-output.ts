import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outpostSchema, type Outpost } from "./outpost.js";

export type CreateOutpostOutput = {
  outpost?: Outpost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createOutpostOutputSchema: Schema<CreateOutpostOutput> = s.object<CreateOutpostOutput>(
  {
    outpost: s.optional(s.lazy(() => outpostSchema)),
    _keysMap: {
      outpost: "Outpost",
    },
  },
  { additionalProperties: s.json() },
);
