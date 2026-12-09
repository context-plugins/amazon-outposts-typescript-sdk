import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assetInfoSchema, type AssetInfo } from "./asset-info.js";

export type ListAssetsOutput = {
  /** Information about the hardware assets. */
  assets?: AssetInfo[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssetsOutputSchema: Schema<ListAssetsOutput> = s.object<ListAssetsOutput>(
  {
    assets: s.optional(s.array(s.lazy(() => assetInfoSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      assets: "Assets",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
