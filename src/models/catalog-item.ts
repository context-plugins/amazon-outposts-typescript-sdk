import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2CapacitySchema, type Ec2Capacity } from "./ec2-capacity.js";
import { itemStatusSchema, type ItemStatus } from "./item-status.js";
import { rackScalingTypeSchema, type RackScalingType } from "./rack-scaling-type.js";
import { supportedStorageSchema, type SupportedStorage } from "./supported-storage.js";

export type CatalogItem = {
  /** The ID of the catalog item. */
  catalogItemId?: string;
  /** The status of a catalog item. */
  itemStatus?: ItemStatus;
  /** Information about the EC2 capacity of an item. */
  ec2Capacities?: Ec2Capacity[];
  /** Information about the power draw of an item. */
  powerKva?: number;
  /** The weight of the item in pounds. */
  weightLbs?: number;
  /** The uplink speed this catalog item requires for the connection to the Region. */
  supportedUplinkGbps?: number[];
  /** The supported storage options for the catalog item. */
  supportedStorage?: SupportedStorage[];
  /**
   * The rack scaling type supported by the catalog item. Valid values are SINGLE_RACK and
   * MULTI_RACK.
   */
  rackScalingType?: RackScalingType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const catalogItemSchema: Schema<CatalogItem> = s.object<CatalogItem>(
  {
    catalogItemId: s.optional(s.string()),
    itemStatus: s.optional(s.lazy(() => itemStatusSchema)),
    ec2Capacities: s.optional(s.array(s.lazy(() => ec2CapacitySchema))),
    powerKva: s.optional(s.float64()),
    weightLbs: s.optional(s.int()),
    supportedUplinkGbps: s.optional(s.array(s.int())),
    supportedStorage: s.optional(s.array(s.lazy(() => supportedStorageSchema))),
    rackScalingType: s.optional(s.lazy(() => rackScalingTypeSchema)),
    _keysMap: {
      catalogItemId: "CatalogItemId",
      itemStatus: "ItemStatus",
      ec2Capacities: "EC2Capacities",
      powerKva: "PowerKva",
      weightLbs: "WeightLbs",
      supportedUplinkGbps: "SupportedUplinkGbps",
      supportedStorage: "SupportedStorage",
      rackScalingType: "RackScalingType",
    },
  },
  { additionalProperties: s.json() },
);
