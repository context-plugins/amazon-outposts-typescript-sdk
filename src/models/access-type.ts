import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of connectivity used to access the Amazon S3 on Outposts endpoint. */
export const AccessType = {
  Private: "Private",
  CustomerOwnedIp: "CustomerOwnedIp",
} as const;
export type AccessType = (typeof AccessType)[keyof typeof AccessType] | (string & {});

export const accessTypeSchema: EnumSchema<AccessType> = s.enumOf<AccessType>(AccessType);
