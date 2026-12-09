import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type S3OutpostsOutpost = {
  /** Specifies the unique Amazon Resource Name (ARN) for the outpost. */
  outpostArn?: string;
  /** Specifies the unique S3 on Outposts ARN for use with Resource Access Manager (RAM). */
  s3OutpostArn?: string;
  /** Specifies the unique identifier for the outpost. */
  outpostId?: string;
  /**
   * Returns the Amazon Web Services account ID of the outpost owner. Useful for comparing owned
   * versus shared outposts.
   */
  ownerId?: string;
  /** The Amazon S3 capacity of the outpost in bytes. */
  capacityInBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3OutpostsOutpostSchema: Schema<S3OutpostsOutpost> = s.object<S3OutpostsOutpost>(
  {
    outpostArn: s.optional(s.string()),
    s3OutpostArn: s.optional(s.string()),
    outpostId: s.optional(s.string()),
    ownerId: s.optional(s.string()),
    capacityInBytes: s.optional(s.int()),
    _keysMap: {
      outpostArn: "OutpostArn",
      s3OutpostArn: "S3OutpostArn",
      outpostId: "OutpostId",
      ownerId: "OwnerId",
      capacityInBytes: "CapacityInBytes",
    },
  },
  { additionalProperties: s.json() },
);
