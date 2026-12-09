import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the ordering requirement. Valid values are PASS, FAIL, and EXEMPT. */
export const StatusAwsOutpostsQuotesApi = {
  Pass: "PASS",
  Fail: "FAIL",
  Exempt: "EXEMPT",
} as const;
export type StatusAwsOutpostsQuotesApi =
  | (typeof StatusAwsOutpostsQuotesApi)[keyof typeof StatusAwsOutpostsQuotesApi]
  | (string & {});

export const statusAwsOutpostsQuotesApiSchema: EnumSchema<StatusAwsOutpostsQuotesApi> =
  s.enumOf<StatusAwsOutpostsQuotesApi>(StatusAwsOutpostsQuotesApi);
