import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsServiceNameSchema, type AwsServiceName } from "./aws-service-name.js";

export type AssetInstance = {
  /** The ID of the instance. */
  instanceId?: string;
  /** The type of instance. */
  instanceType?: string;
  /**
   * The ID of the asset. An Outpost asset can be a single server within an Outposts rack or an
   * Outposts server configuration.
   */
  assetId?: string;
  accountId?: string;
  /** The Amazon Web Services service name of the instance. */
  awsServiceName?: AwsServiceName;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetInstanceSchema: Schema<AssetInstance> = s.object<AssetInstance>(
  {
    instanceId: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    assetId: s.optional(s.string()),
    accountId: s.optional(s.string()),
    awsServiceName: s.optional(s.lazy(() => awsServiceNameSchema)),
    _keysMap: {
      instanceId: "InstanceId",
      instanceType: "InstanceType",
      assetId: "AssetId",
      accountId: "AccountId",
      awsServiceName: "AwsServiceName",
    },
  },
  { additionalProperties: s.json() },
);
