import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of fiber that you will use to attach the Outpost to your network. */
export const FiberOpticCableTypeSitesRackPhysicalPropertiesRequest = {
  SingleMode: "SINGLE_MODE",
  MultiMode: "MULTI_MODE",
} as const;
export type FiberOpticCableTypeSitesRackPhysicalPropertiesRequest =
  | (typeof FiberOpticCableTypeSitesRackPhysicalPropertiesRequest)[keyof typeof FiberOpticCableTypeSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const fiberOpticCableTypeSitesRackPhysicalPropertiesRequestSchema: EnumSchema<FiberOpticCableTypeSitesRackPhysicalPropertiesRequest> =
  s.enumOf<FiberOpticCableTypeSitesRackPhysicalPropertiesRequest>(
    FiberOpticCableTypeSitesRackPhysicalPropertiesRequest,
  );
