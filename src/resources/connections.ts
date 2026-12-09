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
import { connectionsRequestSchema, type ConnectionsRequest } from "../models/connections-request.js";
import {
  getConnectionResponseSchema,
  type GetConnectionResponse,
} from "../models/get-connection-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  startConnectionResponseSchema,
  type StartConnectionResponse,
} from "../models/start-connection-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Connections {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Connection
   *
   * @remarks
   * Amazon Web Services uses this action to install Outpost servers. Gets information about the
   * specified connection. Use CloudTrail to monitor this action or Amazon Web Services managed
   * policy for Amazon Web Services Outposts to secure it. For more information, see Amazon Web
   * Services managed policies for Amazon Web Services Outposts and Logging Amazon Web Services
   * Outposts API calls with Amazon Web Services CloudTrail in the Amazon Web Services Outposts User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Connections.GetConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnection(
    request: Connections.GetConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<GetConnectionResponse, Connections.GetConnectionError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/connections/{ConnectionId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "ConnectionId", value: request.connectionId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getConnectionResponseSchema },
        errorFactory: Connections.GetConnectionError,
      },
      options,
    );
  }

  /**
   * Start Connection
   *
   * @remarks
   * Amazon Web Services uses this action to install Outpost servers. Starts the connection required
   * for Outpost server installation. Use CloudTrail to monitor this action or Amazon Web Services
   * managed policy for Amazon Web Services Outposts to secure it. For more information, see Amazon
   * Web Services managed policies for Amazon Web Services Outposts and Logging Amazon Web Services
   * Outposts API calls with Amazon Web Services CloudTrail in the Amazon Web Services Outposts User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Connections.StartConnectionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startConnection(
    request: Connections.StartConnectionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartConnectionResponse, Connections.StartConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectionsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startConnectionResponseSchema },
        errorFactory: Connections.StartConnectionError,
      },
      options,
    );
  }
}

export namespace Connections {
  export type GetConnectionRequest = {
    /** The ID of the connection. */
    connectionId: string;
  };

  export class GetConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionError> = [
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

  export type StartConnectionRequest = {
    body?: ConnectionsRequest;
  };

  export class StartConnectionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartConnectionError> = [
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
