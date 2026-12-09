import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of the specified capacity task. */
export const CapacityTaskStatusStartCapacityTaskOutput = {
  Requested: "REQUESTED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
  WaitingForEvacuation: "WAITING_FOR_EVACUATION",
  CancellationInProgress: "CANCELLATION_IN_PROGRESS",
  Cancelled: "CANCELLED",
} as const;
export type CapacityTaskStatusStartCapacityTaskOutput =
  | (typeof CapacityTaskStatusStartCapacityTaskOutput)[keyof typeof CapacityTaskStatusStartCapacityTaskOutput]
  | (string & {});

export const capacityTaskStatusStartCapacityTaskOutputSchema: EnumSchema<CapacityTaskStatusStartCapacityTaskOutput> =
  s.enumOf<CapacityTaskStatusStartCapacityTaskOutput>(CapacityTaskStatusStartCapacityTaskOutput);
