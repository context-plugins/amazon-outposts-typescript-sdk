import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeCapacitySchema, type InstanceTypeCapacity } from "./instance-type-capacity.js";
import { instancesToExcludeSchema, type InstancesToExclude } from "./instances-to-exclude.js";
import {
  taskActionOnBlockingInstancesOutpostsCapacityRequestSchema,
  type TaskActionOnBlockingInstancesOutpostsCapacityRequest,
} from "./task-action-on-blocking-instances-outposts-capacity-request.js";

export type OutpostsCapacityRequest = {
  /**
   * The ID of the Amazon Web Services Outposts order associated with the specified capacity task.
   */
  orderId?: string;
  /**
   * The ID of the Outpost asset. An Outpost asset can be a single server within an Outposts rack or
   * an Outposts server configuration.
   */
  assetId?: string;
  /** The instance pools specified in the capacity task. */
  instancePools: InstanceTypeCapacity[];
  instancesToExclude?: InstancesToExclude;
  /**
   * You can request a dry run to determine if the instance type and instance size changes is above
   * or below available instance capacity. Requesting a dry run does not make any changes to your
   * plan.
   */
  dryRun?: boolean;
  /**
   * Specify one of the following options in case an instance is blocking the capacity task from
   * running. WAIT_FOR_EVACUATION - Checks every 10 minutes over 48 hours to determine if instances
   * have stopped and capacity is available to complete the task. FAIL_TASK - The capacity task
   * fails.
   */
  taskActionOnBlockingInstances?: TaskActionOnBlockingInstancesOutpostsCapacityRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostsCapacityRequestSchema: Schema<OutpostsCapacityRequest> =
  s.object<OutpostsCapacityRequest>(
    {
      orderId: s.optional(s.string()),
      assetId: s.optional(s.string()),
      instancePools: s.array(s.lazy(() => instanceTypeCapacitySchema)),
      instancesToExclude: s.optional(s.lazy(() => instancesToExcludeSchema)),
      dryRun: s.optional(s.boolean()),
      taskActionOnBlockingInstances: s.optional(
        s.lazy(() => taskActionOnBlockingInstancesOutpostsCapacityRequestSchema),
      ),
      _keysMap: {
        orderId: "OrderId",
        assetId: "AssetId",
        instancePools: "InstancePools",
        instancesToExclude: "InstancesToExclude",
        dryRun: "DryRun",
        taskActionOnBlockingInstances: "TaskActionOnBlockingInstances",
      },
    },
    { additionalProperties: s.json() },
  );
