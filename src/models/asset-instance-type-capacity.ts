import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetInstanceTypeCapacity = {
  /** The type of instance. */
  instanceType: string;
  /** The number of each instance type. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetInstanceTypeCapacitySchema: Schema<AssetInstanceTypeCapacity> =
  s.object<AssetInstanceTypeCapacity>(
    {
      instanceType: s.string(),
      count: s.int(),
      _keysMap: {
        instanceType: "InstanceType",
        count: "Count",
      },
    },
    { additionalProperties: s.json() },
  );
