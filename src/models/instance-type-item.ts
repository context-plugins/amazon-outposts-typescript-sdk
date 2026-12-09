import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceTypeItem = {
  instanceType?: string;
  /** The number of default VCPUs in an instance type. */
  vcpUs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceTypeItemSchema: Schema<InstanceTypeItem> = s.object<InstanceTypeItem>(
  {
    instanceType: s.optional(s.string()),
    vcpUs: s.optional(s.int()),
    _keysMap: {
      instanceType: "InstanceType",
      vcpUs: "VCPUs",
    },
  },
  { additionalProperties: s.json() },
);
