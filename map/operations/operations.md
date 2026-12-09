<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 12 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createPrivateConnectivityConfig

- **Signature**: `createPrivateConnectivityConfig(request: Operations.CreatePrivateConnectivityConfigRequest, options?: RequestOptions): ApiPromise<CreatePrivateConnectivityConfigOutput, Operations.CreatePrivateConnectivityConfigError>`
- **Wire**: `POST /outposts/{OutpostId}/privateConnectivity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreatePrivateConnectivityConfigOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.CreatePrivateConnectivityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreatePrivateConnectivityConfigRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |
| `body` | `body` | — | `OutpostsPrivateConnectivityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostsPrivateConnectivityRequest` | `outpostsPrivateConnectivityRequestSchema` | `src/models/outposts-private-connectivity-request.ts` |
| `CreatePrivateConnectivityConfigOutput` | `createPrivateConnectivityConfigOutputSchema` | `src/models/create-private-connectivity-config-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createRenewal

- **Signature**: `createRenewal(request?: Operations.CreateRenewalRequest, options?: RequestOptions): ApiPromise<CreateRenewalOutput, Operations.CreateRenewalError>`
- **Wire**: `POST /renewals`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateRenewalOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.CreateRenewalError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateRenewalRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `RenewalsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RenewalsRequest` | `renewalsRequestSchema` | `src/models/renewals-request.ts` |
| `CreateRenewalOutput` | `createRenewalOutputSchema` | `src/models/create-renewal-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getOutpostBillingInformation

- **Signature**: `getOutpostBillingInformation(request: Operations.GetOutpostBillingInformationRequest, options?: RequestOptions): ApiPromise<GetOutpostBillingInformationOutput, Operations.GetOutpostBillingInformationError>`
- **Wire**: `GET /outpost/{OutpostIdentifier}/billing-information`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOutpostBillingInformationOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.GetOutpostBillingInformationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOutpostBillingInformationRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOutpostBillingInformationOutput` | `getOutpostBillingInformationOutputSchema` | `src/models/get-outpost-billing-information-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |

### getOutpostSupportedInstanceTypes

- **Signature**: `getOutpostSupportedInstanceTypes(request: Operations.GetOutpostSupportedInstanceTypesRequest, options?: RequestOptions): ApiPromise<GetOutpostSupportedInstanceTypesOutput, Operations.GetOutpostSupportedInstanceTypesError>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/supportedInstanceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOutpostSupportedInstanceTypesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.GetOutpostSupportedInstanceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetOutpostSupportedInstanceTypesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `orderId` | `query` | `OrderId` | `string` | no |
| `assetId` | `query` | `AssetId` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOutpostSupportedInstanceTypesOutput` | `getOutpostSupportedInstanceTypesOutputSchema` | `src/models/get-outpost-supported-instance-types-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getPrivateConnectivityConfig

- **Signature**: `getPrivateConnectivityConfig(request: Operations.GetPrivateConnectivityConfigRequest, options?: RequestOptions): ApiPromise<GetPrivateConnectivityConfigOutput, Operations.GetPrivateConnectivityConfigError>`
- **Wire**: `GET /outposts/{OutpostId}/privateConnectivity`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetPrivateConnectivityConfigOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.GetPrivateConnectivityConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetPrivateConnectivityConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetPrivateConnectivityConfigOutput` | `getPrivateConnectivityConfigOutputSchema` | `src/models/get-private-connectivity-config-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getRenewalPricing

- **Signature**: `getRenewalPricing(request: Operations.GetRenewalPricingRequest, options?: RequestOptions): ApiPromise<GetRenewalPricingOutput, Operations.GetRenewalPricingError>`
- **Wire**: `GET /outpost/{OutpostIdentifier}/renewal-pricing`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetRenewalPricingOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.GetRenewalPricingError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetRenewalPricingRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetRenewalPricingOutput` | `getRenewalPricingOutputSchema` | `src/models/get-renewal-pricing-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSiteAddress

- **Signature**: `getSiteAddress(request: Operations.GetSiteAddressRequest, options?: RequestOptions): ApiPromise<GetSiteAddressOutput, Operations.GetSiteAddressError>`
- **Wire**: `GET /sites/{SiteId}/address`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteAddressOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.GetSiteAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetSiteAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |
| `addressType` | `query` | `AddressType` | `AddressTypeGetSiteAddress` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AddressTypeGetSiteAddress` | `addressTypeGetSiteAddressSchema` | `src/models/address-type-get-site-address.ts` |
| `GetSiteAddressOutput` | `getSiteAddressOutputSchema` | `src/models/get-site-address-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssetInstances

- **Signature**: `listAssetInstances(request: Operations.ListAssetInstancesRequest, options?: RequestOptions): ApiPromise<ListAssetInstancesOutput, Operations.ListAssetInstancesError>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/assetInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetInstancesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.ListAssetInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssetInstancesRequest` (7):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `assetIdFilter` | `query` | `AssetIdFilter` | `string[]` | no |
| `instanceTypeFilter` | `query` | `InstanceTypeFilter` | `string[]` | no |
| `accountIdFilter` | `query` | `AccountIdFilter` | `string[]` | no |
| `awsServiceFilter` | `query` | `AwsServiceFilter` | `AwsServiceFilter[]` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AwsServiceFilter` | `awsServiceFilterSchema` | `src/models/aws-service-filter.ts` |
| `ListAssetInstancesOutput` | `listAssetInstancesOutputSchema` | `src/models/list-asset-instances-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssets

- **Signature**: `listAssets(request: Operations.ListAssetsRequest, options?: RequestOptions): ApiPromise<ListAssetsOutput, Operations.ListAssetsError>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetsOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.ListAssetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssetsRequest` (6):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `hostIdFilter` | `query` | `HostIdFilter` | `string[]` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `statusFilter` | `query` | `StatusFilter` | `StatusFilter[]` | no |
| `assetTypeFilter` | `query` | `AssetTypeFilter` | `AssetTypeFilter[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusFilter` | `statusFilterSchema` | `src/models/status-filter.ts` |
| `AssetTypeFilter` | `assetTypeFilterSchema` | `src/models/asset-type-filter.ts` |
| `ListAssetsOutput` | `listAssetsOutputSchema` | `src/models/list-assets-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listBlockingInstancesForCapacityTask

- **Signature**: `listBlockingInstancesForCapacityTask(request: Operations.ListBlockingInstancesForCapacityTaskRequest, options?: RequestOptions): ApiPromise<ListBlockingInstancesForCapacityTaskOutput, Operations.ListBlockingInstancesForCapacityTaskError>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}/blockingInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListBlockingInstancesForCapacityTaskOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.ListBlockingInstancesForCapacityTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListBlockingInstancesForCapacityTaskRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `capacityTaskId` | `path` | `CapacityTaskId` | `string` | yes |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListBlockingInstancesForCapacityTaskOutput` | `listBlockingInstancesForCapacityTaskOutputSchema` | `src/models/list-blocking-instances-for-capacity-task-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listOrderableInstanceTypes

- **Signature**: `listOrderableInstanceTypes(request?: Operations.ListOrderableInstanceTypesRequest, options?: RequestOptions): ApiPromise<ListOrderableInstanceTypesOutput, Operations.ListOrderableInstanceTypesError>`
- **Wire**: `GET /instanceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOrderableInstanceTypesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.ListOrderableInstanceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListOrderableInstanceTypesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostGenerationFilter` | `query` | `OutpostGenerationFilter` | `OutpostGenerationFilter` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostGenerationFilter` | `outpostGenerationFilterSchema` | `src/models/outpost-generation-filter.ts` |
| `ListOrderableInstanceTypesOutput` | `listOrderableInstanceTypesOutputSchema` | `src/models/list-orderable-instance-types-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startOutpostDecommission

- **Signature**: `startOutpostDecommission(request: Operations.StartOutpostDecommissionRequest, options?: RequestOptions): ApiPromise<StartOutpostDecommissionOutput, Operations.StartOutpostDecommissionError>`
- **Wire**: `POST /outposts/{OutpostIdentifier}/decommission`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOutpostDecommissionOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Operations.StartOutpostDecommissionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartOutpostDecommissionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `body` | `body` | — | `OutpostsDecommissionRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostsDecommissionRequest` | `outpostsDecommissionRequestSchema` | `src/models/outposts-decommission-request.ts` |
| `StartOutpostDecommissionOutput` | `startOutpostDecommissionOutputSchema` | `src/models/start-outpost-decommission-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

