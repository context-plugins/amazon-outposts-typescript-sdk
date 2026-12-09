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
import { assetTypeFilterSchema, type AssetTypeFilter } from "../models/asset-type-filter.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createOutpostOutputSchema, type CreateOutpostOutput } from "../models/create-outpost-output.js";
import {
  getOutpostInstanceTypesOutputSchema,
  type GetOutpostInstanceTypesOutput,
} from "../models/get-outpost-instance-types-output.js";
import { getOutpostOutputSchema, type GetOutpostOutput } from "../models/get-outpost-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listAssetsOutputSchema, type ListAssetsOutput } from "../models/list-assets-output.js";
import { listOutpostsOutputSchema, type ListOutpostsOutput } from "../models/list-outposts-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  outpostsRequestUpdateOutpostSchema,
  type OutpostsRequestUpdateOutpost,
} from "../models/outposts-request-update-outpost.js";
import { outpostsRequestSchema, type OutpostsRequest } from "../models/outposts-request.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { statusFilterSchema, type StatusFilter } from "../models/status-filter.js";
import { updateOutpostOutputSchema, type UpdateOutpostOutput } from "../models/update-outpost-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Outposts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Outpost
   *
   * @remarks
   * Creates an Outpost. You can specify either an Availability one or an AZ ID.
   *
   * @returns Success
   *
   * @throws {@link Outposts.CreateOutpostError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createOutpost(
    request: Outposts.CreateOutpostRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateOutpostOutput, Outposts.CreateOutpostError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/outposts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => outpostsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createOutpostOutputSchema },
        errorFactory: Outposts.CreateOutpostError,
      },
      options,
    );
  }

  /**
   * Delete Outpost
   *
   * @remarks
   * Deletes the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Outposts.DeleteOutpostError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteOutpost(
    request: Outposts.DeleteOutpostRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Outposts.DeleteOutpostError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Outposts.DeleteOutpostError,
      },
      options,
    );
  }

  /**
   * Get Outpost
   *
   * @remarks
   * Gets information about the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Outposts.GetOutpostError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOutpost(
    request: Outposts.GetOutpostRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOutpostOutput, Outposts.GetOutpostError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOutpostOutputSchema },
        errorFactory: Outposts.GetOutpostError,
      },
      options,
    );
  }

  /**
   * Get Outpost Instance Types
   *
   * @remarks
   * Gets the instance types for the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Outposts.GetOutpostInstanceTypesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOutpostInstanceTypes(
    request: Outposts.GetOutpostInstanceTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOutpostInstanceTypesOutput, Outposts.GetOutpostInstanceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}/instanceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOutpostInstanceTypesOutputSchema },
        errorFactory: Outposts.GetOutpostInstanceTypesError,
      },
      options,
    );
  }

  /**
   * List Assets
   *
   * @remarks
   * Lists the hardware assets for the specified Outpost. Use filters to return specific results. If
   * you specify multiple filters, the results include only the resources that match all of the
   * specified filters. For a filter where you can specify multiple values, the results include
   * items that match any of the values that you specify for the filter.
   *
   * @returns Success
   *
   * @throws {@link Outposts.ListAssets2Error} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssets2(
    request: Outposts.ListAssets2Request,
    options?: RequestOptions,
  ): ApiPromise<ListAssetsOutput, Outposts.ListAssets2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/assets"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [
          { name: "HostIdFilter", value: request.hostIdFilter, schema: s.optional(s.array(s.string())) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "StatusFilter",
            value: request.statusFilter,
            schema: s.optional(s.array(s.lazy(() => statusFilterSchema))),
          },
          {
            name: "AssetTypeFilter",
            value: request.assetTypeFilter,
            schema: s.optional(s.array(s.lazy(() => assetTypeFilterSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetsOutputSchema },
        errorFactory: Outposts.ListAssets2Error,
      },
      options,
    );
  }

  /**
   * List Outposts
   *
   * @remarks
   * Lists the Outposts for your Amazon Web Services account. Use filters to return specific
   * results. If you specify multiple filters, the results include only the resources that match all
   * of the specified filters. For a filter where you can specify multiple values, the results
   * include items that match any of the values that you specify for the filter.
   *
   * @returns Success
   *
   * @throws {@link Outposts.ListOutpostsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOutposts(
    request: Outposts.ListOutpostsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOutpostsOutput, Outposts.ListOutpostsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "LifeCycleStatusFilter",
            value: request.lifeCycleStatusFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "AvailabilityZoneFilter",
            value: request.availabilityZoneFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "AvailabilityZoneIdFilter",
            value: request.availabilityZoneIdFilter,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOutpostsOutputSchema },
        errorFactory: Outposts.ListOutpostsError,
      },
      options,
    );
  }

  /**
   * Update Outpost
   *
   * @remarks
   * Updates an Outpost.
   *
   * @returns Success
   *
   * @throws {@link Outposts.UpdateOutpostError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateOutpost(
    request: Outposts.UpdateOutpostRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateOutpostOutput, Outposts.UpdateOutpostError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => outpostsRequestUpdateOutpostSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateOutpostOutputSchema },
        errorFactory: Outposts.UpdateOutpostError,
      },
      options,
    );
  }
}

export namespace Outposts {
  export type CreateOutpostRequest = {
    body?: OutpostsRequest;
  };

  export class CreateOutpostError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateOutpostError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteOutpostRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
  };

  export class DeleteOutpostError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteOutpostError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetOutpostRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
  };

  export class GetOutpostError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOutpostError> = [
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

  export type GetOutpostInstanceTypesRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
    nextToken?: string;
    maxResults?: number;
  };

  export class GetOutpostInstanceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOutpostInstanceTypesError> = [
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

  export type ListAssets2Request = {
    /** The ID or the Amazon Resource Name (ARN) of the Outpost. */
    outpostIdentifier: string;
    /** Filters the results by the host ID of a Dedicated Host. */
    hostIdFilter?: string[];
    maxResults?: number;
    nextToken?: string;
    /** Filters the results by state. */
    statusFilter?: StatusFilter[];
    /**
     * Filters the results by asset type. COMPUTE - Server asset used for customer compute STORAGE -
     * Server asset used by storage services POWERSHELF - Powershelf assets SWITCH - Switch assets
     * NETWORKING - Asset managed by Amazon Web Services for networking purposes
     */
    assetTypeFilter?: AssetTypeFilter[];
  };

  export class ListAssets2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssets2Error> = [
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

  export type ListOutpostsRequest = {
    nextToken?: string;
    maxResults?: number;
    /** Filters the results by the lifecycle status. */
    lifeCycleStatusFilter?: string[];
    /** Filters the results by Availability Zone (for example, us-east-1a). */
    availabilityZoneFilter?: string[];
    /** Filters the results by AZ ID (for example, use1-az1). */
    availabilityZoneIdFilter?: string[];
  };

  export class ListOutpostsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOutpostsError> = [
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
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type UpdateOutpostRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
    body?: OutpostsRequestUpdateOutpost;
  };

  export class UpdateOutpostError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOutpostError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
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
