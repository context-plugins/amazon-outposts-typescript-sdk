import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineItemAssetInformation = {
  /**
   * The ID of the asset. An Outpost asset can be a single server within an Outposts rack or an
   * Outposts server configuration.
   */
  assetId?: string;
  /** The MAC addresses of the asset. */
  macAddressList?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineItemAssetInformationSchema: Schema<LineItemAssetInformation> =
  s.object<LineItemAssetInformation>(
    {
      assetId: s.optional(s.string()),
      macAddressList: s.optional(s.array(s.string())),
      _keysMap: {
        assetId: "AssetId",
        macAddressList: "MacAddressList",
      },
    },
    { additionalProperties: s.json() },
  );
