import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceTypeItemSchema, type InstanceTypeItem } from "./instance-type-item.js";

export type GetOutpostInstanceTypesOutput = {
  instanceTypes?: InstanceTypeItem[];
  nextToken?: string;
  /** The ID of the Outpost. */
  outpostId?: string;
  outpostArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getOutpostInstanceTypesOutputSchema: Schema<GetOutpostInstanceTypesOutput> =
  s.object<GetOutpostInstanceTypesOutput>(
    {
      instanceTypes: s.optional(s.array(s.lazy(() => instanceTypeItemSchema))),
      nextToken: s.optional(s.string()),
      outpostId: s.optional(s.string()),
      outpostArn: s.optional(s.string()),
      _keysMap: {
        instanceTypes: "InstanceTypes",
        nextToken: "NextToken",
        outpostId: "OutpostId",
        outpostArn: "OutpostArn",
      },
    },
    { additionalProperties: s.json() },
  );
