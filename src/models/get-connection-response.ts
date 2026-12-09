import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionDetailsSchema, type ConnectionDetails } from "./connection-details.js";

export type GetConnectionResponse = {
  /** The ID of the connection. */
  connectionId?: string;
  connectionDetails?: ConnectionDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getConnectionResponseSchema: Schema<GetConnectionResponse> = s.object<GetConnectionResponse>(
  {
    connectionId: s.optional(s.string()),
    connectionDetails: s.optional(s.lazy(() => connectionDetailsSchema)),
    _keysMap: {
      connectionId: "ConnectionId",
      connectionDetails: "ConnectionDetails",
    },
  },
  { additionalProperties: s.json() },
);
