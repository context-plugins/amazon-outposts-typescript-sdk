import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSchema, type Site } from "./site.js";

export type UpdateSiteOutput = {
  site?: Site;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSiteOutputSchema: Schema<UpdateSiteOutput> = s.object<UpdateSiteOutput>(
  {
    site: s.optional(s.lazy(() => siteSchema)),
    _keysMap: {
      site: "Site",
    },
  },
  { additionalProperties: s.json() },
);
