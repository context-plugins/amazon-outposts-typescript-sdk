import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { catalogItemSchema, type CatalogItem } from "./catalog-item.js";

export type GetCatalogItemOutput = {
  catalogItem?: CatalogItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCatalogItemOutputSchema: Schema<GetCatalogItemOutput> = s.object<GetCatalogItemOutput>(
  {
    catalogItem: s.optional(s.lazy(() => catalogItemSchema)),
    _keysMap: {
      catalogItem: "CatalogItem",
    },
  },
  { additionalProperties: s.json() },
);
