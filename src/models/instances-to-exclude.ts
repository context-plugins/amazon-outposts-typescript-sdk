import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serviceSchema, type Service } from "./service.js";

export type InstancesToExclude = {
  /** List of user-specified instances that must not be stopped. */
  instances?: string[];
  /** IDs of the accounts that own each instance that must not be stopped. */
  accountIds?: string[];
  /**
   * Names of the services that own each instance that must not be stopped in order to free up the
   * capacity needed to run the capacity task.
   */
  services?: Service[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instancesToExcludeSchema: Schema<InstancesToExclude> = s.object<InstancesToExclude>(
  {
    instances: s.optional(s.array(s.string())),
    accountIds: s.optional(s.array(s.string())),
    services: s.optional(s.array(s.lazy(() => serviceSchema))),
    _keysMap: {
      instances: "Instances",
      accountIds: "AccountIds",
      services: "Services",
    },
  },
  { additionalProperties: s.json() },
);
