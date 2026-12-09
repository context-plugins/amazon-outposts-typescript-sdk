import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RequestedPaymentOption = {
  AllUpfront: "ALL_UPFRONT",
  NoUpfront: "NO_UPFRONT",
  PartialUpfront: "PARTIAL_UPFRONT",
} as const;
export type RequestedPaymentOption =
  | (typeof RequestedPaymentOption)[keyof typeof RequestedPaymentOption]
  | (string & {});

export const requestedPaymentOptionSchema: EnumSchema<RequestedPaymentOption> =
  s.enumOf<RequestedPaymentOption>(RequestedPaymentOption);
