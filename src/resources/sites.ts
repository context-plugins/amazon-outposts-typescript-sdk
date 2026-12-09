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
  addressTypeGetSiteAddressSchema,
  type AddressTypeGetSiteAddress,
} from "../models/address-type-get-site-address.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createSiteOutputSchema, type CreateSiteOutput } from "../models/create-site-output.js";
import { getSiteAddressOutputSchema, type GetSiteAddressOutput } from "../models/get-site-address-output.js";
import { getSiteOutputSchema, type GetSiteOutput } from "../models/get-site-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listSitesOutputSchema, type ListSitesOutput } from "../models/list-sites-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { sitesAddressRequestSchema, type SitesAddressRequest } from "../models/sites-address-request.js";
import {
  sitesRackPhysicalPropertiesRequestSchema,
  type SitesRackPhysicalPropertiesRequest,
} from "../models/sites-rack-physical-properties-request.js";
import {
  sitesRequestUpdateSiteSchema,
  type SitesRequestUpdateSite,
} from "../models/sites-request-update-site.js";
import { sitesRequestSchema, type SitesRequest } from "../models/sites-request.js";
import {
  updateSiteAddressOutputSchema,
  type UpdateSiteAddressOutput,
} from "../models/update-site-address-output.js";
import { updateSiteOutputSchema, type UpdateSiteOutput } from "../models/update-site-output.js";
import {
  updateSiteRackPhysicalPropertiesOutputSchema,
  type UpdateSiteRackPhysicalPropertiesOutput,
} from "../models/update-site-rack-physical-properties-output.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sites {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Site
   *
   * @remarks
   * Creates a site for an Outpost.
   *
   * @returns Success
   *
   * @throws {@link Sites.CreateSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createSite(
    request: Sites.CreateSiteRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSiteOutput, Sites.CreateSiteError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sites"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => sitesRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createSiteOutputSchema },
        errorFactory: Sites.CreateSiteError,
      },
      options,
    );
  }

  /**
   * Delete Site
   *
   * @remarks
   * Deletes the specified site.
   *
   * @returns Success
   *
   * @throws {@link Sites.DeleteSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteSite(
    request: Sites.DeleteSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Sites.DeleteSiteError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/sites/{SiteId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Sites.DeleteSiteError,
      },
      options,
    );
  }

  /**
   * Get Site
   *
   * @remarks
   * Gets information about the specified Outpost site.
   *
   * @returns Success
   *
   * @throws {@link Sites.GetSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSite(
    request: Sites.GetSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSiteOutput, Sites.GetSiteError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sites/{SiteId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteOutputSchema },
        errorFactory: Sites.GetSiteError,
      },
      options,
    );
  }

  /**
   * Get Site Address
   *
   * @remarks
   * Gets the site address of the specified site.
   *
   * @returns Success
   *
   * @throws {@link Sites.GetSiteAddress2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSiteAddress2(
    request: Sites.GetSiteAddress2Request,
    options?: RequestOptions,
  ): ApiPromise<GetSiteAddressOutput, Sites.GetSiteAddress2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sites/{SiteId}/address"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [{ name: "AddressType", value: request.addressType, schema: addressTypeGetSiteAddressSchema }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getSiteAddressOutputSchema },
        errorFactory: Sites.GetSiteAddress2Error,
      },
      options,
    );
  }

  /**
   * List Sites
   *
   * @remarks
   * Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific
   * results. Use filters to return specific results. If you specify multiple filters, the results
   * include only the resources that match all of the specified filters. For a filter where you can
   * specify multiple values, the results include items that match any of the values that you
   * specify for the filter.
   *
   * @returns Success
   *
   * @throws {@link Sites.ListSitesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listSites(
    request: Sites.ListSitesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListSitesOutput, Sites.ListSitesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/sites"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          {
            name: "OperatingAddressCountryCodeFilter",
            value: request.operatingAddressCountryCodeFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "OperatingAddressStateOrRegionFilter",
            value: request.operatingAddressStateOrRegionFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "OperatingAddressCityFilter",
            value: request.operatingAddressCityFilter,
            schema: s.optional(s.array(s.string())),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listSitesOutputSchema },
        errorFactory: Sites.ListSitesError,
      },
      options,
    );
  }

  /**
   * Update Site
   *
   * @remarks
   * Updates the specified site.
   *
   * @returns Success
   *
   * @throws {@link Sites.UpdateSiteError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSite(
    request: Sites.UpdateSiteRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteOutput, Sites.UpdateSiteError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/sites/{SiteId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sitesRequestUpdateSiteSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteOutputSchema },
        errorFactory: Sites.UpdateSiteError,
      },
      options,
    );
  }

  /**
   * Update Site Address
   *
   * @remarks
   * Updates the address of the specified site. You can't update a site address if there is an order
   * in progress. You must wait for the order to complete or cancel the order. You can update the
   * operating address before you place an order at the site, or after all Outposts that belong to
   * the site have been deactivated.
   *
   * @returns Success
   *
   * @throws {@link Sites.UpdateSiteAddressError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSiteAddress(
    request: Sites.UpdateSiteAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteAddressOutput, Sites.UpdateSiteAddressError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/sites/{SiteId}/address"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sitesAddressRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteAddressOutputSchema },
        errorFactory: Sites.UpdateSiteAddressError,
      },
      options,
    );
  }

  /**
   * Update Site Rack Physical Properties
   *
   * @remarks
   * Update the physical and logistical details for a rack at a site. For more information about
   * hardware requirements for racks, see Network readiness checklist in the Amazon Web Services
   * Outposts User Guide. To update a rack at a site with an order of IN_PROGRESS, you must wait for
   * the order to complete or cancel the order.
   *
   * @returns Success
   *
   * @throws {@link Sites.UpdateSiteRackPhysicalPropertiesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSiteRackPhysicalProperties(
    request: Sites.UpdateSiteRackPhysicalPropertiesRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateSiteRackPhysicalPropertiesOutput, Sites.UpdateSiteRackPhysicalPropertiesError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/sites/{SiteId}/rackPhysicalProperties"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "SiteId", value: request.siteId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sitesRackPhysicalPropertiesRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateSiteRackPhysicalPropertiesOutputSchema },
        errorFactory: Sites.UpdateSiteRackPhysicalPropertiesError,
      },
      options,
    );
  }
}

export namespace Sites {
  export type CreateSiteRequest = {
    body?: SitesRequest;
  };

  export class CreateSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSiteError> = [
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
      {
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteSiteRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
  };

  export class DeleteSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSiteError> = [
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

  export type GetSiteRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
  };

  export class GetSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteError> = [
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

  export type GetSiteAddress2Request = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
    /** The type of the address you request. */
    addressType: AddressTypeGetSiteAddress;
  };

  export class GetSiteAddress2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteAddress2Error> = [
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

  export type ListSitesRequest = {
    nextToken?: string;
    maxResults?: number;
    /** Filters the results by country code. */
    operatingAddressCountryCodeFilter?: string[];
    /** Filters the results by state or region. */
    operatingAddressStateOrRegionFilter?: string[];
    /** Filters the results by city. */
    operatingAddressCityFilter?: string[];
  };

  export class ListSitesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListSitesError> = [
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

  export type UpdateSiteRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
    body?: SitesRequestUpdateSite;
  };

  export class UpdateSiteError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSiteError> = [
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

  export type UpdateSiteAddressRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
    body?: SitesAddressRequest;
  };

  export class UpdateSiteAddressError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSiteAddressError> = [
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

  export type UpdateSiteRackPhysicalPropertiesRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
    body?: SitesRackPhysicalPropertiesRequest;
  };

  export class UpdateSiteRackPhysicalPropertiesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSiteRackPhysicalPropertiesError> = [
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
