<!-- Generated file — do not edit; regenerated with the SDK. -->

# Catalog — operations

Accessor: `client.catalog` · Source: `src/resources/catalog.ts` · 2 operations · Request and error types: namespace `Catalog`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getCatalogItem

- **Signature**: `getCatalogItem(request: Catalog.GetCatalogItemRequest, options?: RequestOptions): ApiPromise<GetCatalogItemOutput, Catalog.GetCatalogItemError>`
- **Wire**: `GET /catalog/item/{CatalogItemId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetCatalogItemOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Catalog.GetCatalogItemError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Catalog.GetCatalogItemRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `catalogItemId` | `path` | `CatalogItemId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetCatalogItemOutput` | `getCatalogItemOutputSchema` | `src/models/get-catalog-item-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCatalogItems

- **Signature**: `listCatalogItems(request?: Catalog.ListCatalogItemsRequest, options?: RequestOptions): ApiPromise<ListCatalogItemsOutput, Catalog.ListCatalogItemsError>`
- **Wire**: `GET /catalog/items`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListCatalogItemsOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Catalog.ListCatalogItemsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Catalog.ListCatalogItemsRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `itemClassFilter` | `query` | `ItemClassFilter` | `ItemClassFilter[]` | no |
| `supportedStorageFilter` | `query` | `SupportedStorageFilter` | `SupportedStorageFilter[]` | no |
| `ec2FamilyFilter` | `query` | `EC2FamilyFilter` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ItemClassFilter` | `itemClassFilterSchema` | `src/models/item-class-filter.ts` |
| `SupportedStorageFilter` | `supportedStorageFilterSchema` | `src/models/supported-storage-filter.ts` |
| `ListCatalogItemsOutput` | `listCatalogItemsOutputSchema` | `src/models/list-catalog-items-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

