import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option for the order. */
export const PaymentOptionAwsOutpostsOrdersApi = {
  AllUpfront: "ALL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
} as const;
export type PaymentOptionAwsOutpostsOrdersApi =
  | (typeof PaymentOptionAwsOutpostsOrdersApi)[keyof typeof PaymentOptionAwsOutpostsOrdersApi]
  | (string & {});

export const paymentOptionAwsOutpostsOrdersApiSchema: EnumSchema<PaymentOptionAwsOutpostsOrdersApi> =
  s.enumOf<PaymentOptionAwsOutpostsOrdersApi>(PaymentOptionAwsOutpostsOrdersApi);
