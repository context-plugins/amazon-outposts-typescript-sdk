import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment option. */
export const PaymentOptionOrdersRequest = {
  AllUpfront: "ALL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
} as const;
export type PaymentOptionOrdersRequest =
  | (typeof PaymentOptionOrdersRequest)[keyof typeof PaymentOptionOrdersRequest]
  | (string & {});

export const paymentOptionOrdersRequestSchema: EnumSchema<PaymentOptionOrdersRequest> =
  s.enumOf<PaymentOptionOrdersRequest>(PaymentOptionOrdersRequest);
