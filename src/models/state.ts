import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state. ACTIVE - The asset is available and can provide capacity for new compute resources.
 * ISOLATED - The asset is undergoing maintenance and can't provide capacity for new compute
 * resources. Existing compute resources on the asset are not affected. RETIRING - The underlying
 * hardware for the asset is degraded. Capacity for new compute resources is reduced. Amazon Web
 * Services sends notifications for resources that must be stopped before the asset can be replaced.
 * INSTALLING - The asset is being installed and can't yet provide capacity for new compute
 * resources.
 */
export const State = {
  Active: "ACTIVE",
  Isolated: "ISOLATED",
  Retiring: "RETIRING",
  Installing: "INSTALLING",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
