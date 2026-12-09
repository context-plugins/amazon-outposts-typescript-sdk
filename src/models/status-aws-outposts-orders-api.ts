import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the order. PREPARING - Order is received and being prepared. IN_PROGRESS - Order is
 * either being built or shipped. To get more details, see the line item status. DELIVERED - Order
 * was delivered to the Outpost site. COMPLETED - Order is complete. CANCELLED - Order is cancelled.
 * ERROR - Customer should contact support. The following status are deprecated: RECEIVED, PENDING,
 * PROCESSING, INSTALLING, and FULFILLED.
 */
export const StatusAwsOutpostsOrdersApi = {
  Received: "RECEIVED",
  Pending: "PENDING",
  Processing: "PROCESSING",
  Installing: "INSTALLING",
  Fulfilled: "FULFILLED",
  Cancelled: "CANCELLED",
  Preparing: "PREPARING",
  InProgress: "IN_PROGRESS",
  Delivered: "DELIVERED",
  Completed: "COMPLETED",
  Error: "ERROR",
} as const;
export type StatusAwsOutpostsOrdersApi =
  | (typeof StatusAwsOutpostsOrdersApi)[keyof typeof StatusAwsOutpostsOrdersApi]
  | (string & {});

export const statusAwsOutpostsOrdersApiSchema: EnumSchema<StatusAwsOutpostsOrdersApi> =
  s.enumOf<StatusAwsOutpostsOrdersApi>(StatusAwsOutpostsOrdersApi);
