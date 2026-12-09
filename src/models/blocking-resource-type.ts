import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BlockingResourceType = {
  Ec2Instance: "EC2_INSTANCE",
  OutpostRamShare: "OUTPOST_RAM_SHARE",
  LgwRoutingDomain: "LGW_ROUTING_DOMAIN",
  LgwRouteTable: "LGW_ROUTE_TABLE",
  LgwVirtualInterfaceGroup: "LGW_VIRTUAL_INTERFACE_GROUP",
  OutpostOrderCancellable: "OUTPOST_ORDER_CANCELLABLE",
  OutpostOrderInterventionRequired: "OUTPOST_ORDER_INTERVENTION_REQUIRED",
} as const;
export type BlockingResourceType =
  | (typeof BlockingResourceType)[keyof typeof BlockingResourceType]
  | (string & {});

export const blockingResourceTypeSchema: EnumSchema<BlockingResourceType> =
  s.enumOf<BlockingResourceType>(BlockingResourceType);
