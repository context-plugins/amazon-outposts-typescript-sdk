import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon Web Services service name that owns the specified blocking instance. */
export const AwsServiceNameBlockingInstance = {
  Aws: "AWS",
  Ec2: "EC2",
  Eks: "EKS",
  Elasticache: "ELASTICACHE",
  Elb: "ELB",
  Rds: "RDS",
  Route53: "ROUTE53",
} as const;
export type AwsServiceNameBlockingInstance =
  | (typeof AwsServiceNameBlockingInstance)[keyof typeof AwsServiceNameBlockingInstance]
  | (string & {});

export const awsServiceNameBlockingInstanceSchema: EnumSchema<AwsServiceNameBlockingInstance> =
  s.enumOf<AwsServiceNameBlockingInstance>(AwsServiceNameBlockingInstance);
