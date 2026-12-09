import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedReason = {
  /** The failure code, if any, for a create or delete endpoint operation. */
  errorCode?: string;
  /** Additional error details describing the endpoint failure and recommended action. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedReasonSchema: Schema<FailedReason> = s.object<FailedReason>(
  {
    errorCode: s.optional(s.string()),
    message: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
