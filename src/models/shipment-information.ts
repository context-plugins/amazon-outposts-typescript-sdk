import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shipmentCarrierSchema, type ShipmentCarrier } from "./shipment-carrier.js";

export type ShipmentInformation = {
  /** The tracking number of the shipment. */
  shipmentTrackingNumber?: string;
  /** The carrier of the shipment. */
  shipmentCarrier?: ShipmentCarrier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shipmentInformationSchema: Schema<ShipmentInformation> = s.object<ShipmentInformation>(
  {
    shipmentTrackingNumber: s.optional(s.string()),
    shipmentCarrier: s.optional(s.lazy(() => shipmentCarrierSchema)),
    _keysMap: {
      shipmentTrackingNumber: "ShipmentTrackingNumber",
      shipmentCarrier: "ShipmentCarrier",
    },
  },
  { additionalProperties: s.json() },
);
