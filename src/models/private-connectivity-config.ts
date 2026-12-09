import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateConnectivityStatusSchema,
  type PrivateConnectivityStatus,
} from "./private-connectivity-status.js";
import { vpcInformationSchema, type VpcInformation } from "./vpc-information.js";

export type PrivateConnectivityConfig = {
  /**
   * The Amazon Resource Name (ARN) of the service-linked role that Amazon Web Services Outposts
   * creates and uses to provision and attach the network interfaces for private connectivity in
   * your VPC. The role's permissions are scoped to the specific Outpost and VPC.
   */
  roleArn?: string;
  /** The status of private connectivity for the Outpost. Valid values are ENABLED and DISABLED. */
  privateConnectivityStatus?: PrivateConnectivityStatus;
  /** Information about the VPC used for private connectivity. */
  vpcInformationList?: VpcInformation[];
  /**
   * The Amazon Resource Name (ARN) of the provisioning role in your account that Amazon Web
   * Services Outposts uses to establish the service link connection during Outpost installation.
   * This field is present only when VPC endpoint-based provisioning is configured.
   */
  provisioningRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateConnectivityConfigSchema: Schema<PrivateConnectivityConfig> =
  s.object<PrivateConnectivityConfig>(
    {
      roleArn: s.optional(s.string()),
      privateConnectivityStatus: s.optional(s.lazy(() => privateConnectivityStatusSchema)),
      vpcInformationList: s.optional(s.array(s.lazy(() => vpcInformationSchema))),
      provisioningRoleArn: s.optional(s.string()),
      _keysMap: {
        roleArn: "RoleArn",
        privateConnectivityStatus: "PrivateConnectivityStatus",
        vpcInformationList: "VpcInformationList",
        provisioningRoleArn: "ProvisioningRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
