<!-- Generated file — do not edit; regenerated with the SDK. -->

# Quotes — operations

Accessor: `client.quotes` · Source: `src/resources/quotes.ts` · 5 operations · Request and error types: namespace `Quotes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-outposts`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createQuote

- **Signature**: `createQuote(request?: Quotes.CreateQuoteRequest, options?: RequestOptions): ApiPromise<CreateQuoteOutput, Quotes.CreateQuoteError>`
- **Wire**: `POST /quotes`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateQuoteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Quotes.CreateQuoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Quotes.CreateQuoteRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `QuotesRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QuotesRequest` | `quotesRequestSchema` | `src/models/quotes-request.ts` |
| `CreateQuoteOutput` | `createQuoteOutputSchema` | `src/models/create-quote-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteQuote

- **Signature**: `deleteQuote(request: Quotes.DeleteQuoteRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Quotes.DeleteQuoteError>`
- **Wire**: `DELETE /quotes/{QuoteIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Quotes.DeleteQuoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Quotes.DeleteQuoteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `quoteIdentifier` | `path` | `QuoteIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getQuote

- **Signature**: `getQuote(request: Quotes.GetQuoteRequest, options?: RequestOptions): ApiPromise<GetQuoteOutput, Quotes.GetQuoteError>`
- **Wire**: `GET /quotes/{QuoteIdentifier}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetQuoteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Quotes.GetQuoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Quotes.GetQuoteRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `quoteIdentifier` | `path` | `QuoteIdentifier` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetQuoteOutput` | `getQuoteOutputSchema` | `src/models/get-quote-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listQuotes

- **Signature**: `listQuotes(request?: Quotes.ListQuotesRequest, options?: RequestOptions): ApiPromise<ListQuotesOutput, Quotes.ListQuotesError>`
- **Wire**: `GET /quotes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListQuotesOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Quotes.ListQuotesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Quotes.ListQuotesRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `nextToken` | `query` | `NextToken` | `string` | no |
| `maxResults` | `query` | `MaxResults` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListQuotesOutput` | `listQuotesOutputSchema` | `src/models/list-quotes-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |

### updateQuote

- **Signature**: `updateQuote(request: Quotes.UpdateQuoteRequest, options?: RequestOptions): ApiPromise<UpdateQuoteOutput, Quotes.UpdateQuoteError>`
- **Wire**: `PATCH /quotes/{QuoteIdentifier}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateQuoteOutput`
- **Error**: `AmazonOutpostsError` with `kind: "api"`, an instance of `Quotes.UpdateQuoteError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"notFoundException"` [404] `NotFoundException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Quotes.UpdateQuoteRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `quoteIdentifier` | `path` | `QuoteIdentifier` | `string` | yes |
| `body` | `body` | — | `QuotesRequestUpdateQuote` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `QuotesRequestUpdateQuote` | `quotesRequestUpdateQuoteSchema` | `src/models/quotes-request-update-quote.ts` |
| `UpdateQuoteOutput` | `updateQuoteOutputSchema` | `src/models/update-quote-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

