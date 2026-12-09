import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RequestedPaymentTerm = {
  ThreeYears: "THREE_YEARS",
  OneYear: "ONE_YEAR",
  FiveYears: "FIVE_YEARS",
} as const;
export type RequestedPaymentTerm =
  | (typeof RequestedPaymentTerm)[keyof typeof RequestedPaymentTerm]
  | (string & {});

export const requestedPaymentTermSchema: EnumSchema<RequestedPaymentTerm> =
  s.enumOf<RequestedPaymentTerm>(RequestedPaymentTerm);
