import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The payment term. */
export const PaymentTerm = {
  ThreeYears: "THREE_YEARS",
  OneYear: "ONE_YEAR",
  FiveYears: "FIVE_YEARS",
} as const;
export type PaymentTerm = (typeof PaymentTerm)[keyof typeof PaymentTerm] | (string & {});

export const paymentTermSchema: EnumSchema<PaymentTerm> = s.enumOf<PaymentTerm>(PaymentTerm);
