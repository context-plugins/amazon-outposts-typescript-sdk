import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpcInformationSchema, type VpcInformation } from "./vpc-information.js";

export type OutpostsPrivateConnectivityRequest = {
  /**
   * Information about the VPC used for private connectivity, including the VPC, its subnets, and an
   * associated VPC endpoint. You can specify at most one entry.
   */
  vpcInformationList: VpcInformation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outpostsPrivateConnectivityRequestSchema: Schema<OutpostsPrivateConnectivityRequest> =
  s.object<OutpostsPrivateConnectivityRequest>(
    {
      vpcInformationList: s.array(s.lazy(() => vpcInformationSchema)),
      _keysMap: {
        vpcInformationList: "VpcInformationList",
      },
    },
    { additionalProperties: s.json() },
  );
