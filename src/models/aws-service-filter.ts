import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AwsServiceFilter = {
  Aws: "AWS",
  Ec2: "EC2",
  Eks: "EKS",
  Elasticache: "ELASTICACHE",
  Elb: "ELB",
  Rds: "RDS",
  Route53: "ROUTE53",
} as const;
export type AwsServiceFilter = (typeof AwsServiceFilter)[keyof typeof AwsServiceFilter] | (string & {});

export const awsServiceFilterSchema: EnumSchema<AwsServiceFilter> =
  s.enumOf<AwsServiceFilter>(AwsServiceFilter);
