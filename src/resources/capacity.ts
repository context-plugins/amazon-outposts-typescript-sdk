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
import {
  capacityTaskStatusFilterSchema,
  type CapacityTaskStatusFilter,
} from "../models/capacity-task-status-filter.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getCapacityTaskOutputSchema,
  type GetCapacityTaskOutput,
} from "../models/get-capacity-task-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCapacityTasksOutputSchema,
  type ListCapacityTasksOutput,
} from "../models/list-capacity-tasks-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  outpostsCapacityRequestSchema,
  type OutpostsCapacityRequest,
} from "../models/outposts-capacity-request.js";
import {
  startCapacityTaskOutputSchema,
  type StartCapacityTaskOutput,
} from "../models/start-capacity-task-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Capacity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Capacity Task
   *
   * @remarks
   * Cancels the capacity task.
   *
   * @returns Success
   *
   * @throws {@link Capacity.CancelCapacityTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelCapacityTask(
    request: Capacity.CancelCapacityTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Capacity.CancelCapacityTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CapacityTaskId", value: request.capacityTaskId, schema: s.string() },
          { name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Capacity.CancelCapacityTaskError,
      },
      options,
    );
  }

  /**
   * Get Capacity Task
   *
   * @remarks
   * Gets details of the specified capacity task.
   *
   * @returns Success
   *
   * @throws {@link Capacity.GetCapacityTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCapacityTask(
    request: Capacity.GetCapacityTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCapacityTaskOutput, Capacity.GetCapacityTaskError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "CapacityTaskId", value: request.capacityTaskId, schema: s.string() },
          { name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCapacityTaskOutputSchema },
        errorFactory: Capacity.GetCapacityTaskError,
      },
      options,
    );
  }

  /**
   * List Capacity Tasks
   *
   * @remarks
   * Lists the capacity tasks for your Amazon Web Services account. Use filters to return specific
   * results. If you specify multiple filters, the results include only the resources that match all
   * of the specified filters. For a filter where you can specify multiple values, the results
   * include items that match any of the values that you specify for the filter.
   *
   * @returns Success
   *
   * @throws {@link Capacity.ListCapacityTasksError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCapacityTasks(
    request: Capacity.ListCapacityTasksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCapacityTasksOutput, Capacity.ListCapacityTasksError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/capacity/tasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "OutpostIdentifierFilter",
            value: request.outpostIdentifierFilter,
            schema: s.optional(s.string()),
          },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          {
            name: "CapacityTaskStatusFilter",
            value: request.capacityTaskStatusFilter,
            schema: s.optional(s.array(s.lazy(() => capacityTaskStatusFilterSchema))),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCapacityTasksOutputSchema },
        errorFactory: Capacity.ListCapacityTasksError,
      },
      options,
    );
  }

  /**
   * Start Capacity Task
   *
   * @remarks
   * Starts the specified capacity task. You can have one active capacity task for each order and
   * each Outpost.
   *
   * @returns Success
   *
   * @throws {@link Capacity.StartCapacityTaskError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startCapacityTask(
    request: Capacity.StartCapacityTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<StartCapacityTaskOutput, Capacity.StartCapacityTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/capacity"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => outpostsCapacityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCapacityTaskOutputSchema },
        errorFactory: Capacity.StartCapacityTaskError,
      },
      options,
    );
  }
}

export namespace Capacity {
  export type CancelCapacityTaskRequest = {
    /** ID of the capacity task that you want to cancel. */
    capacityTaskId: string;
    /** ID or ARN of the Outpost associated with the capacity task that you want to cancel. */
    outpostIdentifier: string;
  };

  export class CancelCapacityTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelCapacityTaskError> = [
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

  export type GetCapacityTaskRequest = {
    /** ID of the capacity task. */
    capacityTaskId: string;
    /** ID or ARN of the Outpost associated with the specified capacity task. */
    outpostIdentifier: string;
  };

  export class GetCapacityTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCapacityTaskError> = [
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

  export type ListCapacityTasksRequest = {
    /** Filters the results by an Outpost ID or an Outpost ARN. */
    outpostIdentifierFilter?: string;
    maxResults?: number;
    nextToken?: string;
    /** A list of statuses. For example, REQUESTED or WAITING_FOR_EVACUATION. */
    capacityTaskStatusFilter?: CapacityTaskStatusFilter[];
  };

  export class ListCapacityTasksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCapacityTasksError> = [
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

  export type StartCapacityTaskRequest = {
    /** The ID or ARN of the Outposts associated with the specified capacity task. */
    outpostIdentifier: string;
    body?: OutpostsCapacityRequest;
  };

  export class StartCapacityTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCapacityTaskError> = [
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
