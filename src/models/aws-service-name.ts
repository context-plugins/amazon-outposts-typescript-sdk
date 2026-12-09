import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services service name of the instance. */
export const AwsServiceName = {
  Aws: "AWS",
  Ec2: "EC2",
  Eks: "EKS",
  Elasticache: "ELASTICACHE",
  Elb: "ELB",
  Rds: "RDS",
  Route53: "ROUTE53",
} as const;
export type AwsServiceName = (typeof AwsServiceName)[keyof typeof AwsServiceName] | (string & {});

export const awsServiceNameSchema: EnumSchema<AwsServiceName> = s.enumOf<AwsServiceName>(AwsServiceName);
