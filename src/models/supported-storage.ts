import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SupportedStorage = {
  Ebs: "EBS",
  S3: "S3",
} as const;
export type SupportedStorage = (typeof SupportedStorage)[keyof typeof SupportedStorage] | (string & {});

export const supportedStorageSchema: EnumSchema<SupportedStorage> =
  s.enumOf<SupportedStorage>(SupportedStorage);
