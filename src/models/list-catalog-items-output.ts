import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { catalogItemSchema, type CatalogItem } from "./catalog-item.js";

export type ListCatalogItemsOutput = {
  /** Information about the catalog items. */
  catalogItems?: CatalogItem[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCatalogItemsOutputSchema: Schema<ListCatalogItemsOutput> = s.object<ListCatalogItemsOutput>(
  {
    catalogItems: s.optional(s.array(s.lazy(() => catalogItemSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      catalogItems: "CatalogItems",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
