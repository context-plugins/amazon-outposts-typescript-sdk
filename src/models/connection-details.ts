import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionDetails = {
  /** The public key of the client. */
  clientPublicKey?: string;
  /** The public key of the server. */
  serverPublicKey?: string;
  /** The endpoint for the server. */
  serverEndpoint?: string;
  /** The client tunnel address. */
  clientTunnelAddress?: string;
  /** The server tunnel address. */
  serverTunnelAddress?: string;
  /** The allowed IP addresses. */
  allowedIps?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionDetailsSchema: Schema<ConnectionDetails> = s.object<ConnectionDetails>(
  {
    clientPublicKey: s.optional(s.string()),
    serverPublicKey: s.optional(s.string()),
    serverEndpoint: s.optional(s.string()),
    clientTunnelAddress: s.optional(s.string()),
    serverTunnelAddress: s.optional(s.string()),
    allowedIps: s.optional(s.array(s.string())),
    _keysMap: {
      clientPublicKey: "ClientPublicKey",
      serverPublicKey: "ServerPublicKey",
      serverEndpoint: "ServerEndpoint",
      clientTunnelAddress: "ClientTunnelAddress",
      serverTunnelAddress: "ServerTunnelAddress",
      allowedIps: "AllowedIps",
    },
  },
  { additionalProperties: s.json() },
);
