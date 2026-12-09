import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSchema, type Site } from "./site.js";

export type ListSitesOutput = {
  sites?: Site[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSitesOutputSchema: Schema<ListSitesOutput> = s.object<ListSitesOutput>(
  {
    sites: s.optional(s.array(s.lazy(() => siteSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      sites: "Sites",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
