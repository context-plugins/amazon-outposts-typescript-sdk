<!-- Generated file — do not edit; regenerated with the SDK. -->

# S3Outposts — operations

Accessor: `client.s3Outposts` · Source: `src/resources/s3-outposts.ts` · 5 operations · Request and error types: namespace `S3Outposts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEndpoint

- **Server**: `defaultAwsOutpostsS3OutpostsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createEndpoint(request?: S3Outposts.CreateEndpointRequest, options?: RequestOptions): ApiPromise<CreateEndpointResult, S3Outposts.CreateEndpointError>`
- **Wire**: `POST /S3Outposts/CreateEndpoint`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateEndpointResult`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `S3Outposts.CreateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"s3OutpostsConflictException"` [409] `S3OutpostsConflictException` · `"internalServerException"` [500] `InternalServerException` · `"outpostOfflineException"` [400] `OutpostOfflineException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Outposts.CreateEndpointRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `S3OutpostsCreateEndpointRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `S3OutpostsCreateEndpointRequest` | `s3OutpostsCreateEndpointRequestSchema` | `src/models/s3-outposts-create-endpoint-request.ts` |
| `CreateEndpointResult` | `createEndpointResultSchema` | `src/models/create-endpoint-result.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `S3OutpostsConflictException` | `s3OutpostsConflictExceptionSchema` | `src/models/s3-outposts-conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `OutpostOfflineException` | `outpostOfflineExceptionSchema` | `src/models/outpost-offline-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteEndpoint

- **Server**: `defaultAwsOutpostsS3OutpostsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteEndpoint(request: S3Outposts.DeleteEndpointRequest, options?: RequestOptions): ApiPromise<string, S3Outposts.DeleteEndpointError>`
- **Wire**: `DELETE /S3Outposts/DeleteEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `S3Outposts.DeleteEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"outpostOfflineException"` [400] `OutpostOfflineException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Outposts.DeleteEndpointRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `endpointId` | `query` | `string` | yes |
| `outpostId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `OutpostOfflineException` | `outpostOfflineExceptionSchema` | `src/models/outpost-offline-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listEndpoints

- **Server**: `defaultAwsOutpostsS3OutpostsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEndpoints(request?: S3Outposts.ListEndpointsRequest, options?: RequestOptions): ApiPromise<ListEndpointsResult, S3Outposts.ListEndpointsError>`
- **Wire**: `GET /S3Outposts/ListEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListEndpointsResult`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `S3Outposts.ListEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Outposts.ListEndpointsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListEndpointsResult` | `listEndpointsResultSchema` | `src/models/list-endpoints-result.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listOutpostsWithS3

- **Server**: `defaultAwsOutpostsS3OutpostsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listOutpostsWithS3(request?: S3Outposts.ListOutpostsWithS3Request, options?: RequestOptions): ApiPromise<ListOutpostsWithS3Result, S3Outposts.ListOutpostsWithS3Error>`
- **Wire**: `GET /S3Outposts/ListOutpostsWithS3`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOutpostsWithS3Result`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `S3Outposts.ListOutpostsWithS3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Outposts.ListOutpostsWithS3Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOutpostsWithS3Result` | `listOutpostsWithS3ResultSchema` | `src/models/list-outposts-with-s3-result.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listSharedEndpoints

- **Server**: `defaultAwsOutpostsS3OutpostsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listSharedEndpoints(request: S3Outposts.ListSharedEndpointsRequest, options?: RequestOptions): ApiPromise<ListSharedEndpointsResult, S3Outposts.ListSharedEndpointsError>`
- **Wire**: `GET /S3Outposts/ListSharedEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSharedEndpointsResult`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `S3Outposts.ListSharedEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `S3Outposts.ListSharedEndpointsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `outpostId` | `query` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSharedEndpointsResult` | `listSharedEndpointsResultSchema` | `src/models/list-shared-endpoints-result.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

