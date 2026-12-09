import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outpostSchema, type Outpost } from "./outpost.js";

export type ListOutpostsOutput = {
  outposts?: Outpost[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOutpostsOutputSchema: Schema<ListOutpostsOutput> = s.object<ListOutpostsOutput>(
  {
    outposts: s.optional(s.array(s.lazy(() => outpostSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      outposts: "Outposts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
