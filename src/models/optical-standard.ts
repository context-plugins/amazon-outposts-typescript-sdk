import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of optical standard used to attach the Outpost to the network. This field is dependent
 * on uplink speed, fiber type, and distance to the upstream device. For more information about
 * networking requirements for racks, see Network in the Amazon Web Services Outposts User Guide.
 */
export const OpticalStandard = {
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
export type OpticalStandard = (typeof OpticalStandard)[keyof typeof OpticalStandard] | (string & {});

export const opticalStandardSchema: EnumSchema<OpticalStandard> = s.enumOf<OpticalStandard>(OpticalStandard);
