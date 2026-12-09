import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkInterface = {
  /** The ID for the network interface. */
  networkInterfaceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    networkInterfaceId: s.optional(s.string()),
    _keysMap: {
      networkInterfaceId: "NetworkInterfaceId",
    },
  },
  { additionalProperties: s.json() },
);
