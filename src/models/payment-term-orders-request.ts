import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment terms. */
export const PaymentTermOrdersRequest = {
  ThreeYears: "THREE_YEARS",
  OneYear: "ONE_YEAR",
  FiveYears: "FIVE_YEARS",
} as const;
export type PaymentTermOrdersRequest =
  | (typeof PaymentTermOrdersRequest)[keyof typeof PaymentTermOrdersRequest]
  | (string & {});

export const paymentTermOrdersRequestSchema: EnumSchema<PaymentTermOrdersRequest> =
  s.enumOf<PaymentTermOrdersRequest>(PaymentTermOrdersRequest);
