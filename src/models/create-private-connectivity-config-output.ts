import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateConnectivityConfigSchema,
  type PrivateConnectivityConfig,
} from "./private-connectivity-config.js";

export type CreatePrivateConnectivityConfigOutput = {
  privateConnectivityConfig?: PrivateConnectivityConfig;
  /** The ID of the Outpost. */
  outpostId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createPrivateConnectivityConfigOutputSchema: Schema<CreatePrivateConnectivityConfigOutput> =
  s.object<CreatePrivateConnectivityConfigOutput>(
    {
      privateConnectivityConfig: s.optional(s.lazy(() => privateConnectivityConfigSchema)),
      outpostId: s.optional(s.string()),
      _keysMap: {
        privateConnectivityConfig: "PrivateConnectivityConfig",
        outpostId: "OutpostId",
      },
    },
    { additionalProperties: s.json() },
  );
