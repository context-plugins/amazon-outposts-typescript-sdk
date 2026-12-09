<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListOrders — operations

Accessor: `client.listOrders` · Source: `src/resources/list-orders.ts` · 1 operation · Request and error types: namespace `ListOrders`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listOrders

- **Signature**: `listOrders(request?: ListOrders.ListOrdersRequest, options?: RequestOptions): ApiPromise<ListOrdersOutput, ListOrders.ListOrdersError>`
- **Wire**: `GET /list-orders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListOrdersOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `ListOrders.ListOrdersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListOrders.ListOrdersRequest` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `outpostIdentifierFilter` | `query` | `OutpostIdentifierFilter` | `string` | no |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListOrdersOutput` | `listOrdersOutputSchema` | `src/models/list-orders-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

