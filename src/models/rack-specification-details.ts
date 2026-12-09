import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ec2CapacitySchema, type Ec2Capacity } from "./ec2-capacity.js";
import { rackUnitHeightSchema, type RackUnitHeight } from "./rack-unit-height.js";
import { rackUseSchema, type RackUse } from "./rack-use.js";

export type RackSpecificationDetails = {
  /** The ID of the rack. */
  rackId?: string;
  /** The use of the rack. Valid values are COMPUTE and NETWORKING. */
  rackUse?: RackUse;
  /** The maximum power draw of the rack in kVA. */
  rackPowerDrawKva?: number;
  /** The weight of the rack in pounds. */
  rackWeightLbs?: number;
  /** The height of the rack in inches. */
  rackHeightInches?: number;
  /** The width of the rack in inches. */
  rackWidthInches?: number;
  /** The depth of the rack in inches. */
  rackDepthInches?: number;
  /**
   * The rack unit height. HEIGHT_42U - 42 rack units. HEIGHT_2U - 2 rack units. HEIGHT_1U - 1 rack
   * unit.
   */
  rackUnitHeight?: RackUnitHeight;
  /** The Amazon EC2 capacities for the rack. */
  ec2Capacities?: Ec2Capacity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rackSpecificationDetailsSchema: Schema<RackSpecificationDetails> =
  s.object<RackSpecificationDetails>(
    {
      rackId: s.optional(s.string()),
      rackUse: s.optional(s.lazy(() => rackUseSchema)),
      rackPowerDrawKva: s.optional(s.float64()),
      rackWeightLbs: s.optional(s.float64()),
      rackHeightInches: s.optional(s.float64()),
      rackWidthInches: s.optional(s.float64()),
      rackDepthInches: s.optional(s.float64()),
      rackUnitHeight: s.optional(s.lazy(() => rackUnitHeightSchema)),
      ec2Capacities: s.optional(s.array(s.lazy(() => ec2CapacitySchema))),
      _keysMap: {
        rackId: "RackId",
        rackUse: "RackUse",
        rackPowerDrawKva: "RackPowerDrawKva",
        rackWeightLbs: "RackWeightLbs",
        rackHeightInches: "RackHeightInches",
        rackWidthInches: "RackWidthInches",
        rackDepthInches: "RackDepthInches",
        rackUnitHeight: "RackUnitHeight",
        ec2Capacities: "EC2Capacities",
      },
    },
    { additionalProperties: s.json() },
  );
