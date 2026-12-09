import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityTaskStatusSchema, type CapacityTaskStatus } from "./capacity-task-status.js";

export type CapacityTaskSummary = {
  /** The ID of the specified capacity task. */
  capacityTaskId?: string;
  /** The ID of the Outpost associated with the specified capacity task. */
  outpostId?: string;
  /**
   * The ID of the Amazon Web Services Outposts order of the host associated with the capacity task.
   */
  orderId?: string;
  /**
   * The ID of the asset. An Outpost asset can be a single server within an Outposts rack or an
   * Outposts server configuration.
   */
  assetId?: string;
  /** The status of the capacity task. */
  capacityTaskStatus?: CapacityTaskStatus;
  /** The date that the specified capacity task was created. */
  creationDate?: Date;
  /** The date that the specified capacity task successfully ran. */
  completionDate?: Date;
  /** The date that the specified capacity was last modified. */
  lastModifiedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capacityTaskSummarySchema: Schema<CapacityTaskSummary> = s.object<CapacityTaskSummary>(
  {
    capacityTaskId: s.optional(s.string()),
    outpostId: s.optional(s.string()),
    orderId: s.optional(s.string()),
    assetId: s.optional(s.string()),
    capacityTaskStatus: s.optional(s.lazy(() => capacityTaskStatusSchema)),
    creationDate: s.optional(s.dateTime()),
    completionDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    _keysMap: {
      capacityTaskId: "CapacityTaskId",
      outpostId: "OutpostId",
      orderId: "OrderId",
      assetId: "AssetId",
      capacityTaskStatus: "CapacityTaskStatus",
      creationDate: "CreationDate",
      completionDate: "CompletionDate",
      lastModifiedDate: "LastModifiedDate",
    },
  },
  { additionalProperties: s.json() },
);
