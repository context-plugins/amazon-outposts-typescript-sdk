import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rackPhysicalPropertiesSchema, type RackPhysicalProperties } from "./rack-physical-properties.js";

export type Site = {
  siteId?: string;
  accountId?: string;
  name?: string;
  description?: string;
  /** The site tags. */
  tags?: Record<string, string>;
  siteArn?: string;
  /** Notes about a site. */
  notes?: string;
  /** The ISO-3166 two-letter country code where the hardware is installed and powered on. */
  operatingAddressCountryCode?: string;
  /** State or region where the hardware is installed and powered on. */
  operatingAddressStateOrRegion?: string;
  /** City where the hardware is installed and powered on. */
  operatingAddressCity?: string;
  rackPhysicalProperties?: RackPhysicalProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const siteSchema: Schema<Site> = s.object<Site>(
  {
    siteId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    siteArn: s.optional(s.string()),
    notes: s.optional(s.string()),
    operatingAddressCountryCode: s.optional(s.string()),
    operatingAddressStateOrRegion: s.optional(s.string()),
    operatingAddressCity: s.optional(s.string()),
    rackPhysicalProperties: s.optional(s.lazy(() => rackPhysicalPropertiesSchema)),
    _keysMap: {
      siteId: "SiteId",
      accountId: "AccountId",
      name: "Name",
      description: "Description",
      tags: "Tags",
      siteArn: "SiteArn",
      notes: "Notes",
      operatingAddressCountryCode: "OperatingAddressCountryCode",
      operatingAddressStateOrRegion: "OperatingAddressStateOrRegion",
      operatingAddressCity: "OperatingAddressCity",
      rackPhysicalProperties: "RackPhysicalProperties",
    },
  },
  { additionalProperties: s.json() },
);
