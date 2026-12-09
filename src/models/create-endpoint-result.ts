import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateEndpointResult = {
  /** The Amazon Resource Name (ARN) of the endpoint. */
  endpointArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEndpointResultSchema: Schema<CreateEndpointResult> = s.object<CreateEndpointResult>(
  {
    endpointArn: s.optional(s.string()),
    _keysMap: {
      endpointArn: "EndpointArn",
    },
  },
  { additionalProperties: s.json() },
);
