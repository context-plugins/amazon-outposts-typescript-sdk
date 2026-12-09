import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currencySubscriptionSchema, type CurrencySubscription } from "./currency-subscription.js";
import { subscriptionStatusSchema, type SubscriptionStatus } from "./subscription-status.js";
import { subscriptionTypeSchema, type SubscriptionType } from "./subscription-type.js";

export type Subscription = {
  /** The ID of the subscription that appears on the Amazon Web Services Billing Center console. */
  subscriptionId?: string;
  /**
   * The type of subscription which can be one of the following: ORIGINAL - The first order on the
   * Amazon Web Services Outposts. RENEWAL - Renewal requests, both month to month and longer term.
   * CAPACITY_INCREASE - Capacity scaling orders.
   */
  subscriptionType?: SubscriptionType;
  /**
   * The status of subscription which can be one of the following: INACTIVE - Subscription requests
   * that are inactive. ACTIVE - Subscription requests that are in progress and have an end date in
   * the future. PENDING - Subscription has been created but billing has not yet commenced because
   * the subscription begin date has not been reached. CANCELLED - Subscription requests that are
   * cancelled.
   */
  subscriptionStatus?: SubscriptionStatus;
  /** The order ID for your subscription. */
  orderIds?: string[];
  /** The date your subscription starts. */
  beginDate?: Date;
  /** The date your subscription ends. */
  endDate?: Date;
  /** The currency of the subscription price. Currently only USD is supported. */
  currency?: CurrencySubscription;
  /** The amount you are billed each month in the subscription period. */
  monthlyRecurringPrice?: number;
  /** The amount billed when the subscription is created. This is a one-time charge. */
  upfrontPrice?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subscriptionSchema: Schema<Subscription> = s.object<Subscription>(
  {
    subscriptionId: s.optional(s.string()),
    subscriptionType: s.optional(s.lazy(() => subscriptionTypeSchema)),
    subscriptionStatus: s.optional(s.lazy(() => subscriptionStatusSchema)),
    orderIds: s.optional(s.array(s.string())),
    beginDate: s.optional(s.dateTime()),
    endDate: s.optional(s.dateTime()),
    currency: s.optional(s.lazy(() => currencySubscriptionSchema)),
    monthlyRecurringPrice: s.optional(s.float64()),
    upfrontPrice: s.optional(s.float64()),
    _keysMap: {
      subscriptionId: "SubscriptionId",
      subscriptionType: "SubscriptionType",
      subscriptionStatus: "SubscriptionStatus",
      orderIds: "OrderIds",
      beginDate: "BeginDate",
      endDate: "EndDate",
      currency: "Currency",
      monthlyRecurringPrice: "MonthlyRecurringPrice",
      upfrontPrice: "UpfrontPrice",
    },
  },
  { additionalProperties: s.json() },
);
