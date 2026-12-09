import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fiberOpticCableTypeSitesRackPhysicalPropertiesRequestSchema,
  type FiberOpticCableTypeSitesRackPhysicalPropertiesRequest,
} from "./fiber-optic-cable-type-sites-rack-physical-properties-request.js";
import {
  maximumSupportedWeightLbsSitesRackPhysicalPropertiesRequestSchema,
  type MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest,
} from "./maximum-supported-weight-lbs-sites-rack-physical-properties-request.js";
import {
  opticalStandardSitesRackPhysicalPropertiesRequestSchema,
  type OpticalStandardSitesRackPhysicalPropertiesRequest,
} from "./optical-standard-sites-rack-physical-properties-request.js";
import {
  powerConnectorSitesRackPhysicalPropertiesRequestSchema,
  type PowerConnectorSitesRackPhysicalPropertiesRequest,
} from "./power-connector-sites-rack-physical-properties-request.js";
import {
  powerDrawKvaSitesRackPhysicalPropertiesRequestSchema,
  type PowerDrawKvaSitesRackPhysicalPropertiesRequest,
} from "./power-draw-kva-sites-rack-physical-properties-request.js";
import {
  powerFeedDropSitesRackPhysicalPropertiesRequestSchema,
  type PowerFeedDropSitesRackPhysicalPropertiesRequest,
} from "./power-feed-drop-sites-rack-physical-properties-request.js";
import {
  powerPhaseSitesRackPhysicalPropertiesRequestSchema,
  type PowerPhaseSitesRackPhysicalPropertiesRequest,
} from "./power-phase-sites-rack-physical-properties-request.js";
import {
  uplinkCountSitesRackPhysicalPropertiesRequestSchema,
  type UplinkCountSitesRackPhysicalPropertiesRequest,
} from "./uplink-count-sites-rack-physical-properties-request.js";
import {
  uplinkGbpsSitesRackPhysicalPropertiesRequestSchema,
  type UplinkGbpsSitesRackPhysicalPropertiesRequest,
} from "./uplink-gbps-sites-rack-physical-properties-request.js";

export type SitesRackPhysicalPropertiesRequest = {
  /** The power draw, in kVA, available at the hardware placement position for the rack. */
  powerDrawKva?: PowerDrawKvaSitesRackPhysicalPropertiesRequest;
  /**
   * The power option that you can provide for hardware. Single-phase AC feed: 200 V to 277 V, 50 Hz
   * or 60 Hz Three-phase AC feed: 346 V to 480 V, 50 Hz or 60 Hz
   */
  powerPhase?: PowerPhaseSitesRackPhysicalPropertiesRequest;
  /**
   * The power connector that Amazon Web Services should plan to provide for connections to the
   * hardware. Note the correlation between PowerPhase and PowerConnector. Single-phase AC feed
   * L6-30P – (common in US); 30A; single phase IEC309 (blue) – P+N+E, 6hr; 32 A; single phase
   * Three-phase AC feed AH530P7W (red) – 3P+N+E, 7hr; 30A; three phase AH532P6W (red) – 3P+N+E,
   * 6hr; 32A; three phase CS8365C – (common in US); 3P+E, 50A; three phase
   */
  powerConnector?: PowerConnectorSitesRackPhysicalPropertiesRequest;
  /** Indicates whether the power feed comes above or below the rack. */
  powerFeedDrop?: PowerFeedDropSitesRackPhysicalPropertiesRequest;
  /** The uplink speed the rack should support for the connection to the Region. */
  uplinkGbps?: UplinkGbpsSitesRackPhysicalPropertiesRequest;
  /**
   * Racks come with two Outpost network devices. Depending on the supported uplink speed at the
   * site, the Outpost network devices provide a variable number of uplinks. Specify the number of
   * uplinks for each Outpost network device that you intend to use to connect the rack to your
   * network. Note the correlation between UplinkGbps and UplinkCount. 1Gbps - Uplinks available: 1,
   * 2, 4, 6, 8 10Gbps - Uplinks available: 1, 2, 4, 8, 12, 16 40 and 100 Gbps- Uplinks available:
   * 1, 2, 4
   */
  uplinkCount?: UplinkCountSitesRackPhysicalPropertiesRequest;
  /** The type of fiber that you will use to attach the Outpost to your network. */
  fiberOpticCableType?: FiberOpticCableTypeSitesRackPhysicalPropertiesRequest;
  /**
   * The type of optical standard that you will use to attach the Outpost to your network. This
   * field is dependent on uplink speed, fiber type, and distance to the upstream device. For more
   * information about networking requirements for racks, see Network in the Amazon Web Services
   * Outposts User Guide. OPTIC_10GBASE_SR: 10GBASE-SR OPTIC_10GBASE_IR: 10GBASE-IR
   * OPTIC_10GBASE_LR: 10GBASE-LR OPTIC_40GBASE_SR: 40GBASE-SR OPTIC_40GBASE_ESR: 40GBASE-ESR
   * OPTIC_40GBASE_IR4_LR4L: 40GBASE-IR (LR4L) OPTIC_40GBASE_LR4: 40GBASE-LR4 OPTIC_100GBASE_SR4:
   * 100GBASE-SR4 OPTIC_100GBASE_CWDM4: 100GBASE-CWDM4 OPTIC_100GBA
   */
  opticalStandard?: OpticalStandardSitesRackPhysicalPropertiesRequest;
  /** The maximum rack weight that this site can support. NO_LIMIT is over 2000lbs. */
  maximumSupportedWeightLbs?: MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sitesRackPhysicalPropertiesRequestSchema: Schema<SitesRackPhysicalPropertiesRequest> =
  s.object<SitesRackPhysicalPropertiesRequest>(
    {
      powerDrawKva: s.optional(s.lazy(() => powerDrawKvaSitesRackPhysicalPropertiesRequestSchema)),
      powerPhase: s.optional(s.lazy(() => powerPhaseSitesRackPhysicalPropertiesRequestSchema)),
      powerConnector: s.optional(s.lazy(() => powerConnectorSitesRackPhysicalPropertiesRequestSchema)),
      powerFeedDrop: s.optional(s.lazy(() => powerFeedDropSitesRackPhysicalPropertiesRequestSchema)),
      uplinkGbps: s.optional(s.lazy(() => uplinkGbpsSitesRackPhysicalPropertiesRequestSchema)),
      uplinkCount: s.optional(s.lazy(() => uplinkCountSitesRackPhysicalPropertiesRequestSchema)),
      fiberOpticCableType: s.optional(
        s.lazy(() => fiberOpticCableTypeSitesRackPhysicalPropertiesRequestSchema),
      ),
      opticalStandard: s.optional(s.lazy(() => opticalStandardSitesRackPhysicalPropertiesRequestSchema)),
      maximumSupportedWeightLbs: s.optional(
        s.lazy(() => maximumSupportedWeightLbsSitesRackPhysicalPropertiesRequestSchema),
      ),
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
