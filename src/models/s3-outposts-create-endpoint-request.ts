import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accessTypeS3OutpostsCreateEndpointRequestSchema,
  type AccessTypeS3OutpostsCreateEndpointRequest,
} from "./access-type-s3-outposts-create-endpoint-request.js";

export type S3OutpostsCreateEndpointRequest = {
  /** The ID of the Outposts. */
  outpostId: string;
  /**
   * The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that
   * has Amazon S3 on Outposts provisioned.
   */
  subnetId: string;
  /** The ID of the security group to use with the endpoint. */
  securityGroupId: string;
  /**
   * The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use
   * the Amazon Web Services VPC, choose Private. To use the endpoint with an on-premises network,
   * choose CustomerOwnedIp. If you choose CustomerOwnedIp, you must also provide the customer-owned
   * IP address pool (CoIP pool). Private is the default access type value.
   */
  accessType?: AccessTypeS3OutpostsCreateEndpointRequest;
  /**
   * The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are
   * allocated from this pool for the endpoint.
   */
  customerOwnedIpv4Pool?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3OutpostsCreateEndpointRequestSchema: Schema<S3OutpostsCreateEndpointRequest> =
  s.object<S3OutpostsCreateEndpointRequest>(
    {
      outpostId: s.string(),
      subnetId: s.string(),
      securityGroupId: s.string(),
      accessType: s.optional(s.lazy(() => accessTypeS3OutpostsCreateEndpointRequestSchema)),
      customerOwnedIpv4Pool: s.optional(s.string()),
      _keysMap: {
        outpostId: "OutpostId",
        subnetId: "SubnetId",
        securityGroupId: "SecurityGroupId",
        accessType: "AccessType",
        customerOwnedIpv4Pool: "CustomerOwnedIpv4Pool",
      },
    },
    { additionalProperties: s.json() },
  );
