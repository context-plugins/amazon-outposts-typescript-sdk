import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  awsServiceNameBlockingInstanceSchema,
  type AwsServiceNameBlockingInstance,
} from "./aws-service-name-blocking-instance.js";

export type BlockingInstance = {
  /** The ID of the blocking instance. */
  instanceId?: string;
  accountId?: string;
  /** The Amazon Web Services service name that owns the specified blocking instance. */
  awsServiceName?: AwsServiceNameBlockingInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const blockingInstanceSchema: Schema<BlockingInstance> = s.object<BlockingInstance>(
  {
    instanceId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    awsServiceName: s.optional(s.lazy(() => awsServiceNameBlockingInstanceSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      accountId: "AccountId",
      awsServiceName: "AwsServiceName",
    },
  },
  { additionalProperties: s.json() },
);
