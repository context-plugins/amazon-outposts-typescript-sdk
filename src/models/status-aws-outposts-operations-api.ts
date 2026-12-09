import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the decommission request. */
export const StatusAwsOutpostsOperationsApi = {
  Skipped: "SKIPPED",
  Blocked: "BLOCKED",
  Requested: "REQUESTED",
} as const;
export type StatusAwsOutpostsOperationsApi =
  | (typeof StatusAwsOutpostsOperationsApi)[keyof typeof StatusAwsOutpostsOperationsApi]
  | (string & {});

export const statusAwsOutpostsOperationsApiSchema: EnumSchema<StatusAwsOutpostsOperationsApi> =
  s.enumOf<StatusAwsOutpostsOperationsApi>(StatusAwsOutpostsOperationsApi);
