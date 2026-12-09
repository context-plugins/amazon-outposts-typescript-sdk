import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityTaskFailureSchema, type CapacityTaskFailure } from "./capacity-task-failure.js";
import {
  capacityTaskStatusGetCapacityTaskOutputSchema,
  type CapacityTaskStatusGetCapacityTaskOutput,
} from "./capacity-task-status-get-capacity-task-output.js";
import { instanceTypeCapacitySchema, type InstanceTypeCapacity } from "./instance-type-capacity.js";
import { instancesToExcludeSchema, type InstancesToExclude } from "./instances-to-exclude.js";
import {
  taskActionOnBlockingInstancesSchema,
  type TaskActionOnBlockingInstances,
} from "./task-action-on-blocking-instances.js";

export type GetCapacityTaskOutput = {
  /** ID of the capacity task. */
  capacityTaskId?: string;
  /** ID of the Outpost associated with the specified capacity task. */
  outpostId?: string;
  /** ID of the Amazon Web Services Outposts order associated with the specified capacity task. */
  orderId?: string;
  /**
   * The ID of the Outpost asset. An Outpost asset can be a single server within an Outposts rack or
   * an Outposts server configuration.
   */
  assetId?: string;
  /** List of instance pools requested in the capacity task. */
  requestedInstancePools?: InstanceTypeCapacity[];
  instancesToExclude?: InstancesToExclude;
  /** Performs a dry run to determine if you are above or below instance capacity. */
  dryRun?: boolean;
  /**
   * Status of the capacity task. A capacity task can have one of the following statuses: REQUESTED
   * - The capacity task was created and is awaiting the next step by Amazon Web Services Outposts.
   * IN_PROGRESS - The capacity task is running and cannot be cancelled. FAILED - The capacity task
   * could not be completed. COMPLETED - The capacity task has completed successfully.
   * WAITING_FOR_EVACUATION - The capacity task requires capacity to run. You must stop the
   * recommended EC2 running instances to free up capacity for the task to run.
   * CANCELLATION_IN_PROGRESS - The capacity task has been cancelled and is
   */
  capacityTaskStatus?: CapacityTaskStatusGetCapacityTaskOutput;
  failed?: CapacityTaskFailure;
  /** The date the capacity task was created. */
  creationDate?: Date;
  /** The date the capacity task ran successfully. */
  completionDate?: Date;
  /** The date the capacity task was last modified. */
  lastModifiedDate?: Date;
  /**
   * User-specified option in case an instance is blocking the capacity task from running. Shows one
   * of the following options: WAIT_FOR_EVACUATION - Checks every 10 minutes over 48 hours to
   * determine if instances have stopped and capacity is available to complete the task. FAIL_TASK -
   * The capacity task fails.
   */
  taskActionOnBlockingInstances?: TaskActionOnBlockingInstances;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCapacityTaskOutputSchema: Schema<GetCapacityTaskOutput> = s.object<GetCapacityTaskOutput>(
  {
    capacityTaskId: s.optional(s.string()),
    outpostId: s.optional(s.string()),
    orderId: s.optional(s.string()),
    assetId: s.optional(s.string()),
    requestedInstancePools: s.optional(s.array(s.lazy(() => instanceTypeCapacitySchema))),
    instancesToExclude: s.optional(s.lazy(() => instancesToExcludeSchema)),
    dryRun: s.optional(s.boolean()),
    capacityTaskStatus: s.optional(s.lazy(() => capacityTaskStatusGetCapacityTaskOutputSchema)),
    failed: s.optional(s.lazy(() => capacityTaskFailureSchema)),
    creationDate: s.optional(s.dateTime()),
    completionDate: s.optional(s.dateTime()),
    lastModifiedDate: s.optional(s.dateTime()),
    taskActionOnBlockingInstances: s.optional(s.lazy(() => taskActionOnBlockingInstancesSchema)),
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
