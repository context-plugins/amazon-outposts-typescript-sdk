import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  privateConnectivityConfigSchema,
  type PrivateConnectivityConfig,
} from "./private-connectivity-config.js";

export type GetPrivateConnectivityConfigOutput = {
  privateConnectivityConfig?: PrivateConnectivityConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getPrivateConnectivityConfigOutputSchema: Schema<GetPrivateConnectivityConfigOutput> =
  s.object<GetPrivateConnectivityConfigOutput>(
    {
      privateConnectivityConfig: s.optional(s.lazy(() => privateConnectivityConfigSchema)),
      _keysMap: {
        privateConnectivityConfig: "PrivateConnectivityConfig",
      },
    },
    { additionalProperties: s.json() },
  );
