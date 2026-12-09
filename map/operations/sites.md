<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sites — operations

Accessor: `client.sites` · Source: `src/resources/sites.ts` · 8 operations · Request and error types: namespace `Sites`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSite

- **Signature**: `createSite(request?: Sites.CreateSiteRequest, options?: RequestOptions): ApiPromise<CreateSiteOutput, Sites.CreateSiteError>`
- **Wire**: `POST /sites`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSiteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.CreateSiteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.CreateSiteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SitesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SitesRequest` | `sitesRequestSchema` | `src/models/sites-request.ts` |
| `CreateSiteOutput` | `createSiteOutputSchema` | `src/models/create-site-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteSite

- **Signature**: `deleteSite(request: Sites.DeleteSiteRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Sites.DeleteSiteError>`
- **Wire**: `DELETE /sites/{SiteId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.DeleteSiteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.DeleteSiteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSite

- **Signature**: `getSite(request: Sites.GetSiteRequest, options?: RequestOptions): ApiPromise<GetSiteOutput, Sites.GetSiteError>`
- **Wire**: `GET /sites/{SiteId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.GetSiteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.GetSiteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetSiteOutput` | `getSiteOutputSchema` | `src/models/get-site-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSiteAddress2

- **Signature**: `getSiteAddress2(request: Sites.GetSiteAddress2Request, options?: RequestOptions): ApiPromise<GetSiteAddressOutput, Sites.GetSiteAddress2Error>`
- **Wire**: `GET /sites/{SiteId}/address`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetSiteAddressOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.GetSiteAddress2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.GetSiteAddress2Request` (2):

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

### listSites

- **Signature**: `listSites(request?: Sites.ListSitesRequest, options?: RequestOptions): ApiPromise<ListSitesOutput, Sites.ListSitesError>`
- **Wire**: `GET /sites`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSitesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.ListSitesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.ListSitesRequest` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |
| `operatingAddressCountryCodeFilter` | `query` | `OperatingAddressCountryCodeFilter` | `string[]` | no |
| `operatingAddressStateOrRegionFilter` | `query` | `OperatingAddressStateOrRegionFilter` | `string[]` | no |
| `operatingAddressCityFilter` | `query` | `OperatingAddressCityFilter` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSitesOutput` | `listSitesOutputSchema` | `src/models/list-sites-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSite

- **Signature**: `updateSite(request: Sites.UpdateSiteRequest, options?: RequestOptions): ApiPromise<UpdateSiteOutput, Sites.UpdateSiteError>`
- **Wire**: `PATCH /sites/{SiteId}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSiteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.UpdateSiteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.UpdateSiteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |
| `body` | `body` | — | `SitesRequestUpdateSite` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SitesRequestUpdateSite` | `sitesRequestUpdateSiteSchema` | `src/models/sites-request-update-site.ts` |
| `UpdateSiteOutput` | `updateSiteOutputSchema` | `src/models/update-site-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSiteAddress

- **Signature**: `updateSiteAddress(request: Sites.UpdateSiteAddressRequest, options?: RequestOptions): ApiPromise<UpdateSiteAddressOutput, Sites.UpdateSiteAddressError>`
- **Wire**: `PUT /sites/{SiteId}/address`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSiteAddressOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.UpdateSiteAddressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.UpdateSiteAddressRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |
| `body` | `body` | — | `SitesAddressRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SitesAddressRequest` | `sitesAddressRequestSchema` | `src/models/sites-address-request.ts` |
| `UpdateSiteAddressOutput` | `updateSiteAddressOutputSchema` | `src/models/update-site-address-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateSiteRackPhysicalProperties

- **Signature**: `updateSiteRackPhysicalProperties(request: Sites.UpdateSiteRackPhysicalPropertiesRequest, options?: RequestOptions): ApiPromise<UpdateSiteRackPhysicalPropertiesOutput, Sites.UpdateSiteRackPhysicalPropertiesError>`
- **Wire**: `PATCH /sites/{SiteId}/rackPhysicalProperties`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateSiteRackPhysicalPropertiesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Sites.UpdateSiteRackPhysicalPropertiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sites.UpdateSiteRackPhysicalPropertiesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `siteId` | `path` | `SiteId` | `string` | yes |
| `body` | `body` | — | `SitesRackPhysicalPropertiesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SitesRackPhysicalPropertiesRequest` | `sitesRackPhysicalPropertiesRequestSchema` | `src/models/sites-rack-physical-properties-request.ts` |
| `UpdateSiteRackPhysicalPropertiesOutput` | `updateSiteRackPhysicalPropertiesOutputSchema` | `src/models/update-site-rack-physical-properties-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

