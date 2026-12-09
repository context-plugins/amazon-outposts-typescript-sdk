import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceTypeSchema, type ResourceType } from "./resource-type.js";

export type ConflictExceptionError = {
  message?: string;
  /** The ID of the resource causing the conflict. */
  resourceId?: string;
  /** The type of the resource causing the conflict. */
  resourceType?: ResourceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionErrorSchema: Schema<ConflictExceptionError> = s.object<ConflictExceptionError>(
  {
    message: s.optional(s.string()),
    resourceId: s.optional(s.string()),
    resourceType: s.optional(s.lazy(() => resourceTypeSchema)),
    _keysMap: {
      message: "Message",
      resourceId: "ResourceId",
      resourceType: "ResourceType",
    },
  },
  { additionalProperties: s.json() },
);
