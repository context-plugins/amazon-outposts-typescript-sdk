import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Service = {
  Aws: "AWS",
  Ec2: "EC2",
  Eks: "EKS",
  Elasticache: "ELASTICACHE",
  Elb: "ELB",
  Rds: "RDS",
  Route53: "ROUTE53",
} as const;
export type Service = (typeof Service)[keyof typeof Service] | (string & {});

export const serviceSchema: EnumSchema<Service> = s.enumOf<Service>(Service);
