import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the endpoint. */
export const StatusAwsOutpostsS3OutpostsApi = {
  Pending: "Pending",
  Available: "Available",
  Deleting: "Deleting",
  CreateFailed: "Create_Failed",
  DeleteFailed: "Delete_Failed",
} as const;
export type StatusAwsOutpostsS3OutpostsApi =
  | (typeof StatusAwsOutpostsS3OutpostsApi)[keyof typeof StatusAwsOutpostsS3OutpostsApi]
  | (string & {});

export const statusAwsOutpostsS3OutpostsApiSchema: EnumSchema<StatusAwsOutpostsS3OutpostsApi> =
  s.enumOf<StatusAwsOutpostsS3OutpostsApi>(StatusAwsOutpostsS3OutpostsApi);
