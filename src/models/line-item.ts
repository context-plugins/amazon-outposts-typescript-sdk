import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  lineItemAssetInformationSchema,
  type LineItemAssetInformation,
} from "./line-item-asset-information.js";
import { shipmentInformationSchema, type ShipmentInformation } from "./shipment-information.js";
import { statusLineItemSchema, type StatusLineItem } from "./status-line-item.js";

export type LineItem = {
  /** The ID of the catalog item. */
  catalogItemId?: string;
  /** The ID of the line item. */
  lineItemId?: string;
  /** The quantity of the line item. */
  quantity?: number;
  /** The status of the line item. */
  status?: StatusLineItem;
  shipmentInformation?: ShipmentInformation;
  /** Information about assets. */
  assetInformationList?: LineItemAssetInformation[];
  /** The ID of the previous line item. */
  previousLineItemId?: string;
  /** The ID of the previous order. */
  previousOrderId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineItemSchema: Schema<LineItem> = s.object<LineItem>(
  {
    catalogItemId: s.optional(s.string()),
    lineItemId: s.optional(s.string()),
    quantity: s.optional(s.int()),
    status: s.optional(s.lazy(() => statusLineItemSchema)),
    shipmentInformation: s.optional(s.lazy(() => shipmentInformationSchema)),
    assetInformationList: s.optional(s.array(s.lazy(() => lineItemAssetInformationSchema))),
    previousLineItemId: s.optional(s.string()),
    previousOrderId: s.optional(s.string()),
    _keysMap: {
      catalogItemId: "CatalogItemId",
      lineItemId: "LineItemId",
      quantity: "Quantity",
      status: "Status",
      shipmentInformation: "ShipmentInformation",
      assetInformationList: "AssetInformationList",
      previousLineItemId: "PreviousLineItemId",
      previousOrderId: "PreviousOrderId",
    },
  },
  { additionalProperties: s.json() },
);
