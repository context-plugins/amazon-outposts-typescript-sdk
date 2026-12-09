import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailedInstanceTypeItemSchema,
  type DetailedInstanceTypeItem,
} from "./detailed-instance-type-item.js";

export type ListOrderableInstanceTypesOutput = {
  /** Information about the instance types that can be ordered for the Outpost. */
  instanceTypes?: DetailedInstanceTypeItem[];
  /** The pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOrderableInstanceTypesOutputSchema: Schema<ListOrderableInstanceTypesOutput> =
  s.object<ListOrderableInstanceTypesOutput>(
    {
      instanceTypes: s.optional(s.array(s.lazy(() => detailedInstanceTypeItemSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instanceTypes: "InstanceTypes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
