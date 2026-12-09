import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the order. PREPARING - Order is received and is being prepared. IN_PROGRESS - Order
 * is either being built, shipped, or installed. For more information, see the LineItem status.
 * COMPLETED - Order is complete. CANCELLED - Order is cancelled. ERROR - Customer should contact
 * support. The following statuses are deprecated: RECEIVED, PENDING, PROCESSING, INSTALLING, and
 * FULFILLED.
 */
export const Status = {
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
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
