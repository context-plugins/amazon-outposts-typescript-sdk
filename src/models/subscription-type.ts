import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of subscription which can be one of the following: ORIGINAL - The first order on the
 * Amazon Web Services Outposts. RENEWAL - Renewal requests, both month to month and longer term.
 * CAPACITY_INCREASE - Capacity scaling orders.
 */
export const SubscriptionType = {
  Original: "ORIGINAL",
  Renewal: "RENEWAL",
  CapacityIncrease: "CAPACITY_INCREASE",
} as const;
export type SubscriptionType = (typeof SubscriptionType)[keyof typeof SubscriptionType] | (string & {});

export const subscriptionTypeSchema: EnumSchema<SubscriptionType> =
  s.enumOf<SubscriptionType>(SubscriptionType);
