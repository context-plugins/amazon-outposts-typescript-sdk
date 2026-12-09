import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcInformation = {
  /** The ID of the VPC used for private connectivity. */
  vpcId?: string;
  /**
   * The IDs of the subnets associated with the VPC endpoint. Currently, only one subnet is
   * supported.
   */
  subnetIds?: string[];
  /**
   * The ID of the interface VPC endpoint for the Amazon Web Services Outposts service. When
   * specified, the endpoint must be in the available state and the specified subnets must be
   * associated with it.
   */
  vpcEndpointId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcInformationSchema: Schema<VpcInformation> = s.object<VpcInformation>(
  {
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    vpcEndpointId: s.optional(s.string()),
    _keysMap: {
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
      vpcEndpointId: "VpcEndpointId",
    },
  },
  { additionalProperties: s.json() },
);
