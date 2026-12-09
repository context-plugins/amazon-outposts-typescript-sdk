import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetLocationSchema, type AssetLocation } from "./asset-location.js";
import { assetTypeSchema, type AssetType } from "./asset-type.js";
import { computeAttributesSchema, type ComputeAttributes } from "./compute-attributes.js";

export type AssetInfo = {
  /**
   * The ID of the asset. An Outpost asset can be a single server within an Outposts rack or an
   * Outposts server configuration.
   */
  assetId?: string;
  /** The rack ID of the asset. */
  rackId?: string;
  /** The type of the asset. */
  assetType?: AssetType;
  computeAttributes?: ComputeAttributes;
  assetLocation?: AssetLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetInfoSchema: Schema<AssetInfo> = s.object<AssetInfo>(
  {
    assetId: s.optional(s.string()),
    rackId: s.optional(s.string()),
    assetType: s.optional(s.lazy(() => assetTypeSchema)),
    computeAttributes: s.optional(s.lazy(() => computeAttributesSchema)),
    assetLocation: s.optional(s.lazy(() => assetLocationSchema)),
    _keysMap: {
      assetId: "AssetId",
      rackId: "RackId",
      assetType: "AssetType",
      computeAttributes: "ComputeAttributes",
      assetLocation: "AssetLocation",
    },
  },
  { additionalProperties: s.json() },
);
