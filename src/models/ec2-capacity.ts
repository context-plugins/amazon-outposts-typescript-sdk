import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2Capacity = {
  /** The family of the EC2 capacity. */
  family?: string;
  /** The maximum size of the EC2 capacity. */
  maxSize?: string;
  /** The quantity of the EC2 capacity. */
  quantity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2CapacitySchema: Schema<Ec2Capacity> = s.object<Ec2Capacity>(
  {
    family: s.optional(s.string()),
    maxSize: s.optional(s.string()),
    quantity: s.optional(s.string()),
    _keysMap: {
      family: "Family",
      maxSize: "MaxSize",
      quantity: "Quantity",
    },
  },
  { additionalProperties: s.json() },
);
