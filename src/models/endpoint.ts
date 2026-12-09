import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessTypeSchema, type AccessType } from "./access-type.js";
import { failedReasonSchema, type FailedReason } from "./failed-reason.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import {
  statusAwsOutpostsS3OutpostsApiSchema,
  type StatusAwsOutpostsS3OutpostsApi,
} from "./status-aws-outposts-s3-outposts-api.js";

export type Endpoint = {
  /** The Amazon Resource Name (ARN) of the endpoint. */
  endpointArn?: string;
  /** The ID of the Outposts. */
  outpostsId?: string;
  /** The VPC CIDR committed by this endpoint. */
  cidrBlock?: string;
  /** The status of the endpoint. */
  status?: StatusAwsOutpostsS3OutpostsApi;
  /** The time the endpoint was created. */
  creationTime?: Date;
  /** The network interface of the endpoint. */
  networkInterfaces?: NetworkInterface[];
  /** The ID of the VPC used for the endpoint. */
  vpcId?: string;
  /** The ID of the subnet used for the endpoint. */
  subnetId?: string;
  /** The ID of the security group used for the endpoint. */
  securityGroupId?: string;
  /** The type of connectivity used to access the Amazon S3 on Outposts endpoint. */
  accessType?: AccessType;
  /** The ID of the customer-owned IPv4 address pool used for the endpoint. */
  customerOwnedIpv4Pool?: string;
  failedReason?: FailedReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    endpointArn: s.optional(s.string()),
    outpostsId: s.optional(s.string()),
    cidrBlock: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsOutpostsS3OutpostsApiSchema)),
    creationTime: s.optional(s.dateTime()),
    networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    securityGroupId: s.optional(s.string()),
    accessType: s.optional(s.lazy(() => accessTypeSchema)),
    customerOwnedIpv4Pool: s.optional(s.string()),
    failedReason: s.optional(s.lazy(() => failedReasonSchema)),
    _keysMap: {
      endpointArn: "EndpointArn",
      outpostsId: "OutpostsId",
      cidrBlock: "CidrBlock",
      status: "Status",
      creationTime: "CreationTime",
      networkInterfaces: "NetworkInterfaces",
      vpcId: "VpcId",
      subnetId: "SubnetId",
      securityGroupId: "SecurityGroupId",
      accessType: "AccessType",
      customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      failedReason: "FailedReason",
    },
  },
  { additionalProperties: s.json() },
);
