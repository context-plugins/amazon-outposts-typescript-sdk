import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SitesRequestUpdateSite = {
  name?: string;
  description?: string;
  /** Notes about a site. */
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sitesRequestUpdateSiteSchema: Schema<SitesRequestUpdateSite> = s.object<SitesRequestUpdateSite>(
  {
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    notes: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      description: "Description",
      notes: "Notes",
    },
  },
  { additionalProperties: s.json() },
);
