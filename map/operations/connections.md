<!-- Generated file — do not edit; regenerated with the SDK. -->

# Connections — operations

Accessor: `client.connections` · Source: `src/resources/connections.ts` · 2 operations · Request and error types: namespace `Connections`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getConnection

- **Signature**: `getConnection(request: Connections.GetConnectionRequest, options?: RequestOptions): ApiPromise<GetConnectionResponse, Connections.GetConnectionError>`
- **Wire**: `GET /connections/{ConnectionId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetConnectionResponse`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Connections.GetConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.GetConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `connectionId` | `path` | `ConnectionId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetConnectionResponse` | `getConnectionResponseSchema` | `src/models/get-connection-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startConnection

- **Signature**: `startConnection(request?: Connections.StartConnectionRequest, options?: RequestOptions): ApiPromise<StartConnectionResponse, Connections.StartConnectionError>`
- **Wire**: `POST /connections`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartConnectionResponse`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Connections.StartConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Connections.StartConnectionRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectionsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectionsRequest` | `connectionsRequestSchema` | `src/models/connections-request.ts` |
| `StartConnectionResponse` | `startConnectionResponseSchema` | `src/models/start-connection-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

