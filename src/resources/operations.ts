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
import { assetTypeFilterSchema, type AssetTypeFilter } from "../models/asset-type-filter.js";
import { awsServiceFilterSchema, type AwsServiceFilter } from "../models/aws-service-filter.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createPrivateConnectivityConfigOutputSchema,
  type CreatePrivateConnectivityConfigOutput,
} from "../models/create-private-connectivity-config-output.js";
import { createRenewalOutputSchema, type CreateRenewalOutput } from "../models/create-renewal-output.js";
import {
  getOutpostBillingInformationOutputSchema,
  type GetOutpostBillingInformationOutput,
} from "../models/get-outpost-billing-information-output.js";
import {
  getOutpostSupportedInstanceTypesOutputSchema,
  type GetOutpostSupportedInstanceTypesOutput,
} from "../models/get-outpost-supported-instance-types-output.js";
import {
  getPrivateConnectivityConfigOutputSchema,
  type GetPrivateConnectivityConfigOutput,
} from "../models/get-private-connectivity-config-output.js";
import {
  getRenewalPricingOutputSchema,
  type GetRenewalPricingOutput,
} from "../models/get-renewal-pricing-output.js";
import { getSiteAddressOutputSchema, type GetSiteAddressOutput } from "../models/get-site-address-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listAssetInstancesOutputSchema,
  type ListAssetInstancesOutput,
} from "../models/list-asset-instances-output.js";
import { listAssetsOutputSchema, type ListAssetsOutput } from "../models/list-assets-output.js";
import {
  listBlockingInstancesForCapacityTaskOutputSchema,
  type ListBlockingInstancesForCapacityTaskOutput,
} from "../models/list-blocking-instances-for-capacity-task-output.js";
import {
  listOrderableInstanceTypesOutputSchema,
  type ListOrderableInstanceTypesOutput,
} from "../models/list-orderable-instance-types-output.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  outpostGenerationFilterSchema,
  type OutpostGenerationFilter,
} from "../models/outpost-generation-filter.js";
import {
  outpostsDecommissionRequestSchema,
  type OutpostsDecommissionRequest,
} from "../models/outposts-decommission-request.js";
import {
  outpostsPrivateConnectivityRequestSchema,
  type OutpostsPrivateConnectivityRequest,
} from "../models/outposts-private-connectivity-request.js";
import { renewalsRequestSchema, type RenewalsRequest } from "../models/renewals-request.js";
import {
  startOutpostDecommissionOutputSchema,
  type StartOutpostDecommissionOutput,
} from "../models/start-outpost-decommission-output.js";
import { statusFilterSchema, type StatusFilter } from "../models/status-filter.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Private Connectivity Config
   *
   * @remarks
   * Creates the private connectivity configuration for the specified Outpost. Private connectivity
   * establishes a service link VPN connection between the Outpost and its home Amazon Web Services
   * Region using a VPC and subnet that you specify, which allows the service link traffic to flow
   * through your VPC and minimizes public internet exposure.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreatePrivateConnectivityConfigError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createPrivateConnectivityConfig(
    request: Operations.CreatePrivateConnectivityConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePrivateConnectivityConfigOutput, Operations.CreatePrivateConnectivityConfigError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}/privateConnectivity"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => outpostsPrivateConnectivityRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPrivateConnectivityConfigOutputSchema },
        errorFactory: Operations.CreatePrivateConnectivityConfigError,
      },
      options,
    );
  }

  /**
   * Create Renewal
   *
   * @remarks
   * Creates a renewal contract for the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateRenewalError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createRenewal(
    request: Operations.CreateRenewalRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateRenewalOutput, Operations.CreateRenewalError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/renewals"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => renewalsRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createRenewalOutputSchema },
        errorFactory: Operations.CreateRenewalError,
      },
      options,
    );
  }

  /**
   * Get Outpost Billing Information
   *
   * @remarks
   * Gets current and historical billing information about the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOutpostBillingInformationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOutpostBillingInformation(
    request: Operations.GetOutpostBillingInformationRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOutpostBillingInformationOutput, Operations.GetOutpostBillingInformationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outpost/{OutpostIdentifier}/billing-information"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOutpostBillingInformationOutputSchema },
        errorFactory: Operations.GetOutpostBillingInformationError,
      },
      options,
    );
  }

  /**
   * Get Outpost Supported Instance Types
   *
   * @remarks
   * Gets the instance types that an Outpost can support in InstanceTypeCapacity. This will
   * generally include instance types that are not currently configured and therefore cannot be
   * launched with the current Outpost capacity configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOutpostSupportedInstanceTypesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getOutpostSupportedInstanceTypes(
    request: Operations.GetOutpostSupportedInstanceTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<GetOutpostSupportedInstanceTypesOutput, Operations.GetOutpostSupportedInstanceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/supportedInstanceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [
          { name: "OrderId", value: request.orderId, schema: s.optional(s.string()) },
          { name: "AssetId", value: request.assetId, schema: s.optional(s.string()) },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOutpostSupportedInstanceTypesOutputSchema },
        errorFactory: Operations.GetOutpostSupportedInstanceTypesError,
      },
      options,
    );
  }

  /**
   * Get Private Connectivity Config
   *
   * @remarks
   * Gets the private connectivity configuration for the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetPrivateConnectivityConfigError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getPrivateConnectivityConfig(
    request: Operations.GetPrivateConnectivityConfigRequest,
    options?: RequestOptions,
  ): ApiPromise<GetPrivateConnectivityConfigOutput, Operations.GetPrivateConnectivityConfigError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostId}/privateConnectivity"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostId", value: request.outpostId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getPrivateConnectivityConfigOutputSchema },
        errorFactory: Operations.GetPrivateConnectivityConfigError,
      },
      options,
    );
  }

  /**
   * Get Renewal Pricing
   *
   * @remarks
   * Gets all available renewal pricing options for the specified Outpost.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRenewalPricingError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getRenewalPricing(
    request: Operations.GetRenewalPricingRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRenewalPricingOutput, Operations.GetRenewalPricingError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outpost/{OutpostIdentifier}/renewal-pricing"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getRenewalPricingOutputSchema },
        errorFactory: Operations.GetRenewalPricingError,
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
   * @throws {@link Operations.GetSiteAddressError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getSiteAddress(
    request: Operations.GetSiteAddressRequest,
    options?: RequestOptions,
  ): ApiPromise<GetSiteAddressOutput, Operations.GetSiteAddressError> {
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
        errorFactory: Operations.GetSiteAddressError,
      },
      options,
    );
  }

  /**
   * List Asset Instances
   *
   * @remarks
   * A list of Amazon EC2 instances, belonging to all accounts, running on the specified Outpost.
   * Does not include Amazon EBS or Amazon S3 instances.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssetInstancesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssetInstances(
    request: Operations.ListAssetInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetInstancesOutput, Operations.ListAssetInstancesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/assetInstances"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [
          { name: "AssetIdFilter", value: request.assetIdFilter, schema: s.optional(s.array(s.string())) },
          {
            name: "InstanceTypeFilter",
            value: request.instanceTypeFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "AccountIdFilter",
            value: request.accountIdFilter,
            schema: s.optional(s.array(s.string())),
          },
          {
            name: "AwsServiceFilter",
            value: request.awsServiceFilter,
            schema: s.optional(s.array(s.lazy(() => awsServiceFilterSchema))),
          },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listAssetInstancesOutputSchema },
        errorFactory: Operations.ListAssetInstancesError,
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
   * @throws {@link Operations.ListAssetsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listAssets(
    request: Operations.ListAssetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListAssetsOutput, Operations.ListAssetsError> {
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
        errorFactory: Operations.ListAssetsError,
      },
      options,
    );
  }

  /**
   * List Blocking Instances For Capacity Task
   *
   * @remarks
   * A list of Amazon EC2 instances running on the Outpost and belonging to the account that
   * initiated the capacity task. Use this list to specify the instances you cannot stop to free up
   * capacity to run the capacity task.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListBlockingInstancesForCapacityTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listBlockingInstancesForCapacityTask(
    request: Operations.ListBlockingInstancesForCapacityTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ListBlockingInstancesForCapacityTaskOutput,
    Operations.ListBlockingInstancesForCapacityTaskError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default(
          "/outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}/blockingInstances",
        ),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() },
          { name: "CapacityTaskId", value: request.capacityTaskId, schema: s.string() },
        ],
        query: [
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listBlockingInstancesForCapacityTaskOutputSchema },
        errorFactory: Operations.ListBlockingInstancesForCapacityTaskError,
      },
      options,
    );
  }

  /**
   * List Orderable Instance Types
   *
   * @remarks
   * Lists the instance types that can be ordered for an Outpost. You can filter the results by
   * Outpost generation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListOrderableInstanceTypesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listOrderableInstanceTypes(
    request: Operations.ListOrderableInstanceTypesRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOrderableInstanceTypesOutput, Operations.ListOrderableInstanceTypesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/instanceTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          {
            name: "OutpostGenerationFilter",
            value: request.outpostGenerationFilter,
            schema: s.optional(s.lazy(() => outpostGenerationFilterSchema)),
          },
          { name: "MaxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "NextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listOrderableInstanceTypesOutputSchema },
        errorFactory: Operations.ListOrderableInstanceTypesError,
      },
      options,
    );
  }

  /**
   * Start Outpost Decommission
   *
   * @remarks
   * Starts the decommission process to return the Outposts racks or servers.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartOutpostDecommissionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonOutpostsError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startOutpostDecommission(
    request: Operations.StartOutpostDecommissionRequest,
    options?: RequestOptions,
  ): ApiPromise<StartOutpostDecommissionOutput, Operations.StartOutpostDecommissionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/outposts/{OutpostIdentifier}/decommission"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "OutpostIdentifier", value: request.outpostIdentifier, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => outpostsDecommissionRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOutpostDecommissionOutputSchema },
        errorFactory: Operations.StartOutpostDecommissionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreatePrivateConnectivityConfigRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
    body?: OutpostsPrivateConnectivityRequest;
  };

  export class CreatePrivateConnectivityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePrivateConnectivityConfigError> = [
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

  export type CreateRenewalRequest = {
    body?: RenewalsRequest;
  };

  export class CreateRenewalError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRenewalError> = [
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

  export type GetOutpostBillingInformationRequest = {
    /** The ID or ARN of the Outpost. */
    outpostIdentifier: string;
    nextToken?: string;
    maxResults?: number;
  };

  export class GetOutpostBillingInformationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOutpostBillingInformationError> = [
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
    ];
  }

  export type GetOutpostSupportedInstanceTypesRequest = {
    /** The ID or ARN of the Outpost. */
    outpostIdentifier: string;
    /** The ID for the Amazon Web Services Outposts order. */
    orderId?: string;
    /**
     * The ID of the Outpost asset. An Outpost asset can be a single server within an Outposts rack
     * or an Outposts server configuration.
     */
    assetId?: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class GetOutpostSupportedInstanceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOutpostSupportedInstanceTypesError> = [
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

  export type GetPrivateConnectivityConfigRequest = {
    /** The ID or ARN of the Outpost. */
    outpostId: string;
  };

  export class GetPrivateConnectivityConfigError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetPrivateConnectivityConfigError> = [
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

  export type GetRenewalPricingRequest = {
    /** The ID or ARN of the Outpost. */
    outpostIdentifier: string;
  };

  export class GetRenewalPricingError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRenewalPricingError> = [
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

  export type GetSiteAddressRequest = {
    /** The ID or the Amazon Resource Name (ARN) of the site. */
    siteId: string;
    /** The type of the address you request. */
    addressType: AddressTypeGetSiteAddress;
  };

  export class GetSiteAddressError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSiteAddressError> = [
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

  export type ListAssetInstancesRequest = {
    /** The ID of the Outpost. */
    outpostIdentifier: string;
    /** Filters the results by asset ID. */
    assetIdFilter?: string[];
    /** Filters the results by instance ID. */
    instanceTypeFilter?: string[];
    /** Filters the results by account ID. */
    accountIdFilter?: string[];
    /** Filters the results by Amazon Web Services service. */
    awsServiceFilter?: AwsServiceFilter[];
    maxResults?: number;
    nextToken?: string;
  };

  export class ListAssetInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetInstancesError> = [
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

  export type ListAssetsRequest = {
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

  export class ListAssetsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssetsError> = [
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

  export type ListBlockingInstancesForCapacityTaskRequest = {
    /** The ID or ARN of the Outpost associated with the specified capacity task. */
    outpostIdentifier: string;
    /** The ID of the capacity task. */
    capacityTaskId: string;
    maxResults?: number;
    nextToken?: string;
  };

  export class ListBlockingInstancesForCapacityTaskError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListBlockingInstancesForCapacityTaskError> = [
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

  export type ListOrderableInstanceTypesRequest = {
    /**
     * Filters the results by Outpost generation. Specify GENERATION_1 for first-generation rack
     * deployments or GENERATION_2 for second-generation rack deployments.
     */
    outpostGenerationFilter?: OutpostGenerationFilter;
    /** The maximum page size. */
    maxResults?: number;
    /** The pagination token. */
    nextToken?: string;
  };

  export class ListOrderableInstanceTypesError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOrderableInstanceTypesError> = [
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

  export type StartOutpostDecommissionRequest = {
    /** The ID or ARN of the Outpost that you want to decommission. */
    outpostIdentifier: string;
    body?: OutpostsDecommissionRequest;
  };

  export class StartOutpostDecommissionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOutpostDecommissionError> = [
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
