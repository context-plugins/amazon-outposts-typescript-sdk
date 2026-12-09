import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of optical standard that you will use to attach the Outpost to your network. This field
 * is dependent on uplink speed, fiber type, and distance to the upstream device. For more
 * information about networking requirements for racks, see Network in the Amazon Web Services
 * Outposts User Guide. OPTIC_10GBASE_SR: 10GBASE-SR OPTIC_10GBASE_IR: 10GBASE-IR OPTIC_10GBASE_LR:
 * 10GBASE-LR OPTIC_40GBASE_SR: 40GBASE-SR OPTIC_40GBASE_ESR: 40GBASE-ESR OPTIC_40GBASE_IR4_LR4L:
 * 40GBASE-IR (LR4L) OPTIC_40GBASE_LR4: 40GBASE-LR4 OPTIC_100GBASE_SR4: 100GBASE-SR4
 * OPTIC_100GBASE_CWDM4: 100GBASE-CWDM4 OPTIC_100GBA
 */
export const OpticalStandardSitesRackPhysicalPropertiesRequest = {
  Optic10GbaseSr: "OPTIC_10GBASE_SR",
  Optic10GbaseIr: "OPTIC_10GBASE_IR",
  Optic10GbaseLr: "OPTIC_10GBASE_LR",
  Optic40GbaseSr: "OPTIC_40GBASE_SR",
  Optic40GbaseEsr: "OPTIC_40GBASE_ESR",
  Optic40GbaseIr4Lr4L: "OPTIC_40GBASE_IR4_LR4L",
  Optic40GbaseLr4: "OPTIC_40GBASE_LR4",
  Optic100GbaseSr4: "OPTIC_100GBASE_SR4",
  Optic100GbaseCwdm4: "OPTIC_100GBASE_CWDM4",
  Optic100GbaseLr4: "OPTIC_100GBASE_LR4",
  Optic100GPsm4Msa: "OPTIC_100G_PSM4_MSA",
  Optic1000BaseLx: "OPTIC_1000BASE_LX",
  Optic1000BaseSx: "OPTIC_1000BASE_SX",
} as const;
export type OpticalStandardSitesRackPhysicalPropertiesRequest =
  | (typeof OpticalStandardSitesRackPhysicalPropertiesRequest)[keyof typeof OpticalStandardSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const opticalStandardSitesRackPhysicalPropertiesRequestSchema: EnumSchema<OpticalStandardSitesRackPhysicalPropertiesRequest> =
  s.enumOf<OpticalStandardSitesRackPhysicalPropertiesRequest>(
    OpticalStandardSitesRackPhysicalPropertiesRequest,
  );
