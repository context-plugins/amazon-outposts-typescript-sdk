import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capacityTaskSummarySchema, type CapacityTaskSummary } from "./capacity-task-summary.js";

export type ListCapacityTasksOutput = {
  /** Lists all the capacity tasks. */
  capacityTasks?: CapacityTaskSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCapacityTasksOutputSchema: Schema<ListCapacityTasksOutput> =
  s.object<ListCapacityTasksOutput>(
    {
      capacityTasks: s.optional(s.array(s.lazy(() => capacityTaskSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        capacityTasks: "CapacityTasks",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
