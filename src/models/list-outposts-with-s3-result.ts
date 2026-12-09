import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { s3OutpostsOutpostSchema, type S3OutpostsOutpost } from "./s3-outposts-outpost.js";

export type ListOutpostsWithS3Result = {
  /**
   * Returns the list of Outposts that have the following characteristics: outposts that have S3
   * provisioned outposts that are Active (not pending any provisioning nor decommissioned) outposts
   * to which the the calling Amazon Web Services account has access
   */
  outposts?: S3OutpostsOutpost[];
  /**
   * Returns a token that you can use to call ListOutpostsWithS3 again and receive additional
   * results, if there are any.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOutpostsWithS3ResultSchema: Schema<ListOutpostsWithS3Result> =
  s.object<ListOutpostsWithS3Result>(
    {
      outposts: s.optional(s.array(s.lazy(() => s3OutpostsOutpostSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        outposts: "Outposts",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
