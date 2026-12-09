import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeItemSchema, type InstanceTypeItem } from "./instance-type-item.js";

export type GetOutpostSupportedInstanceTypesOutput = {
  instanceTypes?: InstanceTypeItem[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutpostSupportedInstanceTypesOutputSchema: Schema<GetOutpostSupportedInstanceTypesOutput> =
  s.object<GetOutpostSupportedInstanceTypesOutput>(
    {
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypes: "InstanceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
