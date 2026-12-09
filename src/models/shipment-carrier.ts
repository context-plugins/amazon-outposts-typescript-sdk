import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The carrier of the shipment. */
export const ShipmentCarrier = {
  Dhl: "DHL",
  Dbs: "DBS",
  Fedex: "FEDEX",
  Ups: "UPS",
  Expeditors: "EXPEDITORS",
} as const;
export type ShipmentCarrier = (typeof ShipmentCarrier)[keyof typeof ShipmentCarrier] | (string & {});

export const shipmentCarrierSchema: EnumSchema<ShipmentCarrier> = s.enumOf<ShipmentCarrier>(ShipmentCarrier);
