import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The power draw, in kVA, available at the hardware placement position for the rack. */
export const PowerDrawKvaSitesRackPhysicalPropertiesRequest = {
  Power5Kva: "POWER_5_KVA",
  Power10Kva: "POWER_10_KVA",
  Power15Kva: "POWER_15_KVA",
  Power30Kva: "POWER_30_KVA",
} as const;
export type PowerDrawKvaSitesRackPhysicalPropertiesRequest =
  | (typeof PowerDrawKvaSitesRackPhysicalPropertiesRequest)[keyof typeof PowerDrawKvaSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const powerDrawKvaSitesRackPhysicalPropertiesRequestSchema: EnumSchema<PowerDrawKvaSitesRackPhysicalPropertiesRequest> =
  s.enumOf<PowerDrawKvaSitesRackPhysicalPropertiesRequest>(PowerDrawKvaSitesRackPhysicalPropertiesRequest);
