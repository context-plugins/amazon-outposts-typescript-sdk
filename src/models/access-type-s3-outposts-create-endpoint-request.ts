import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use
 * the Amazon Web Services VPC, choose Private. To use the endpoint with an on-premises network,
 * choose CustomerOwnedIp. If you choose CustomerOwnedIp, you must also provide the customer-owned
 * IP address pool (CoIP pool). Private is the default access type value.
 */
export const AccessTypeS3OutpostsCreateEndpointRequest = {
  Private: "Private",
  CustomerOwnedIp: "CustomerOwnedIp",
} as const;
export type AccessTypeS3OutpostsCreateEndpointRequest =
  | (typeof AccessTypeS3OutpostsCreateEndpointRequest)[keyof typeof AccessTypeS3OutpostsCreateEndpointRequest]
  | (string & {});

export const accessTypeS3OutpostsCreateEndpointRequestSchema: EnumSchema<AccessTypeS3OutpostsCreateEndpointRequest> =
  s.enumOf<AccessTypeS3OutpostsCreateEndpointRequest>(AccessTypeS3OutpostsCreateEndpointRequest);
