<!-- Generated file — do not edit; regenerated with the SDK. -->

# Outposts — operations

Accessor: `client.outposts` · Source: `src/resources/outposts.ts` · 7 operations · Request and error types: namespace `Outposts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createOutpost

- **Signature**: `createOutpost(request?: Outposts.CreateOutpostRequest, options?: RequestOptions): ApiPromise<CreateOutpostOutput, Outposts.CreateOutpostError>`
- **Wire**: `POST /outposts`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateOutpostOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.CreateOutpostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.CreateOutpostRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OutpostsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostsRequest` | `outpostsRequestSchema` | `src/models/outposts-request.ts` |
| `CreateOutpostOutput` | `createOutpostOutputSchema` | `src/models/create-outpost-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteOutpost

- **Signature**: `deleteOutpost(request: Outposts.DeleteOutpostRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Outposts.DeleteOutpostError>`
- **Wire**: `DELETE /outposts/{OutpostId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.DeleteOutpostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.DeleteOutpostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getOutpost

- **Signature**: `getOutpost(request: Outposts.GetOutpostRequest, options?: RequestOptions): ApiPromise<GetOutpostOutput, Outposts.GetOutpostError>`
- **Wire**: `GET /outposts/{OutpostId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOutpostOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.GetOutpostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.GetOutpostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOutpostOutput` | `getOutpostOutputSchema` | `src/models/get-outpost-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getOutpostInstanceTypes

- **Signature**: `getOutpostInstanceTypes(request: Outposts.GetOutpostInstanceTypesRequest, options?: RequestOptions): ApiPromise<GetOutpostInstanceTypesOutput, Outposts.GetOutpostInstanceTypesError>`
- **Wire**: `GET /outposts/{OutpostId}/instanceTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetOutpostInstanceTypesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.GetOutpostInstanceTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.GetOutpostInstanceTypesRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetOutpostInstanceTypesOutput` | `getOutpostInstanceTypesOutputSchema` | `src/models/get-outpost-instance-types-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listAssets2

- **Signature**: `listAssets2(request: Outposts.ListAssets2Request, options?: RequestOptions): ApiPromise<ListAssetsOutput, Outposts.ListAssets2Error>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/assets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListAssetsOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.ListAssets2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.ListAssets2Request` (6):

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

### listOutposts

- **Signature**: `listOutposts(request?: Outposts.ListOutpostsRequest, options?: RequestOptions): ApiPromise<ListOutpostsOutput, Outposts.ListOutpostsError>`
- **Wire**: `GET /outposts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOutpostsOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.ListOutpostsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.ListOutpostsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `lifeCycleStatusFilter` | `query` | `LifeCycleStatusFilter` | `string[]` | no |
| `availabilityZoneFilter` | `query` | `AvailabilityZoneFilter` | `string[]` | no |
| `availabilityZoneIdFilter` | `query` | `AvailabilityZoneIdFilter` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOutpostsOutput` | `listOutpostsOutputSchema` | `src/models/list-outposts-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateOutpost

- **Signature**: `updateOutpost(request: Outposts.UpdateOutpostRequest, options?: RequestOptions): ApiPromise<UpdateOutpostOutput, Outposts.UpdateOutpostError>`
- **Wire**: `PATCH /outposts/{OutpostId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateOutpostOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Outposts.UpdateOutpostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Outposts.UpdateOutpostRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostId` | `path` | `OutpostId` | `string` | yes |
| `body` | `body` | — | `OutpostsRequestUpdateOutpost` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostsRequestUpdateOutpost` | `outpostsRequestUpdateOutpostSchema` | `src/models/outposts-request-update-outpost.ts` |
| `UpdateOutpostOutput` | `updateOutpostOutputSchema` | `src/models/update-outpost-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

