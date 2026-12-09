import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fiberOpticCableTypeSchema, type FiberOpticCableType } from "./fiber-optic-cable-type.js";
import {
  maximumSupportedWeightLbsSchema,
  type MaximumSupportedWeightLbs,
} from "./maximum-supported-weight-lbs.js";
import { opticalStandardSchema, type OpticalStandard } from "./optical-standard.js";
import { powerConnectorSchema, type PowerConnector } from "./power-connector.js";
import { powerDrawKvaSchema, type PowerDrawKva } from "./power-draw-kva.js";
import { powerFeedDropSchema, type PowerFeedDrop } from "./power-feed-drop.js";
import { powerPhaseSchema, type PowerPhase } from "./power-phase.js";
import { uplinkCountSchema, type UplinkCount } from "./uplink-count.js";
import { uplinkGbpsSchema, type UplinkGbps } from "./uplink-gbps.js";

export type RackPhysicalProperties = {
  /** The power draw available at the hardware placement position for the rack. */
  powerDrawKva?: PowerDrawKva;
  /** The power option that you can provide for hardware. */
  powerPhase?: PowerPhase;
  /** The power connector for the hardware. */
  powerConnector?: PowerConnector;
  /** The position of the power feed. */
  powerFeedDrop?: PowerFeedDrop;
  /** The uplink speed the rack supports for the connection to the Region. */
  uplinkGbps?: UplinkGbps;
  /** The number of uplinks each Outpost network device. */
  uplinkCount?: UplinkCount;
  /** The type of fiber used to attach the Outpost to the network. */
  fiberOpticCableType?: FiberOpticCableType;
  /**
   * The type of optical standard used to attach the Outpost to the network. This field is dependent
   * on uplink speed, fiber type, and distance to the upstream device. For more information about
   * networking requirements for racks, see Network in the Amazon Web Services Outposts User Guide.
   */
  opticalStandard?: OpticalStandard;
  /** The maximum rack weight that this site can support. NO_LIMIT is over 2000 lbs (907 kg). */
  maximumSupportedWeightLbs?: MaximumSupportedWeightLbs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rackPhysicalPropertiesSchema: Schema<RackPhysicalProperties> = s.object<RackPhysicalProperties>(
  {
    powerDrawKva: s.optional(s.lazy(() => powerDrawKvaSchema)),
    powerPhase: s.optional(s.lazy(() => powerPhaseSchema)),
    powerConnector: s.optional(s.lazy(() => powerConnectorSchema)),
    powerFeedDrop: s.optional(s.lazy(() => powerFeedDropSchema)),
    uplinkGbps: s.optional(s.lazy(() => uplinkGbpsSchema)),
    uplinkCount: s.optional(s.lazy(() => uplinkCountSchema)),
    fiberOpticCableType: s.optional(s.lazy(() => fiberOpticCableTypeSchema)),
    opticalStandard: s.optional(s.lazy(() => opticalStandardSchema)),
    maximumSupportedWeightLbs: s.optional(s.lazy(() => maximumSupportedWeightLbsSchema)),
    _keysMap: {
      powerDrawKva: "PowerDrawKva",
      powerPhase: "PowerPhase",
      powerConnector: "PowerConnector",
      powerFeedDrop: "PowerFeedDrop",
      uplinkGbps: "UplinkGbps",
      uplinkCount: "UplinkCount",
      fiberOpticCableType: "FiberOpticCableType",
      opticalStandard: "OpticalStandard",
      maximumSupportedWeightLbs: "MaximumSupportedWeightLbs",
    },
  },
  { additionalProperties: s.json() },
);
