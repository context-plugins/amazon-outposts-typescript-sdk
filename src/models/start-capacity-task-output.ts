import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityTaskFailureSchema, type CapacityTaskFailure } from "./capacity-task-failure.js";
import {
  capacityTaskStatusStartCapacityTaskOutputSchema,
  type CapacityTaskStatusStartCapacityTaskOutput,
} from "./capacity-task-status-start-capacity-task-output.js";
import { instanceTypeCapacitySchema, type InstanceTypeCapacity } from "./instance-type-capacity.js";
import { instancesToExcludeSchema, type InstancesToExclude } from "./instances-to-exclude.js";
import {
  taskActionOnBlockingInstancesStartCapacityTaskOutputSchema,
  type TaskActionOnBlockingInstancesStartCapacityTaskOutput,
} from "./task-action-on-blocking-instances-start-capacity-task-output.js";

export type StartCapacityTaskOutput = {
  /** ID of the capacity task that you want to start. */
  capacityTaskId?: string;
  /** ID of the Outpost associated with the capacity task. */
  outpostId?: string;
  /** ID of the Amazon Web Services Outposts order of the host associated with the capacity task. */
  orderId?: string;
  /**
   * The ID of the asset. An Outpost asset can be a single server within an Outposts rack or an
   * Outposts server configuration.
   */
  assetId?: string;
  /** List of the instance pools requested in the specified capacity task. */
  requestedInstancePools?: InstanceTypeCapacity[];
  instancesToExclude?: InstancesToExclude;
  /**
   * Results of the dry run showing if the specified capacity task is above or below the available
   * instance capacity.
   */
  dryRun?: boolean;
  /** Status of the specified capacity task. */
  capacityTaskStatus?: CapacityTaskStatusStartCapacityTaskOutput;
  failed?: CapacityTaskFailure;
  /** Date that the specified capacity task was created. */
  creationDate?: Date;
  /** Date that the specified capacity task ran successfully. */
  completionDate?: Date;
  /** Date that the specified capacity task was last modified. */
  lastModifiedDate?: Date;
  /**
   * User-specified option in case an instance is blocking the capacity task from running.
   * WAIT_FOR_EVACUATION - Checks every 10 minutes over 48 hours to determine if instances have
   * stopped and capacity is available to complete the task. FAIL_TASK - The capacity task fails.
   */
  taskActionOnBlockingInstances?: TaskActionOnBlockingInstancesStartCapacityTaskOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCapacityTaskOutputSchema: Schema<StartCapacityTaskOutput> =
  s.object<StartCapacityTaskOutput>(
    {
      capacityTaskId: s.optional(s.string()),
      outpostId: s.optional(s.string()),
      orderId: s.optional(s.string()),
      assetId: s.optional(s.string()),
      requestedInstancePools: s.optional(s.array(s.lazy(() => instanceTypeCapacitySchema))),
      instancesToExclude: s.optional(s.lazy(() => instancesToExcludeSchema)),
      dryRun: s.optional(s.boolean()),
      capacityTaskStatus: s.optional(s.lazy(() => capacityTaskStatusStartCapacityTaskOutputSchema)),
      failed: s.optional(s.lazy(() => capacityTaskFailureSchema)),
      creationDate: s.optional(s.dateTime()),
      completionDate: s.optional(s.dateTime()),
      lastModifiedDate: s.optional(s.dateTime()),
      taskActionOnBlockingInstances: s.optional(
        s.lazy(() => taskActionOnBlockingInstancesStartCapacityTaskOutputSchema),
      ),
      _keysMap: {
        capacityTaskId: "CapacityTaskId",
        outpostId: "OutpostId",
        orderId: "OrderId",
        assetId: "AssetId",
        requestedInstancePools: "RequestedInstancePools",
        instancesToExclude: "InstancesToExclude",
        dryRun: "DryRun",
        capacityTaskStatus: "CapacityTaskStatus",
        failed: "Failed",
        creationDate: "CreationDate",
        completionDate: "CompletionDate",
        lastModifiedDate: "LastModifiedDate",
        taskActionOnBlockingInstances: "TaskActionOnBlockingInstances",
      },
    },
    { additionalProperties: s.json() },
  );
