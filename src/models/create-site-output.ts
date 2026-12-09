import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siteSchema, type Site } from "./site.js";

export type CreateSiteOutput = {
  site?: Site;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSiteOutputSchema: Schema<CreateSiteOutput> = s.object<CreateSiteOutput>(
  {
    site: s.optional(s.lazy(() => siteSchema)),
    _keysMap: {
      site: "Site",
    },
  },
  { additionalProperties: s.json() },
);
