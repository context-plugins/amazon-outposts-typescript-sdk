import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listOrdersOutputSchema, type ListOrdersOutput } from "../models/list-orders-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class ListOrders {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Orders
   *
   * @remarks
   * Lists the Outpost orders for your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link ListOrders.ListOrdersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOrders(
    request: ListOrders.ListOrdersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOrdersOutput, ListOrders.ListOrdersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/list-orders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "OutpostIdentifierFilter",
            value: request.outpostIdentifierFilter,
            schema: s.optional(s.string()),
          },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOrdersOutputSchema },
        errorFactory: ListOrders.ListOrdersError,
      },
      options,
    );
  }
}

export namespace ListOrders {
  export type ListOrdersRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the Outpost. */
    outpostIdentifierFilter?: string;
    nextToken?: string;
    maxResults?: number;
  };

  export class ListOrdersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOrdersError> = [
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
