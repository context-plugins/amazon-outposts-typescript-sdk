import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of subscription which can be one of the following: INACTIVE - Subscription requests
 * that are inactive. ACTIVE - Subscription requests that are in progress and have an end date in
 * the future. PENDING - Subscription has been created but billing has not yet commenced because the
 * subscription begin date has not been reached. CANCELLED - Subscription requests that are
 * cancelled.
 */
export const SubscriptionStatus = {
  Active: "ACTIVE",
  Pending: "PENDING",
  Inactive: "INACTIVE",
  Cancelled: "CANCELLED",
} as const;
export type SubscriptionStatus = (typeof SubscriptionStatus)[keyof typeof SubscriptionStatus] | (string & {});

export const subscriptionStatusSchema: EnumSchema<SubscriptionStatus> =
  s.enumOf<SubscriptionStatus>(SubscriptionStatus);
