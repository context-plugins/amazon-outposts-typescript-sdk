import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formFactorConfigSchema, type FormFactorConfig } from "./form-factor-config.js";

export type DetailedInstanceTypeItem = {
  /** The instance type. */
  instanceType?: string;
  /** The number of default VCPUs in the instance type. */
  vcpUs?: number;
  /** The memory size of the instance type, in MiB. */
  memoryInMib?: number;
  /** The network performance of the instance type. */
  networkPerformance?: string;
  /** The supported form factor and Outpost generation configurations for the instance type. */
  formFactorConfigs?: FormFactorConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailedInstanceTypeItemSchema: Schema<DetailedInstanceTypeItem> =
  s.object<DetailedInstanceTypeItem>(
    {
      instanceType: s.optional(s.string()),
      vcpUs: s.optional(s.int()),
      memoryInMib: s.optional(s.int()),
      networkPerformance: s.optional(s.string()),
      formFactorConfigs: s.optional(s.array(s.lazy(() => formFactorConfigSchema))),
      _keysMap: {
        instanceType: "InstanceType",
        vcpUs: "VCPUs",
        memoryInMib: "MemoryInMib",
        networkPerformance: "NetworkPerformance",
        formFactorConfigs: "FormFactorConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
