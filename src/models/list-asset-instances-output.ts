import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetInstanceSchema, type AssetInstance } from "./asset-instance.js";

export type ListAssetInstancesOutput = {
  /**
   * List of instances owned by all accounts on the Outpost. Does not include Amazon EBS or Amazon
   * S3 instances.
   */
  assetInstances?: AssetInstance[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetInstancesOutputSchema: Schema<ListAssetInstancesOutput> =
  s.object<ListAssetInstancesOutput>(
    {
      assetInstances: s.optional(s.array(s.lazy(() => assetInstanceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        assetInstances: "AssetInstances",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
