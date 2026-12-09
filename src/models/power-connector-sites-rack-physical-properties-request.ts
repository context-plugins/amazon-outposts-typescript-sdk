import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The power connector that Amazon Web Services should plan to provide for connections to the
 * hardware. Note the correlation between PowerPhase and PowerConnector. Single-phase AC feed L6-30P
 * – (common in US); 30A; single phase IEC309 (blue) – P+N+E, 6hr; 32 A; single phase Three-phase AC
 * feed AH530P7W (red) – 3P+N+E, 7hr; 30A; three phase AH532P6W (red) – 3P+N+E, 6hr; 32A; three
 * phase CS8365C – (common in US); 3P+E, 50A; three phase
 */
export const PowerConnectorSitesRackPhysicalPropertiesRequest = {
  L630P: "L6_30P",
  Iec309: "IEC309",
  Ah530P7W: "AH530P7W",
  Ah532P6W: "AH532P6W",
  Cs8365C: "CS8365C",
} as const;
export type PowerConnectorSitesRackPhysicalPropertiesRequest =
  | (typeof PowerConnectorSitesRackPhysicalPropertiesRequest)[keyof typeof PowerConnectorSitesRackPhysicalPropertiesRequest]
  | (string & {});

export const powerConnectorSitesRackPhysicalPropertiesRequestSchema: EnumSchema<PowerConnectorSitesRackPhysicalPropertiesRequest> =
  s.enumOf<PowerConnectorSitesRackPhysicalPropertiesRequest>(
    PowerConnectorSitesRackPhysicalPropertiesRequest,
  );
