import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectionsRequest = {
  /** The serial number of the dongle. */
  deviceSerialNumber?: string;
  /** The ID of the Outpost server. */
  assetId: string;
  /** The public key of the client. */
  clientPublicKey: string;
  /** The device index of the network interface on the Outpost server. */
  networkInterfaceDeviceIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionsRequestSchema: Schema<ConnectionsRequest> = s.object<ConnectionsRequest>(
  {
    deviceSerialNumber: s.optional(s.string()),
    assetId: s.string(),
    clientPublicKey: s.string(),
    networkInterfaceDeviceIndex: s.int(),
    _keysMap: {
      deviceSerialNumber: "DeviceSerialNumber",
      assetId: "AssetId",
      clientPublicKey: "ClientPublicKey",
      networkInterfaceDeviceIndex: "NetworkInterfaceDeviceIndex",
    },
  },
  { additionalProperties: s.json() },
);
