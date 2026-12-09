import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { addressSchema, type Address } from "./address.js";
import { rackPhysicalPropertiesSchema, type RackPhysicalProperties } from "./rack-physical-properties.js";

export type SitesRequest = {
  name: string;
  description?: string;
  /**
   * Additional information that you provide about site access requirements, electrician scheduling,
   * personal protective equipment, or regulation of equipment materials that could affect your
   * installation process.
   */
  notes?: string;
  /** The tags to apply to a site. */
  tags?: Record<string, string>;
  operatingAddress?: Address;
  shippingAddress?: Address;
  rackPhysicalProperties?: RackPhysicalProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sitesRequestSchema: Schema<SitesRequest> = s.object<SitesRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    notes: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    operatingAddress: s.optional(s.lazy(() => addressSchema)),
    shippingAddress: s.optional(s.lazy(() => addressSchema)),
    rackPhysicalProperties: s.optional(s.lazy(() => rackPhysicalPropertiesSchema)),
    _keysMap: {
      name: "Name",
      description: "Description",
      notes: "Notes",
      tags: "Tags",
      operatingAddress: "OperatingAddress",
      shippingAddress: "ShippingAddress",
      rackPhysicalProperties: "RackPhysicalProperties",
    },
  },
  { additionalProperties: s.json() },
);
