<!-- Generated file — do not edit; regenerated with the SDK. -->

# Capacity — operations

Accessor: `client.capacity` · Source: `src/resources/capacity.ts` · 4 operations · Request and error types: namespace `Capacity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelCapacityTask

- **Signature**: `cancelCapacityTask(request: Capacity.CancelCapacityTaskRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Capacity.CancelCapacityTaskError>`
- **Wire**: `POST /outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Capacity.CancelCapacityTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capacity.CancelCapacityTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `capacityTaskId` | `path` | `CapacityTaskId` | `string` | yes |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCapacityTask

- **Signature**: `getCapacityTask(request: Capacity.GetCapacityTaskRequest, options?: RequestOptions): ApiPromise<GetCapacityTaskOutput, Capacity.GetCapacityTaskError>`
- **Wire**: `GET /outposts/{OutpostIdentifier}/capacity/{CapacityTaskId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCapacityTaskOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Capacity.GetCapacityTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capacity.GetCapacityTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `capacityTaskId` | `path` | `CapacityTaskId` | `string` | yes |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCapacityTaskOutput` | `getCapacityTaskOutputSchema` | `src/models/get-capacity-task-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCapacityTasks

- **Signature**: `listCapacityTasks(request?: Capacity.ListCapacityTasksRequest, options?: RequestOptions): ApiPromise<ListCapacityTasksOutput, Capacity.ListCapacityTasksError>`
- **Wire**: `GET /capacity/tasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCapacityTasksOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Capacity.ListCapacityTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capacity.ListCapacityTasksRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifierFilter` | `query` | `OutpostIdentifierFilter` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `capacityTaskStatusFilter` | `query` | `CapacityTaskStatusFilter` | `CapacityTaskStatusFilter[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CapacityTaskStatusFilter` | `capacityTaskStatusFilterSchema` | `src/models/capacity-task-status-filter.ts` |
| `ListCapacityTasksOutput` | `listCapacityTasksOutputSchema` | `src/models/list-capacity-tasks-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startCapacityTask

- **Signature**: `startCapacityTask(request: Capacity.StartCapacityTaskRequest, options?: RequestOptions): ApiPromise<StartCapacityTaskOutput, Capacity.StartCapacityTaskError>`
- **Wire**: `POST /outposts/{OutpostIdentifier}/capacity`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCapacityTaskOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Capacity.StartCapacityTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Capacity.StartCapacityTaskRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifier` | `path` | `OutpostIdentifier` | `string` | yes |
| `body` | `body` | — | `OutpostsCapacityRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OutpostsCapacityRequest` | `outpostsCapacityRequestSchema` | `src/models/outposts-capacity-request.ts` |
| `StartCapacityTaskOutput` | `startCapacityTaskOutputSchema` | `src/models/start-capacity-task-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

