import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supportedHardwareTypeOutpostsRequestSchema,
  type SupportedHardwareTypeOutpostsRequest,
} from "./supported-hardware-type-outposts-request.js";

export type OutpostsRequest = {
  name: string;
  description?: string;
  /** The ID or the Amazon Resource Name (ARN) of the site. */
  siteId: string;
  availabilityZone?: string;
  availabilityZoneId?: string;
  /** The tags to apply to the Outpost. */
  tags?: Record<string, string>;
  /** The type of hardware for this Outpost. */
  supportedHardwareType?: SupportedHardwareTypeOutpostsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostsRequestSchema: Schema<OutpostsRequest> = s.object<OutpostsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    siteId: s.string(),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    supportedHardwareType: s.optional(s.lazy(() => supportedHardwareTypeOutpostsRequestSchema)),
    _keysMap: {
      name: "Name",
      description: "Description",
      siteId: "SiteId",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      tags: "Tags",
      supportedHardwareType: "SupportedHardwareType",
    },
  },
  { additionalProperties: s.json() },
);
