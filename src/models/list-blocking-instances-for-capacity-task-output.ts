import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockingInstanceSchema, type BlockingInstance } from "./blocking-instance.js";

export type ListBlockingInstancesForCapacityTaskOutput = {
  /**
   * A list of all running Amazon EC2 instances on the Outpost. Stopping one or more of these
   * instances can free up the capacity needed to run the capacity task.
   */
  blockingInstances?: BlockingInstance[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBlockingInstancesForCapacityTaskOutputSchema: Schema<ListBlockingInstancesForCapacityTaskOutput> =
  s.object<ListBlockingInstancesForCapacityTaskOutput>(
    {
      blockingInstances: s.optional(s.array(s.lazy(() => blockingInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        blockingInstances: "BlockingInstances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
