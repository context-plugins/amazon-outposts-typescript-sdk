import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the capacity task. A capacity task can have one of the following statuses: REQUESTED -
 * The capacity task was created and is awaiting the next step by Amazon Web Services Outposts.
 * IN_PROGRESS - The capacity task is running and cannot be cancelled. FAILED - The capacity task
 * could not be completed. COMPLETED - The capacity task has completed successfully.
 * WAITING_FOR_EVACUATION - The capacity task requires capacity to run. You must stop the
 * recommended EC2 running instances to free up capacity for the task to run.
 * CANCELLATION_IN_PROGRESS - The capacity task has been cancelled and is
 */
export const CapacityTaskStatusGetCapacityTaskOutput = {
  Requested: "REQUESTED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
  WaitingForEvacuation: "WAITING_FOR_EVACUATION",
  CancellationInProgress: "CANCELLATION_IN_PROGRESS",
  Cancelled: "CANCELLED",
} as const;
export type CapacityTaskStatusGetCapacityTaskOutput =
  | (typeof CapacityTaskStatusGetCapacityTaskOutput)[keyof typeof CapacityTaskStatusGetCapacityTaskOutput]
  | (string & {});

export const capacityTaskStatusGetCapacityTaskOutputSchema: EnumSchema<CapacityTaskStatusGetCapacityTaskOutput> =
  s.enumOf<CapacityTaskStatusGetCapacityTaskOutput>(CapacityTaskStatusGetCapacityTaskOutput);
