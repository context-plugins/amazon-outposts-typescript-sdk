import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CapacityTaskStatusFilter = {
  Requested: "REQUESTED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
  WaitingForEvacuation: "WAITING_FOR_EVACUATION",
  CancellationInProgress: "CANCELLATION_IN_PROGRESS",
  Cancelled: "CANCELLED",
} as const;
export type CapacityTaskStatusFilter =
  | (typeof CapacityTaskStatusFilter)[keyof typeof CapacityTaskStatusFilter]
  | (string & {});

export const capacityTaskStatusFilterSchema: EnumSchema<CapacityTaskStatusFilter> =
  s.enumOf<CapacityTaskStatusFilter>(CapacityTaskStatusFilter);
