import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * User-specified option in case an instance is blocking the capacity task from running.
 * WAIT_FOR_EVACUATION - Checks every 10 minutes over 48 hours to determine if instances have
 * stopped and capacity is available to complete the task. FAIL_TASK - The capacity task fails.
 */
export const TaskActionOnBlockingInstancesStartCapacityTaskOutput = {
  WaitForEvacuation: "WAIT_FOR_EVACUATION",
  FailTask: "FAIL_TASK",
} as const;
export type TaskActionOnBlockingInstancesStartCapacityTaskOutput =
  | (typeof TaskActionOnBlockingInstancesStartCapacityTaskOutput)[keyof typeof TaskActionOnBlockingInstancesStartCapacityTaskOutput]
  | (string & {});

export const taskActionOnBlockingInstancesStartCapacityTaskOutputSchema: EnumSchema<TaskActionOnBlockingInstancesStartCapacityTaskOutput> =
  s.enumOf<TaskActionOnBlockingInstancesStartCapacityTaskOutput>(
    TaskActionOnBlockingInstancesStartCapacityTaskOutput,
  );
