import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2CapacitySchema, type Ec2Capacity } from "./ec2-capacity.js";
import {
  rackUnitHeightServerSpecificationDetailsSchema,
  type RackUnitHeightServerSpecificationDetails,
} from "./rack-unit-height-server-specification-details.js";

export type ServerSpecificationDetails = {
  /** The maximum power draw of the server in kVA. */
  serverPowerDrawKva?: number;
  /** The weight of the server in pounds. */
  serverWeightLbs?: number;
  /** The height of the server in inches. */
  serverHeightInches?: number;
  /** The width of the server in inches. */
  serverWidthInches?: number;
  /** The depth of the server in inches. */
  serverDepthInches?: number;
  /** The rack unit height of the server. HEIGHT_2U - 2 rack units. HEIGHT_1U - 1 rack unit. */
  rackUnitHeight?: RackUnitHeightServerSpecificationDetails;
  /** The Amazon EC2 capacities for the server. */
  ec2Capacities?: Ec2Capacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverSpecificationDetailsSchema: Schema<ServerSpecificationDetails> =
  s.object<ServerSpecificationDetails>(
    {
      serverPowerDrawKva: s.optional(s.float64()),
      serverWeightLbs: s.optional(s.float64()),
      serverHeightInches: s.optional(s.float64()),
      serverWidthInches: s.optional(s.float64()),
      serverDepthInches: s.optional(s.float64()),
      rackUnitHeight: s.optional(s.lazy(() => rackUnitHeightServerSpecificationDetailsSchema)),
      ec2Capacities: s.optional(s.array(s.lazy(() => ec2CapacitySchema))),
      _keysMap: {
        serverPowerDrawKva: "ServerPowerDrawKva",
        serverWeightLbs: "ServerWeightLbs",
        serverHeightInches: "ServerHeightInches",
        serverWidthInches: "ServerWidthInches",
        serverDepthInches: "ServerDepthInches",
        rackUnitHeight: "RackUnitHeight",
        ec2Capacities: "EC2Capacities",
      },
    },
    { additionalProperties: s.json() },
  );
