import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartConnectionResponse = {
  /** The ID of the connection. */
  connectionId?: string;
  /** The underlay IP address. */
  underlayIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startConnectionResponseSchema: Schema<StartConnectionResponse> =
  s.object<StartConnectionResponse>(
    {
      connectionId: s.optional(s.string()),
      underlayIpAddress: s.optional(s.string()),
      _keysMap: {
        connectionId: "ConnectionId",
        underlayIpAddress: "UnderlayIpAddress",
      },
    },
    { additionalProperties: s.json() },
  );
