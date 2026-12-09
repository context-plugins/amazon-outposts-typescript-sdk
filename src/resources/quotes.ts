import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { createQuoteOutputSchema, type CreateQuoteOutput } from "../models/create-quote-output.js";
import { getQuoteOutputSchema, type GetQuoteOutput } from "../models/get-quote-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listQuotesOutputSchema, type ListQuotesOutput } from "../models/list-quotes-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  quotesRequestUpdateQuoteSchema,
  type QuotesRequestUpdateQuote,
} from "../models/quotes-request-update-quote.js";
import { quotesRequestSchema, type QuotesRequest } from "../models/quotes-request.js";
import { updateQuoteOutputSchema, type UpdateQuoteOutput } from "../models/update-quote-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Quotes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Quote
   *
   * @remarks
   * Creates a quote for an Outpost. A quote provides pricing and configuration options based on the
   * requested capacity. You can optionally associate the quote with an existing Outpost or create a
   * standalone quote by specifying only the country code and requested capacities.
   *
   * @returns Success
   *
   * @throws {@link Quotes.CreateQuoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createQuote(
    request: Quotes.CreateQuoteRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateQuoteOutput, Quotes.CreateQuoteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/quotes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => quotesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createQuoteOutputSchema },
        errorFactory: Quotes.CreateQuoteError,
      },
      options,
    );
  }

  /**
   * Delete Quote
   *
   * @remarks
   * Deletes the specified quote.
   *
   * @returns Success
   *
   * @throws {@link Quotes.DeleteQuoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteQuote(
    request: Quotes.DeleteQuoteRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Quotes.DeleteQuoteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/quotes/{QuoteIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "QuoteIdentifier", value: request.quoteIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Quotes.DeleteQuoteError,
      },
      options,
    );
  }

  /**
   * Get Quote
   *
   * @remarks
   * Gets information about the specified quote.
   *
   * @returns Success
   *
   * @throws {@link Quotes.GetQuoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getQuote(
    request: Quotes.GetQuoteRequest,
    options?: RequestOptions,
  ): ApiPromise<GetQuoteOutput, Quotes.GetQuoteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/quotes/{QuoteIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "QuoteIdentifier", value: request.quoteIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getQuoteOutputSchema },
        errorFactory: Quotes.GetQuoteError,
      },
      options,
    );
  }

  /**
   * List Quotes
   *
   * @remarks
   * Lists the quotes for your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link Quotes.ListQuotesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listQuotes(
    request: Quotes.ListQuotesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListQuotesOutput, Quotes.ListQuotesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/quotes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listQuotesOutputSchema },
        errorFactory: Quotes.ListQuotesError,
      },
      options,
    );
  }

  /**
   * Update Quote
   *
   * @remarks
   * Updates the specified quote. You can modify the requested capacities, constraints, payment
   * options, payment terms, or Outpost association.
   *
   * @returns Success
   *
   * @throws {@link Quotes.UpdateQuoteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateQuote(
    request: Quotes.UpdateQuoteRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateQuoteOutput, Quotes.UpdateQuoteError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/quotes/{QuoteIdentifier}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "QuoteIdentifier", value: request.quoteIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => quotesRequestUpdateQuoteSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateQuoteOutputSchema },
        errorFactory: Quotes.UpdateQuoteError,
      },
      options,
    );
  }
}

export namespace Quotes {
  export type CreateQuoteRequest = {
    body?: QuotesRequest;
  };

  export class CreateQuoteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateQuoteError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteQuoteRequest = {
    /** The ID of the quote. */
    quoteIdentifier: string;
  };

  export class DeleteQuoteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteQuoteError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetQuoteRequest = {
    /** The ID of the quote. */
    quoteIdentifier: string;
  };

  export class GetQuoteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetQuoteError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListQuotesRequest = {
    /** The pagination token. */
    nextToken?: string;
    /** The maximum page size. */
    maxResults?: number;
  };

  export class ListQuotesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListQuotesError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
    ];
  }

  export type UpdateQuoteRequest = {
    /** The ID of the quote. */
    quoteIdentifier: string;
    body?: QuotesRequestUpdateQuote;
  };

  export class UpdateQuoteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateQuoteError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
