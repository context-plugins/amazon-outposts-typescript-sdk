import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteCapacityTypeSchema, type QuoteCapacityType } from "./quote-capacity-type.js";

export type QuoteCapacity = {
  /** The type of capacity. Valid values are EC2, EBS, and S3. */
  quoteCapacityType?: QuoteCapacityType;
  /**
   * The unit of measurement for the capacity. For Amazon EC2, this is the instance type (for
   * example, c5.24xlarge). For Amazon EBS and Amazon S3, this is the storage unit (for example, TiB
   * for tebibytes).
   */
  unit?: string;
  /**
   * The quantity of the specified capacity unit. For Amazon EC2, this is the number of additional
   * instances to add to the Outpost. For Amazon EBS and Amazon S3, this is the total desired
   * end-state capacity of the Outpost.
   */
  quantity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteCapacitySchema: Schema<QuoteCapacity> = s.object<QuoteCapacity>(
  {
    quoteCapacityType: s.optional(s.lazy(() => quoteCapacityTypeSchema)),
    unit: s.optional(s.string()),
    quantity: s.optional(s.float64()),
    _keysMap: {
      quoteCapacityType: "QuoteCapacityType",
      unit: "Unit",
      quantity: "Quantity",
    },
  },
  { additionalProperties: s.json() },
);
