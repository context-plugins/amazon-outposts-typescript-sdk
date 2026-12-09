export { AmazonOutpostsClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Capacity } from "./resources/capacity.js";
export { Catalog } from "./resources/catalog.js";
export { Connections } from "./resources/connections.js";
export { ListOrders } from "./resources/list-orders.js";
export { Operations } from "./resources/operations.js";
export { Orders } from "./resources/orders.js";
export { Outposts } from "./resources/outposts.js";
export { Quotes } from "./resources/quotes.js";
export { S3Outposts } from "./resources/s3-outposts.js";
export { Sites } from "./resources/sites.js";
export { Tags } from "./resources/tags.js";

export { accessDeniedExceptionSchema, type AccessDeniedException } from "./models/access-denied-exception.js";
export {
  accessDeniedExceptionErrorSchema,
  type AccessDeniedExceptionError,
} from "./models/access-denied-exception-error.js";
export { AccessType, accessTypeSchema } from "./models/access-type.js";
export {
  AccessTypeS3OutpostsCreateEndpointRequest,
  accessTypeS3OutpostsCreateEndpointRequestSchema,
} from "./models/access-type-s3-outposts-create-endpoint-request.js";
export { addressSchema, type Address } from "./models/address.js";
export { AddressType, addressTypeSchema } from "./models/address-type.js";
export {
  AddressTypeGetSiteAddress,
  addressTypeGetSiteAddressSchema,
} from "./models/address-type-get-site-address.js";
export {
  AddressTypeVariantSppsnu,
  addressTypeVariantSppsnuSchema,
} from "./models/address-type-variant-sppsnu.js";
export { assetInfoSchema, type AssetInfo } from "./models/asset-info.js";
export { assetInstanceSchema, type AssetInstance } from "./models/asset-instance.js";
export {
  assetInstanceTypeCapacitySchema,
  type AssetInstanceTypeCapacity,
} from "./models/asset-instance-type-capacity.js";
export { assetLocationSchema, type AssetLocation } from "./models/asset-location.js";
export { AssetType, assetTypeSchema } from "./models/asset-type.js";
export { AssetTypeFilter, assetTypeFilterSchema } from "./models/asset-type-filter.js";
export { AwsServiceFilter, awsServiceFilterSchema } from "./models/aws-service-filter.js";
export { AwsServiceName, awsServiceNameSchema } from "./models/aws-service-name.js";
export {
  AwsServiceNameBlockingInstance,
  awsServiceNameBlockingInstanceSchema,
} from "./models/aws-service-name-blocking-instance.js";
export { blockingInstanceSchema, type BlockingInstance } from "./models/blocking-instance.js";
export { BlockingResourceType, blockingResourceTypeSchema } from "./models/blocking-resource-type.js";
export { capacitySummarySchema, type CapacitySummary } from "./models/capacity-summary.js";
export { capacityTaskFailureSchema, type CapacityTaskFailure } from "./models/capacity-task-failure.js";
export { CapacityTaskStatus, capacityTaskStatusSchema } from "./models/capacity-task-status.js";
export {
  CapacityTaskStatusFilter,
  capacityTaskStatusFilterSchema,
} from "./models/capacity-task-status-filter.js";
export {
  CapacityTaskStatusGetCapacityTaskOutput,
  capacityTaskStatusGetCapacityTaskOutputSchema,
} from "./models/capacity-task-status-get-capacity-task-output.js";
export {
  CapacityTaskStatusStartCapacityTaskOutput,
  capacityTaskStatusStartCapacityTaskOutputSchema,
} from "./models/capacity-task-status-start-capacity-task-output.js";
export { capacityTaskSummarySchema, type CapacityTaskSummary } from "./models/capacity-task-summary.js";
export { catalogItemSchema, type CatalogItem } from "./models/catalog-item.js";
export { computeAttributesSchema, type ComputeAttributes } from "./models/compute-attributes.js";
export { conflictExceptionSchema, type ConflictException } from "./models/conflict-exception.js";
export {
  conflictExceptionErrorSchema,
  type ConflictExceptionError,
} from "./models/conflict-exception-error.js";
export { connectionDetailsSchema, type ConnectionDetails } from "./models/connection-details.js";
export { connectionsRequestSchema, type ConnectionsRequest } from "./models/connections-request.js";
export { createEndpointResultSchema, type CreateEndpointResult } from "./models/create-endpoint-result.js";
export { createOrderOutputSchema, type CreateOrderOutput } from "./models/create-order-output.js";
export { createOutpostOutputSchema, type CreateOutpostOutput } from "./models/create-outpost-output.js";
export {
  createPrivateConnectivityConfigOutputSchema,
  type CreatePrivateConnectivityConfigOutput,
} from "./models/create-private-connectivity-config-output.js";
export { createQuoteOutputSchema, type CreateQuoteOutput } from "./models/create-quote-output.js";
export { createRenewalOutputSchema, type CreateRenewalOutput } from "./models/create-renewal-output.js";
export { createSiteOutputSchema, type CreateSiteOutput } from "./models/create-site-output.js";
export { Currency, currencySchema } from "./models/currency.js";
export { CurrencySubscription, currencySubscriptionSchema } from "./models/currency-subscription.js";
export {
  CurrencySubscriptionPricingDetails,
  currencySubscriptionPricingDetailsSchema,
} from "./models/currency-subscription-pricing-details.js";
export {
  detailedInstanceTypeItemSchema,
  type DetailedInstanceTypeItem,
} from "./models/detailed-instance-type-item.js";
export { ec2CapacitySchema, type Ec2Capacity } from "./models/ec2-capacity.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { failedReasonSchema, type FailedReason } from "./models/failed-reason.js";
export { FiberOpticCableType, fiberOpticCableTypeSchema } from "./models/fiber-optic-cable-type.js";
export {
  FiberOpticCableTypeSitesRackPhysicalPropertiesRequest,
  fiberOpticCableTypeSitesRackPhysicalPropertiesRequestSchema,
} from "./models/fiber-optic-cable-type-sites-rack-physical-properties-request.js";
export { FormFactor, formFactorSchema } from "./models/form-factor.js";
export { formFactorConfigSchema, type FormFactorConfig } from "./models/form-factor-config.js";
export { Generation, generationSchema } from "./models/generation.js";
export {
  getCapacityTaskOutputSchema,
  type GetCapacityTaskOutput,
} from "./models/get-capacity-task-output.js";
export { getCatalogItemOutputSchema, type GetCatalogItemOutput } from "./models/get-catalog-item-output.js";
export { getConnectionResponseSchema, type GetConnectionResponse } from "./models/get-connection-response.js";
export { getOrderOutputSchema, type GetOrderOutput } from "./models/get-order-output.js";
export {
  getOutpostBillingInformationOutputSchema,
  type GetOutpostBillingInformationOutput,
} from "./models/get-outpost-billing-information-output.js";
export {
  getOutpostInstanceTypesOutputSchema,
  type GetOutpostInstanceTypesOutput,
} from "./models/get-outpost-instance-types-output.js";
export { getOutpostOutputSchema, type GetOutpostOutput } from "./models/get-outpost-output.js";
export {
  getOutpostSupportedInstanceTypesOutputSchema,
  type GetOutpostSupportedInstanceTypesOutput,
} from "./models/get-outpost-supported-instance-types-output.js";
export {
  getPrivateConnectivityConfigOutputSchema,
  type GetPrivateConnectivityConfigOutput,
} from "./models/get-private-connectivity-config-output.js";
export { getQuoteOutputSchema, type GetQuoteOutput } from "./models/get-quote-output.js";
export {
  getRenewalPricingOutputSchema,
  type GetRenewalPricingOutput,
} from "./models/get-renewal-pricing-output.js";
export { getSiteAddressOutputSchema, type GetSiteAddressOutput } from "./models/get-site-address-output.js";
export { getSiteOutputSchema, type GetSiteOutput } from "./models/get-site-output.js";
export { instanceTypeCapacitySchema, type InstanceTypeCapacity } from "./models/instance-type-capacity.js";
export { instanceTypeItemSchema, type InstanceTypeItem } from "./models/instance-type-item.js";
export { instancesToExcludeSchema, type InstancesToExclude } from "./models/instances-to-exclude.js";
export {
  internalServerExceptionSchema,
  type InternalServerException,
} from "./models/internal-server-exception.js";
export {
  internalServerExceptionErrorSchema,
  type InternalServerExceptionError,
} from "./models/internal-server-exception-error.js";
export { ItemClassFilter, itemClassFilterSchema } from "./models/item-class-filter.js";
export { ItemStatus, itemStatusSchema } from "./models/item-status.js";
export { lineItemSchema, type LineItem } from "./models/line-item.js";
export {
  lineItemAssetInformationSchema,
  type LineItemAssetInformation,
} from "./models/line-item-asset-information.js";
export { lineItemRequestSchema, type LineItemRequest } from "./models/line-item-request.js";
export {
  listAssetInstancesOutputSchema,
  type ListAssetInstancesOutput,
} from "./models/list-asset-instances-output.js";
export { listAssetsOutputSchema, type ListAssetsOutput } from "./models/list-assets-output.js";
export {
  listBlockingInstancesForCapacityTaskOutputSchema,
  type ListBlockingInstancesForCapacityTaskOutput,
} from "./models/list-blocking-instances-for-capacity-task-output.js";
export {
  listCapacityTasksOutputSchema,
  type ListCapacityTasksOutput,
} from "./models/list-capacity-tasks-output.js";
export {
  listCatalogItemsOutputSchema,
  type ListCatalogItemsOutput,
} from "./models/list-catalog-items-output.js";
export { listEndpointsResultSchema, type ListEndpointsResult } from "./models/list-endpoints-result.js";
export {
  listOrderableInstanceTypesOutputSchema,
  type ListOrderableInstanceTypesOutput,
} from "./models/list-orderable-instance-types-output.js";
export { listOrdersOutputSchema, type ListOrdersOutput } from "./models/list-orders-output.js";
export { listOutpostsOutputSchema, type ListOutpostsOutput } from "./models/list-outposts-output.js";
export {
  listOutpostsWithS3ResultSchema,
  type ListOutpostsWithS3Result,
} from "./models/list-outposts-with-s3-result.js";
export { listQuotesOutputSchema, type ListQuotesOutput } from "./models/list-quotes-output.js";
export {
  listSharedEndpointsResultSchema,
  type ListSharedEndpointsResult,
} from "./models/list-shared-endpoints-result.js";
export { listSitesOutputSchema, type ListSitesOutput } from "./models/list-sites-output.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export {
  MaximumSupportedWeightLbs,
  maximumSupportedWeightLbsSchema,
} from "./models/maximum-supported-weight-lbs.js";
export {
  MaximumSupportedWeightLbsSitesRackPhysicalPropertiesRequest,
  maximumSupportedWeightLbsSitesRackPhysicalPropertiesRequestSchema,
} from "./models/maximum-supported-weight-lbs-sites-rack-physical-properties-request.js";
export { networkInterfaceSchema, type NetworkInterface } from "./models/network-interface.js";
export { notFoundExceptionSchema, type NotFoundException } from "./models/not-found-exception.js";
export {
  notFoundExceptionErrorSchema,
  type NotFoundExceptionError,
} from "./models/not-found-exception-error.js";
export { OpticalStandard, opticalStandardSchema } from "./models/optical-standard.js";
export {
  OpticalStandardSitesRackPhysicalPropertiesRequest,
  opticalStandardSitesRackPhysicalPropertiesRequestSchema,
} from "./models/optical-standard-sites-rack-physical-properties-request.js";
export { orderSchema, type Order } from "./models/order.js";
export { orderSummarySchema, type OrderSummary } from "./models/order-summary.js";
export { OrderType, orderTypeSchema } from "./models/order-type.js";
export { orderingRequirementSchema, type OrderingRequirement } from "./models/ordering-requirement.js";
export {
  OrderingRequirementType,
  orderingRequirementTypeSchema,
} from "./models/ordering-requirement-type.js";
export { ordersRequestSchema, type OrdersRequest } from "./models/orders-request.js";
export { outpostSchema, type Outpost } from "./models/outpost.js";
export { OutpostGeneration, outpostGenerationSchema } from "./models/outpost-generation.js";
export {
  OutpostGenerationFilter,
  outpostGenerationFilterSchema,
} from "./models/outpost-generation-filter.js";
export {
  outpostOfflineExceptionSchema,
  type OutpostOfflineException,
} from "./models/outpost-offline-exception.js";
export {
  outpostOfflineExceptionErrorSchema,
  type OutpostOfflineExceptionError,
} from "./models/outpost-offline-exception-error.js";
export {
  outpostsCapacityRequestSchema,
  type OutpostsCapacityRequest,
} from "./models/outposts-capacity-request.js";
export {
  outpostsDecommissionRequestSchema,
  type OutpostsDecommissionRequest,
} from "./models/outposts-decommission-request.js";
export {
  outpostsPrivateConnectivityRequestSchema,
  type OutpostsPrivateConnectivityRequest,
} from "./models/outposts-private-connectivity-request.js";
export { outpostsRequestSchema, type OutpostsRequest } from "./models/outposts-request.js";
export {
  outpostsRequestUpdateOutpostSchema,
  type OutpostsRequestUpdateOutpost,
} from "./models/outposts-request-update-outpost.js";
export { PaymentOption, paymentOptionSchema } from "./models/payment-option.js";
export {
  PaymentOptionAwsOutpostsOrdersApi,
  paymentOptionAwsOutpostsOrdersApiSchema,
} from "./models/payment-option-aws-outposts-orders-api.js";
export {
  PaymentOptionOrdersRequest,
  paymentOptionOrdersRequestSchema,
} from "./models/payment-option-orders-request.js";
export { PaymentTerm, paymentTermSchema } from "./models/payment-term.js";
export {
  PaymentTermOrdersRequest,
  paymentTermOrdersRequestSchema,
} from "./models/payment-term-orders-request.js";
export { PowerConnector, powerConnectorSchema } from "./models/power-connector.js";
export {
  PowerConnectorSitesRackPhysicalPropertiesRequest,
  powerConnectorSitesRackPhysicalPropertiesRequestSchema,
} from "./models/power-connector-sites-rack-physical-properties-request.js";
export { PowerDrawKva, powerDrawKvaSchema } from "./models/power-draw-kva.js";
export {
  PowerDrawKvaSitesRackPhysicalPropertiesRequest,
  powerDrawKvaSitesRackPhysicalPropertiesRequestSchema,
} from "./models/power-draw-kva-sites-rack-physical-properties-request.js";
export { PowerFeedDrop, powerFeedDropSchema } from "./models/power-feed-drop.js";
export {
  PowerFeedDropSitesRackPhysicalPropertiesRequest,
  powerFeedDropSitesRackPhysicalPropertiesRequestSchema,
} from "./models/power-feed-drop-sites-rack-physical-properties-request.js";
export { PowerPhase, powerPhaseSchema } from "./models/power-phase.js";
export {
  PowerPhaseSitesRackPhysicalPropertiesRequest,
  powerPhaseSitesRackPhysicalPropertiesRequestSchema,
} from "./models/power-phase-sites-rack-physical-properties-request.js";
export { pricingOptionSchema, type PricingOption } from "./models/pricing-option.js";
export { PricingResult, pricingResultSchema } from "./models/pricing-result.js";
export { PricingType, pricingTypeSchema } from "./models/pricing-type.js";
export {
  privateConnectivityConfigSchema,
  type PrivateConnectivityConfig,
} from "./models/private-connectivity-config.js";
export {
  PrivateConnectivityStatus,
  privateConnectivityStatusSchema,
} from "./models/private-connectivity-status.js";
export { quoteSchema, type Quote } from "./models/quote.js";
export { quoteCapacitySchema, type QuoteCapacity } from "./models/quote-capacity.js";
export { QuoteCapacityType, quoteCapacityTypeSchema } from "./models/quote-capacity-type.js";
export { quoteConstraintSchema, type QuoteConstraint } from "./models/quote-constraint.js";
export { QuoteConstraintType, quoteConstraintTypeSchema } from "./models/quote-constraint-type.js";
export { quoteOptionSchema, type QuoteOption } from "./models/quote-option.js";
export { quoteSpecificationSchema, type QuoteSpecification } from "./models/quote-specification.js";
export { QuoteSpecificationType, quoteSpecificationTypeSchema } from "./models/quote-specification-type.js";
export { QuoteStatus, quoteStatusSchema } from "./models/quote-status.js";
export {
  QuoteStatusQuoteSummary,
  quoteStatusQuoteSummarySchema,
} from "./models/quote-status-quote-summary.js";
export { quoteSummarySchema, type QuoteSummary } from "./models/quote-summary.js";
export { quotesRequestSchema, type QuotesRequest } from "./models/quotes-request.js";
export {
  quotesRequestUpdateQuoteSchema,
  type QuotesRequestUpdateQuote,
} from "./models/quotes-request-update-quote.js";
export {
  rackPhysicalPropertiesSchema,
  type RackPhysicalProperties,
} from "./models/rack-physical-properties.js";
export { RackScalingType, rackScalingTypeSchema } from "./models/rack-scaling-type.js";
export {
  RackScalingTypeAwsOutpostsOutpostsApi,
  rackScalingTypeAwsOutpostsOutpostsApiSchema,
} from "./models/rack-scaling-type-aws-outposts-outposts-api.js";
export {
  rackSpecificationDetailsSchema,
  type RackSpecificationDetails,
} from "./models/rack-specification-details.js";
export { RackUnitHeight, rackUnitHeightSchema } from "./models/rack-unit-height.js";
export {
  RackUnitHeightServerSpecificationDetails,
  rackUnitHeightServerSpecificationDetailsSchema,
} from "./models/rack-unit-height-server-specification-details.js";
export { RackUse, rackUseSchema } from "./models/rack-use.js";
export { renewalsRequestSchema, type RenewalsRequest } from "./models/renewals-request.js";
export { RequestedPaymentOption, requestedPaymentOptionSchema } from "./models/requested-payment-option.js";
export { RequestedPaymentTerm, requestedPaymentTermSchema } from "./models/requested-payment-term.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { ResourceType, resourceTypeSchema } from "./models/resource-type.js";
export {
  s3OutpostsCreateEndpointRequestSchema,
  type S3OutpostsCreateEndpointRequest,
} from "./models/s3-outposts-create-endpoint-request.js";
export {
  s3OutpostsConflictExceptionSchema,
  type S3OutpostsConflictException,
} from "./models/s3-outposts-conflict-exception.js";
export {
  s3OutpostsConflictExceptionErrorSchema,
  type S3OutpostsConflictExceptionError,
} from "./models/s3-outposts-conflict-exception-error.js";
export { s3OutpostsOutpostSchema, type S3OutpostsOutpost } from "./models/s3-outposts-outpost.js";
export {
  serverSpecificationDetailsSchema,
  type ServerSpecificationDetails,
} from "./models/server-specification-details.js";
export { Service, serviceSchema } from "./models/service.js";
export {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "./models/service-quota-exceeded-exception.js";
export {
  serviceQuotaExceededExceptionErrorSchema,
  type ServiceQuotaExceededExceptionError,
} from "./models/service-quota-exceeded-exception-error.js";
export { ShipmentCarrier, shipmentCarrierSchema } from "./models/shipment-carrier.js";
export { shipmentInformationSchema, type ShipmentInformation } from "./models/shipment-information.js";
export { siteSchema, type Site } from "./models/site.js";
export { sitesAddressRequestSchema, type SitesAddressRequest } from "./models/sites-address-request.js";
export {
  sitesRackPhysicalPropertiesRequestSchema,
  type SitesRackPhysicalPropertiesRequest,
} from "./models/sites-rack-physical-properties-request.js";
export { sitesRequestSchema, type SitesRequest } from "./models/sites-request.js";
export {
  sitesRequestUpdateSiteSchema,
  type SitesRequestUpdateSite,
} from "./models/sites-request-update-site.js";
export {
  startCapacityTaskOutputSchema,
  type StartCapacityTaskOutput,
} from "./models/start-capacity-task-output.js";
export {
  startConnectionResponseSchema,
  type StartConnectionResponse,
} from "./models/start-connection-response.js";
export {
  startOutpostDecommissionOutputSchema,
  type StartOutpostDecommissionOutput,
} from "./models/start-outpost-decommission-output.js";
export { State, stateSchema } from "./models/state.js";
export { Status, statusSchema } from "./models/status.js";
export { StatusFilter, statusFilterSchema } from "./models/status-filter.js";
export {
  StatusAwsOutpostsOperationsApi,
  statusAwsOutpostsOperationsApiSchema,
} from "./models/status-aws-outposts-operations-api.js";
export {
  StatusAwsOutpostsOrdersApi,
  statusAwsOutpostsOrdersApiSchema,
} from "./models/status-aws-outposts-orders-api.js";
export {
  StatusAwsOutpostsQuotesApi,
  statusAwsOutpostsQuotesApiSchema,
} from "./models/status-aws-outposts-quotes-api.js";
export {
  StatusAwsOutpostsS3OutpostsApi,
  statusAwsOutpostsS3OutpostsApiSchema,
} from "./models/status-aws-outposts-s3-outposts-api.js";
export { StatusLineItem, statusLineItemSchema } from "./models/status-line-item.js";
export { subscriptionSchema, type Subscription } from "./models/subscription.js";
export {
  subscriptionPricingDetailsSchema,
  type SubscriptionPricingDetails,
} from "./models/subscription-pricing-details.js";
export { SubscriptionStatus, subscriptionStatusSchema } from "./models/subscription-status.js";
export { SubscriptionType, subscriptionTypeSchema } from "./models/subscription-type.js";
export { SupportedHardwareType, supportedHardwareTypeSchema } from "./models/supported-hardware-type.js";
export {
  SupportedHardwareTypeOutpostsRequest,
  supportedHardwareTypeOutpostsRequestSchema,
} from "./models/supported-hardware-type-outposts-request.js";
export { SupportedStorage, supportedStorageSchema } from "./models/supported-storage.js";
export { SupportedStorageFilter, supportedStorageFilterSchema } from "./models/supported-storage-filter.js";
export { tagsRequestSchema, type TagsRequest } from "./models/tags-request.js";
export {
  TaskActionOnBlockingInstances,
  taskActionOnBlockingInstancesSchema,
} from "./models/task-action-on-blocking-instances.js";
export {
  TaskActionOnBlockingInstancesOutpostsCapacityRequest,
  taskActionOnBlockingInstancesOutpostsCapacityRequestSchema,
} from "./models/task-action-on-blocking-instances-outposts-capacity-request.js";
export {
  TaskActionOnBlockingInstancesStartCapacityTaskOutput,
  taskActionOnBlockingInstancesStartCapacityTaskOutputSchema,
} from "./models/task-action-on-blocking-instances-start-capacity-task-output.js";
export { throttlingExceptionSchema, type ThrottlingException } from "./models/throttling-exception.js";
export {
  throttlingExceptionErrorSchema,
  type ThrottlingExceptionError,
} from "./models/throttling-exception-error.js";
export { Type, typeSchema } from "./models/type.js";
export { updateOutpostOutputSchema, type UpdateOutpostOutput } from "./models/update-outpost-output.js";
export { updateQuoteOutputSchema, type UpdateQuoteOutput } from "./models/update-quote-output.js";
export {
  updateSiteAddressOutputSchema,
  type UpdateSiteAddressOutput,
} from "./models/update-site-address-output.js";
export { updateSiteOutputSchema, type UpdateSiteOutput } from "./models/update-site-output.js";
export {
  updateSiteRackPhysicalPropertiesOutputSchema,
  type UpdateSiteRackPhysicalPropertiesOutput,
} from "./models/update-site-rack-physical-properties-output.js";
export { UplinkCount, uplinkCountSchema } from "./models/uplink-count.js";
export {
  UplinkCountSitesRackPhysicalPropertiesRequest,
  uplinkCountSitesRackPhysicalPropertiesRequestSchema,
} from "./models/uplink-count-sites-rack-physical-properties-request.js";
export { UplinkGbps, uplinkGbpsSchema } from "./models/uplink-gbps.js";
export {
  UplinkGbpsSitesRackPhysicalPropertiesRequest,
  uplinkGbpsSitesRackPhysicalPropertiesRequestSchema,
} from "./models/uplink-gbps-sites-rack-physical-properties-request.js";
export { validationExceptionSchema, type ValidationException } from "./models/validation-exception.js";
export {
  validationExceptionErrorSchema,
  type ValidationExceptionError,
} from "./models/validation-exception-error.js";
export { vpcInformationSchema, type VpcInformation } from "./models/vpc-information.js";

export {
  CoreError as AmazonOutpostsError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
