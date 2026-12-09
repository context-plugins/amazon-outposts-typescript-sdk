import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of failure. */
export const Type = {
  UnsupportedCapacityConfiguration: "UNSUPPORTED_CAPACITY_CONFIGURATION",
  UnexpectedAssetState: "UNEXPECTED_ASSET_STATE",
  BlockingInstancesNotEvacuated: "BLOCKING_INSTANCES_NOT_EVACUATED",
  InternalServerError: "INTERNAL_SERVER_ERROR",
  ResourceNotFound: "RESOURCE_NOT_FOUND",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
