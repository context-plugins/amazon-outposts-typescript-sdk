import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetInstanceTypeCapacitySchema,
  type AssetInstanceTypeCapacity,
} from "./asset-instance-type-capacity.js";
import { stateSchema, type State } from "./state.js";

export type ComputeAttributes = {
  /** The host ID of the Dedicated Host on the asset. */
  hostId?: string;
  /**
   * The state. ACTIVE - The asset is available and can provide capacity for new compute resources.
   * ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute
   * resources. Existing compute resources on the asset are not affected. RETIRING - The underlying
   * hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web
   * Services sends notifications for resources that must be stopped before the asset can be
   * replaced. INSTALLING - The asset is being installed and can't yet provide capacity for new
   * compute resources.
   */
  state?: State;
  /** A list of the names of instance families that are currently associated with a given asset. */
  instanceFamilies?: string[];
  /**
   * The instance type capacities configured for this asset. This can be changed through a capacity
   * task.
   */
  instanceTypeCapacities?: AssetInstanceTypeCapacity[];
  /** The maximum number of vCPUs possible for the specified asset. */
  maxVcpus?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeAttributesSchema: Schema<ComputeAttributes> = s.object<ComputeAttributes>(
  {
    hostId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    instanceFamilies: s.optional(s.array(s.string())),
    instanceTypeCapacities: s.optional(s.array(s.lazy(() => assetInstanceTypeCapacitySchema))),
    maxVcpus: s.optional(s.int()),
    _keysMap: {
      hostId: "HostId",
      state: "State",
      instanceFamilies: "InstanceFamilies",
      instanceTypeCapacities: "InstanceTypeCapacities",
      maxVcpus: "MaxVcpus",
    },
  },
  { additionalProperties: s.json() },
);
