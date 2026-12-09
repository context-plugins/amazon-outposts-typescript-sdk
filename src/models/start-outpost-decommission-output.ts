import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { blockingResourceTypeSchema, type BlockingResourceType } from "./blocking-resource-type.js";
import {
  statusAwsOutpostsOperationsApiSchema,
  type StatusAwsOutpostsOperationsApi,
} from "./status-aws-outposts-operations-api.js";

export type StartOutpostDecommissionOutput = {
  /** The status of the decommission request. */
  status?: StatusAwsOutpostsOperationsApi;
  /** The resources still associated with the Outpost that you are decommissioning. */
  blockingResourceTypes?: BlockingResourceType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOutpostDecommissionOutputSchema: Schema<StartOutpostDecommissionOutput> =
  s.object<StartOutpostDecommissionOutput>(
    {
      status: s.optional(s.lazy(() => statusAwsOutpostsOperationsApiSchema)),
      blockingResourceTypes: s.optional(s.array(s.lazy(() => blockingResourceTypeSchema))),
      _keysMap: {
        status: "Status",
        blockingResourceTypes: "BlockingResourceTypes",
      },
    },
    { additionalProperties: s.json() },
  );
