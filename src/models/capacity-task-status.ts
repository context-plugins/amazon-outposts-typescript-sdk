import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the capacity task. */
export const CapacityTaskStatus = {
  Requested: "REQUESTED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
  WaitingForEvacuation: "WAITING_FOR_EVACUATION",
  CancellationInProgress: "CANCELLATION_IN_PROGRESS",
  Cancelled: "CANCELLED",
} as const;
export type CapacityTaskStatus = (typeof CapacityTaskStatus)[keyof typeof CapacityTaskStatus] | (string & {});

export const capacityTaskStatusSchema: EnumSchema<CapacityTaskStatus> =
  s.enumOf<CapacityTaskStatus>(CapacityTaskStatus);
