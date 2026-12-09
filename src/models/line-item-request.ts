import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineItemRequest = {
  /** The ID of the catalog item. */
  catalogItemId?: string;
  /** The quantity of a line item request. */
  quantity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineItemRequestSchema: Schema<LineItemRequest> = s.object<LineItemRequest>(
  {
    catalogItemId: s.optional(s.string()),
    quantity: s.optional(s.int()),
    _keysMap: {
      catalogItemId: "CatalogItemId",
      quantity: "Quantity",
    },
  },
  { additionalProperties: s.json() },
);
