import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outpostSchema, type Outpost } from "./outpost.js";

export type GetOutpostOutput = {
  outpost?: Outpost;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutpostOutputSchema: Schema<GetOutpostOutput> = s.object<GetOutpostOutput>(
  {
    outpost: s.optional(s.lazy(() => outpostSchema)),
    _keysMap: {
      outpost: "Outpost",
    },
  },
  { additionalProperties: s.json() },
);
