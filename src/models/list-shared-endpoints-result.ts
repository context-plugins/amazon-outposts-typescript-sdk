import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type ListSharedEndpointsResult = {
  /**
   * The list of endpoints associated with the specified Outpost that have been shared by Amazon Web
   * Services Resource Access Manager (RAM).
   */
  endpoints?: Endpoint[];
  /**
   * If the number of endpoints associated with the specified Outpost exceeds MaxResults, you can
   * include this value in subsequent calls to this operation to retrieve more results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSharedEndpointsResultSchema: Schema<ListSharedEndpointsResult> =
  s.object<ListSharedEndpointsResult>(
    {
      endpoints: s.optional(s.array(s.lazy(() => endpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        endpoints: "Endpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
