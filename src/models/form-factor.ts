import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The form factor. Valid values are RACK for rack-based Outposts and SERVER for server-based
 * Outposts.
 */
export const FormFactor = {
  Rack: "RACK",
  Server: "SERVER",
} as const;
export type FormFactor = (typeof FormFactor)[keyof typeof FormFactor] | (string & {});

export const formFactorSchema: EnumSchema<FormFactor> = s.enumOf<FormFactor>(FormFactor);
