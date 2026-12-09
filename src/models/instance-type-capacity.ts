import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTypeCapacity = {
  /** The instance type of the hosts. */
  instanceType: string;
  /** The number of instances for the specified instance type. */
  count: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeCapacitySchema: Schema<InstanceTypeCapacity> = s.object<InstanceTypeCapacity>(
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
