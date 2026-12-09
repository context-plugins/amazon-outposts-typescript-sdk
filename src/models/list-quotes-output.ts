import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quoteSummarySchema, type QuoteSummary } from "./quote-summary.js";

export type ListQuotesOutput = {
  /** Information about the quotes. */
  quotes?: QuoteSummary[];
  /** The pagination token. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listQuotesOutputSchema: Schema<ListQuotesOutput> = s.object<ListQuotesOutput>(
  {
    quotes: s.optional(s.array(s.lazy(() => quoteSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      quotes: "Quotes",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
