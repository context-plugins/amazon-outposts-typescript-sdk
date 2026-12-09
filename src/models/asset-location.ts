import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetLocation = {
  /** The position of an asset in a rack measured in rack units. */
  rackElevation?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetLocationSchema: Schema<AssetLocation> = s.object<AssetLocation>(
  {
    rackElevation: s.optional(s.float64()),
    _keysMap: {
      rackElevation: "RackElevation",
    },
  },
  { additionalProperties: s.json() },
);
