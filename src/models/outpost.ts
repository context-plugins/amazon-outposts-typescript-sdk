import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generationSchema, type Generation } from "./generation.js";
import {
  rackScalingTypeAwsOutpostsOutpostsApiSchema,
  type RackScalingTypeAwsOutpostsOutpostsApi,
} from "./rack-scaling-type-aws-outposts-outposts-api.js";
import { supportedHardwareTypeSchema, type SupportedHardwareType } from "./supported-hardware-type.js";

export type Outpost = {
  /** The ID of the Outpost. */
  outpostId?: string;
  ownerId?: string;
  outpostArn?: string;
  siteId?: string;
  name?: string;
  description?: string;
  lifeCycleStatus?: string;
  availabilityZone?: string;
  availabilityZoneId?: string;
  /** The Outpost tags. */
  tags?: Record<string, string>;
  siteArn?: string;
  /** The hardware type. */
  supportedHardwareType?: SupportedHardwareType;
  /**
   * The Outpost generation. Valid values are GENERATION_1 for first-generation rack deployments and
   * GENERATION_2 for second-generation rack deployments.
   */
  generation?: Generation;
  /**
   * The rack scaling type. Valid values are SINGLE_RACK for single-rack Outposts and MULTI_RACK for
   * multi-rack Outposts that can expand across multiple racks.
   */
  rackScalingType?: RackScalingTypeAwsOutpostsOutpostsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostSchema: Schema<Outpost> = s.object<Outpost>(
  {
    outpostId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    outpostArn: s.optional(s.string()),
    siteId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    lifeCycleStatus: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    availabilityZoneId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    siteArn: s.optional(s.string()),
    supportedHardwareType: s.optional(s.lazy(() => supportedHardwareTypeSchema)),
    generation: s.optional(s.lazy(() => generationSchema)),
    rackScalingType: s.optional(s.lazy(() => rackScalingTypeAwsOutpostsOutpostsApiSchema)),
    _keysMap: {
      outpostId: "OutpostId",
      ownerId: "OwnerId",
      outpostArn: "OutpostArn",
      siteId: "SiteId",
      name: "Name",
      description: "Description",
      lifeCycleStatus: "LifeCycleStatus",
      availabilityZone: "AvailabilityZone",
      availabilityZoneId: "AvailabilityZoneId",
      tags: "Tags",
      siteArn: "SiteArn",
      supportedHardwareType: "SupportedHardwareType",
      generation: "Generation",
      rackScalingType: "RackScalingType",
    },
  },
  { additionalProperties: s.json() },
);
