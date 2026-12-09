import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteSchema, type Quote } from "./quote.js";

export type UpdateQuoteOutput = {
  quote?: Quote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateQuoteOutputSchema: Schema<UpdateQuoteOutput> = s.object<UpdateQuoteOutput>(
  {
    quote: s.optional(s.lazy(() => quoteSchema)),
    _keysMap: {
      quote: "Quote",
    },
  },
  { additionalProperties: s.json() },
);
