import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { paymentOptionSchema, type PaymentOption } from "./payment-option.js";
import { paymentTermSchema, type PaymentTerm } from "./payment-term.js";

export type RenewalsRequest = {
  /** The payment option. */
  paymentOption: PaymentOption;
  /** The payment term. */
  paymentTerm: PaymentTerm;
  /** The ID or ARN of the Outpost. */
  outpostIdentifier: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const renewalsRequestSchema: Schema<RenewalsRequest> = s.object<RenewalsRequest>(
  {
    paymentOption: paymentOptionSchema,
    paymentTerm: paymentTermSchema,
    outpostIdentifier: s.string(),
    clientToken: s.optional(s.string()),
    _keysMap: {
      paymentOption: "PaymentOption",
      paymentTerm: "PaymentTerm",
      outpostIdentifier: "OutpostIdentifier",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
