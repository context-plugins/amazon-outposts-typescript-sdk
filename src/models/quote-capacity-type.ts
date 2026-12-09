import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of capacity. Valid values are EC2, EBS, and S3. */
export const QuoteCapacityType = {
  Ec2: "EC2",
  Ebs: "EBS",
  S3: "S3",
} as const;
export type QuoteCapacityType = (typeof QuoteCapacityType)[keyof typeof QuoteCapacityType] | (string & {});

export const quoteCapacityTypeSchema: EnumSchema<QuoteCapacityType> =
  s.enumOf<QuoteCapacityType>(QuoteCapacityType);
