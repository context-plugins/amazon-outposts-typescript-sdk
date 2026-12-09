import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the asset. */
export const AssetType = {
  Compute: "COMPUTE",
  Storage: "STORAGE",
  Powershelf: "POWERSHELF",
  Switch: "SWITCH",
  Networking: "NETWORKING",
} as const;
export type AssetType = (typeof AssetType)[keyof typeof AssetType] | (string & {});

export const assetTypeSchema: EnumSchema<AssetType> = s.enumOf<AssetType>(AssetType);
