import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formFactorSchema, type FormFactor } from "./form-factor.js";
import { outpostGenerationSchema, type OutpostGeneration } from "./outpost-generation.js";

export type FormFactorConfig = {
  /**
   * The form factor. Valid values are RACK for rack-based Outposts and SERVER for server-based
   * Outposts.
   */
  formFactor?: FormFactor;
  /**
   * The Outpost generation. Valid values are GENERATION_1 for first-generation rack deployments and
   * GENERATION_2 for second-generation rack deployments. This value is not set for server form
   * factors.
   */
  outpostGeneration?: OutpostGeneration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formFactorConfigSchema: Schema<FormFactorConfig> = s.object<FormFactorConfig>(
  {
    formFactor: s.optional(s.lazy(() => formFactorSchema)),
    outpostGeneration: s.optional(s.lazy(() => outpostGenerationSchema)),
    _keysMap: {
      formFactor: "FormFactor",
      outpostGeneration: "OutpostGeneration",
    },
  },
  { additionalProperties: s.json() },
);
