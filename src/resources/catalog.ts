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
import { getCatalogItemOutputSchema, type GetCatalogItemOutput } from "../models/get-catalog-item-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { itemClassFilterSchema, type ItemClassFilter } from "../models/item-class-filter.js";
import {
  listCatalogItemsOutputSchema,
  type ListCatalogItemsOutput,
} from "../models/list-catalog-items-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  supportedStorageFilterSchema,
  type SupportedStorageFilter,
} from "../models/supported-storage-filter.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Catalog {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Catalog Item
   *
   * @remarks
   * Gets information about the specified catalog item.
   *
   * @returns Success
   *
   * @throws {@link Catalog.GetCatalogItemError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getCatalogItem(
    request: Catalog.GetCatalogItemRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCatalogItemOutput, Catalog.GetCatalogItemError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/catalog/item/{CatalogItemId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "CatalogItemId", value: request.catalogItemId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getCatalogItemOutputSchema },
        errorFactory: Catalog.GetCatalogItemError,
      },
      options,
    );
  }

  /**
   * List Catalog Items
   *
   * @remarks
   * Lists the items in the catalog. Use filters to return specific results. If you specify multiple
   * filters, the results include only the resources that match all of the specified filters. For a
   * filter where you can specify multiple values, the results include items that match any of the
   * values that you specify for the filter.
   *
   * @returns Success
   *
   * @throws {@link Catalog.ListCatalogItemsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCatalogItems(
    request: Catalog.ListCatalogItemsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCatalogItemsOutput, Catalog.ListCatalogItemsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/catalog/items"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "ItemClassFilter",
            value: request.itemClassFilter,
            schema: s.optional(s.array(s.lazy(() => itemClassFilterSchema))),
          },
          {
            name: "SupportedStorageFilter",
            value: request.supportedStorageFilter,
            schema: s.optional(s.array(s.lazy(() => supportedStorageFilterSchema))),
          },
          {
            name: "EC2FamilyFilter",
            value: request.ec2FamilyFilter,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCatalogItemsOutputSchema },
        errorFactory: Catalog.ListCatalogItemsError,
      },
      options,
    );
  }
}

export namespace Catalog {
  export type GetCatalogItemRequest = {
    /** The ID of the catalog item. */
    catalogItemId: string;
  };

  export class GetCatalogItemError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCatalogItemError> = [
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

  export type ListCatalogItemsRequest = {
    nextToken?: string;
    maxResults?: number;
    /** Filters the results by item class. */
    itemClassFilter?: ItemClassFilter[];
    /** Filters the results by storage option. */
    supportedStorageFilter?: SupportedStorageFilter[];
    /** Filters the results by EC2 family (for example, M5). */
    ec2FamilyFilter?: string[];
  };

  export class ListCatalogItemsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCatalogItemsError> = [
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
