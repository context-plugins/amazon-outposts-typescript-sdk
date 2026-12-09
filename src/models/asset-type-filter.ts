import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AssetTypeFilter = {
  Compute: "COMPUTE",
  Storage: "STORAGE",
  Powershelf: "POWERSHELF",
  Switch: "SWITCH",
  Networking: "NETWORKING",
} as const;
export type AssetTypeFilter = (typeof AssetTypeFilter)[keyof typeof AssetTypeFilter] | (string & {});

export const assetTypeFilterSchema: EnumSchema<AssetTypeFilter> = s.enumOf<AssetTypeFilter>(AssetTypeFilter);
