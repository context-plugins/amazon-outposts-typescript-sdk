import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedStorageFilter = {
  Ebs: "EBS",
  S3: "S3",
} as const;
export type SupportedStorageFilter =
  | (typeof SupportedStorageFilter)[keyof typeof SupportedStorageFilter]
  | (string & {});

export const supportedStorageFilterSchema: EnumSchema<SupportedStorageFilter> =
  s.enumOf<SupportedStorageFilter>(SupportedStorageFilter);
