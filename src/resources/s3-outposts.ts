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
import { createEndpointResultSchema, type CreateEndpointResult } from "../models/create-endpoint-result.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listEndpointsResultSchema, type ListEndpointsResult } from "../models/list-endpoints-result.js";
import {
  listOutpostsWithS3ResultSchema,
  type ListOutpostsWithS3Result,
} from "../models/list-outposts-with-s3-result.js";
import {
  listSharedEndpointsResultSchema,
  type ListSharedEndpointsResult,
} from "../models/list-shared-endpoints-result.js";
import {
  outpostOfflineExceptionSchema,
  type OutpostOfflineException,
} from "../models/outpost-offline-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  s3OutpostsConflictExceptionSchema,
  type S3OutpostsConflictException,
} from "../models/s3-outposts-conflict-exception.js";
import {
  s3OutpostsCreateEndpointRequestSchema,
  type S3OutpostsCreateEndpointRequest,
} from "../models/s3-outposts-create-endpoint-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class S3Outposts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Endpoint
   *
   * @remarks
   * Creates an endpoint and associates it with the specified Outpost. It can take up to 5 minutes
   * for this action to finish. Related actions include: DeleteEndpoint ListEndpoints
   *
   * @returns Success
   *
   * @throws {@link S3Outposts.CreateEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEndpoint(
    request: S3Outposts.CreateEndpointRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateEndpointResult, S3Outposts.CreateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsOutpostsS3OutpostsApi("/S3Outposts/CreateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => s3OutpostsCreateEndpointRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createEndpointResultSchema },
        errorFactory: S3Outposts.CreateEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Endpoint
   *
   * @remarks
   * Deletes an endpoint. It can take up to 5 minutes for this action to finish. Related actions
   * include: CreateEndpoint ListEndpoints
   *
   * @returns Success
   *
   * @throws {@link S3Outposts.DeleteEndpointError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEndpoint(
    request: S3Outposts.DeleteEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<string, S3Outposts.DeleteEndpointError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.defaultAwsOutpostsS3OutpostsApi("/S3Outposts/DeleteEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "endpointId", value: request.endpointId, schema: s.string() },
          { name: "outpostId", value: request.outpostId, schema: s.string() },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: S3Outposts.DeleteEndpointError,
      },
      options,
    );
  }

  /**
   * List Endpoints
   *
   * @remarks
   * Lists endpoints associated with the specified Outpost. Related actions include: CreateEndpoint
   * DeleteEndpoint
   *
   * @returns Success
   *
   * @throws {@link S3Outposts.ListEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listEndpoints(
    request: S3Outposts.ListEndpointsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListEndpointsResult, S3Outposts.ListEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsOutpostsS3OutpostsApi("/S3Outposts/ListEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listEndpointsResultSchema },
        errorFactory: S3Outposts.ListEndpointsError,
      },
      options,
    );
  }

  /**
   * List Outposts With S3
   *
   * @remarks
   * Lists the Outposts with S3 on Outposts capacity for your Amazon Web Services account. Includes
   * S3 on Outposts that you have access to as the Outposts owner, or as a shared user from Resource
   * Access Manager (RAM).
   *
   * @returns Success
   *
   * @throws {@link S3Outposts.ListOutpostsWithS3Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOutpostsWithS3(
    request: S3Outposts.ListOutpostsWithS3Request = {},
    options?: RequestOptions,
  ): ApiPromise<ListOutpostsWithS3Result, S3Outposts.ListOutpostsWithS3Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsOutpostsS3OutpostsApi("/S3Outposts/ListOutpostsWithS3"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOutpostsWithS3ResultSchema },
        errorFactory: S3Outposts.ListOutpostsWithS3Error,
      },
      options,
    );
  }

  /**
   * List Shared Endpoints
   *
   * @remarks
   * Lists all endpoints associated with an Outpost that has been shared by Amazon Web Services
   * Resource Access Manager (RAM). Related actions include: CreateEndpoint DeleteEndpoint
   *
   * @returns Success
   *
   * @throws {@link S3Outposts.ListSharedEndpointsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSharedEndpoints(
    request: S3Outposts.ListSharedEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListSharedEndpointsResult, S3Outposts.ListSharedEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.defaultAwsOutpostsS3OutpostsApi("/S3Outposts/ListSharedEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "outpostId", value: request.outpostId, schema: s.string() },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSharedEndpointsResultSchema },
        errorFactory: S3Outposts.ListSharedEndpointsError,
      },
      options,
    );
  }
}

export namespace S3Outposts {
  export type CreateEndpointRequest = {
    body?: S3OutpostsCreateEndpointRequest;
  };

  export class CreateEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"s3OutpostsConflictException", S3OutpostsConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"outpostOfflineException", OutpostOfflineException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateEndpointError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "s3OutpostsConflictException",
        decode: { kind: "json", schema: s3OutpostsConflictExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 400,
        kind: "outpostOfflineException",
        decode: { kind: "json", schema: outpostOfflineExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteEndpointRequest = {
    /** The ID of the endpoint. */
    endpointId: string;
    /** The ID of the Outposts. */
    outpostId: string;
  };

  export class DeleteEndpointError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"outpostOfflineException", OutpostOfflineException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEndpointError> = [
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
      {
        on: 400,
        kind: "outpostOfflineException",
        decode: { kind: "json", schema: outpostOfflineExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListEndpointsRequest = {
    /**
     * If a previous response from this operation included a NextToken value, provide that value
     * here to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of endpoints that will be returned in the response. */
    maxResults?: number;
  };

  export class ListEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEndpointsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListOutpostsWithS3Request = {
    /**
     * When you can get additional results from the ListOutpostsWithS3 call, a NextToken parameter
     * is returned in the output. You can then pass in a subsequent command to the NextToken
     * parameter to continue listing additional Outposts.
     */
    nextToken?: string;
    /** The maximum number of Outposts to return. The limit is 100. */
    maxResults?: number;
  };

  export class ListOutpostsWithS3Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOutpostsWithS3Error> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListSharedEndpointsRequest = {
    /** The ID of the Amazon Web Services Outpost. */
    outpostId: string;
    /**
     * If a previous response from this operation included a NextToken value, you can provide that
     * value here to retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of endpoints that will be returned in the response. */
    maxResults?: number;
  };

  export class ListSharedEndpointsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSharedEndpointsError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
