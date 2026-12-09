# Reference

> Source: [AmazonOutpostsClient](src/client.ts)

## Capacity

> Source: [Capacity](src/resources/capacity.ts)

<details>
<summary><code>cancelCapacityTask(request: Capacity.CancelCapacityTaskRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Capacity.CancelCapacityTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the capacity task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capacity.cancelCapacityTask({
    capacityTaskId: "some example string",
    outpostIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Capacity.CancelCapacityTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacity
  .cancelCapacityTask({ capacityTaskId: "some example string", outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>capacityTaskId</code> | <code>string</code> | ID of the capacity task that you want to cancel. |
| <code>outpostIdentifier</code> | <code>string</code> | ID or ARN of the Outpost associated with the capacity task that you want to cancel. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacity.cancelCapacityTask(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Capacity.CancelCapacityTaskError](src/resources/capacity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacity.cancelCapacityTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Capacity.CancelCapacityTaskError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCapacityTask(request: Capacity.GetCapacityTaskRequest, options?: RequestOptions): ApiPromise&lt;GetCapacityTaskOutput, Capacity.GetCapacityTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details of the specified capacity task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capacity.getCapacityTask({
    capacityTaskId: "some example string",
    outpostIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetCapacityTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Capacity.GetCapacityTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacity
  .getCapacityTask({ capacityTaskId: "some example string", outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCapacityTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>capacityTaskId</code> | <code>string</code> | ID of the capacity task. |
| <code>outpostIdentifier</code> | <code>string</code> | ID or ARN of the Outpost associated with the specified capacity task. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacity.getCapacityTask(request)`

- **OnSuccess**: <code>[GetCapacityTaskOutput](src/models/get-capacity-task-output.ts)</code>
- **OnError**: throws <code>[Capacity.GetCapacityTaskError](src/resources/capacity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacity.getCapacityTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCapacityTaskOutput, Capacity.GetCapacityTaskError&gt;</code>, with `result.value` of type <code>[GetCapacityTaskOutput](src/models/get-capacity-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCapacityTasks(request?: Capacity.ListCapacityTasksRequest, options?: RequestOptions): ApiPromise&lt;ListCapacityTasksOutput, Capacity.ListCapacityTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the capacity tasks for your Amazon Web Services account. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capacity.listCapacityTasks();
  // TODO: Handle 'response' of type ListCapacityTasksOutput
} catch (err) {
  // TODO: Handle 'err' of type Capacity.ListCapacityTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacity.listCapacityTasks().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCapacityTasksOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifierFilter?</code> | <code>string</code> | Filters the results by an Outpost ID or an Outpost ARN. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>capacityTaskStatusFilter?</code> | <code>[CapacityTaskStatusFilter](src/models/capacity-task-status-filter.ts)[]</code> | A list of statuses. For example, REQUESTED or WAITING_FOR_EVACUATION. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacity.listCapacityTasks(request)`

- **OnSuccess**: <code>[ListCapacityTasksOutput](src/models/list-capacity-tasks-output.ts)</code>
- **OnError**: throws <code>[Capacity.ListCapacityTasksError](src/resources/capacity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacity.listCapacityTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCapacityTasksOutput, Capacity.ListCapacityTasksError&gt;</code>, with `result.value` of type <code>[ListCapacityTasksOutput](src/models/list-capacity-tasks-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCapacityTask(request: Capacity.StartCapacityTaskRequest, options?: RequestOptions): ApiPromise&lt;StartCapacityTaskOutput, Capacity.StartCapacityTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specified capacity task. You can have one active capacity task for each order and each Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.capacity.startCapacityTask({ outpostIdentifier: "some example string" });
  // TODO: Handle 'response' of type StartCapacityTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Capacity.StartCapacityTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.capacity
  .startCapacityTask({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartCapacityTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outposts associated with the specified capacity task. |
| <code>body?</code> | <code>[OutpostsCapacityRequest](src/models/outposts-capacity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.capacity.startCapacityTask(request)`

- **OnSuccess**: <code>[StartCapacityTaskOutput](src/models/start-capacity-task-output.ts)</code>
- **OnError**: throws <code>[Capacity.StartCapacityTaskError](src/resources/capacity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.capacity.startCapacityTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartCapacityTaskOutput, Capacity.StartCapacityTaskError&gt;</code>, with `result.value` of type <code>[StartCapacityTaskOutput](src/models/start-capacity-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Catalog

> Source: [Catalog](src/resources/catalog.ts)

<details>
<summary><code>getCatalogItem(request: Catalog.GetCatalogItemRequest, options?: RequestOptions): ApiPromise&lt;GetCatalogItemOutput, Catalog.GetCatalogItemError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified catalog item.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.catalog.getCatalogItem({ catalogItemId: "some example string" });
  // TODO: Handle 'response' of type GetCatalogItemOutput
} catch (err) {
  // TODO: Handle 'err' of type Catalog.GetCatalogItemError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.catalog.getCatalogItem({ catalogItemId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCatalogItemOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>catalogItemId</code> | <code>string</code> | The ID of the catalog item. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.catalog.getCatalogItem(request)`

- **OnSuccess**: <code>[GetCatalogItemOutput](src/models/get-catalog-item-output.ts)</code>
- **OnError**: throws <code>[Catalog.GetCatalogItemError](src/resources/catalog.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.catalog.getCatalogItem(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCatalogItemOutput, Catalog.GetCatalogItemError&gt;</code>, with `result.value` of type <code>[GetCatalogItemOutput](src/models/get-catalog-item-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCatalogItems(request?: Catalog.ListCatalogItemsRequest, options?: RequestOptions): ApiPromise&lt;ListCatalogItemsOutput, Catalog.ListCatalogItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the items in the catalog. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.catalog.listCatalogItems();
  // TODO: Handle 'response' of type ListCatalogItemsOutput
} catch (err) {
  // TODO: Handle 'err' of type Catalog.ListCatalogItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.catalog.listCatalogItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCatalogItemsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>itemClassFilter?</code> | <code>[ItemClassFilter](src/models/item-class-filter.ts)[]</code> | Filters the results by item class. |
| <code>supportedStorageFilter?</code> | <code>[SupportedStorageFilter](src/models/supported-storage-filter.ts)[]</code> | Filters the results by storage option. |
| <code>ec2FamilyFilter?</code> | <code>string[]</code> | Filters the results by EC2 family (for example, M5). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.catalog.listCatalogItems(request)`

- **OnSuccess**: <code>[ListCatalogItemsOutput](src/models/list-catalog-items-output.ts)</code>
- **OnError**: throws <code>[Catalog.ListCatalogItemsError](src/resources/catalog.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.catalog.listCatalogItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCatalogItemsOutput, Catalog.ListCatalogItemsError&gt;</code>, with `result.value` of type <code>[ListCatalogItemsOutput](src/models/list-catalog-items-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Connections

> Source: [Connections](src/resources/connections.ts)

<details>
<summary><code>getConnection(request: Connections.GetConnectionRequest, options?: RequestOptions): ApiPromise&lt;GetConnectionResponse, Connections.GetConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services uses this action to install Outpost servers. Gets information about the specified connection. Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see Amazon Web Services managed policies for Amazon Web Services Outposts and Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail in the Amazon Web Services Outposts User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.getConnection({ connectionId: "some example string" });
  // TODO: Handle 'response' of type GetConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.GetConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections.getConnection({ connectionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>connectionId</code> | <code>string</code> | The ID of the connection. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.getConnection(request)`

- **OnSuccess**: <code>[GetConnectionResponse](src/models/get-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.GetConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.getConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConnectionResponse, Connections.GetConnectionError&gt;</code>, with `result.value` of type <code>[GetConnectionResponse](src/models/get-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startConnection(request?: Connections.StartConnectionRequest, options?: RequestOptions): ApiPromise&lt;StartConnectionResponse, Connections.StartConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Amazon Web Services uses this action to install Outpost servers. Starts the connection required for Outpost server installation. Use CloudTrail to monitor this action or Amazon Web Services managed policy for Amazon Web Services Outposts to secure it. For more information, see Amazon Web Services managed policies for Amazon Web Services Outposts and Logging Amazon Web Services Outposts API calls with Amazon Web Services CloudTrail in the Amazon Web Services Outposts User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connections.startConnection();
  // TODO: Handle 'response' of type StartConnectionResponse
} catch (err) {
  // TODO: Handle 'err' of type Connections.StartConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connections.startConnection().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartConnectionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectionsRequest](src/models/connections-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connections.startConnection(request)`

- **OnSuccess**: <code>[StartConnectionResponse](src/models/start-connection-response.ts)</code>
- **OnError**: throws <code>[Connections.StartConnectionError](src/resources/connections.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connections.startConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartConnectionResponse, Connections.StartConnectionError&gt;</code>, with `result.value` of type <code>[StartConnectionResponse](src/models/start-connection-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListOrders

> Source: [ListOrders](src/resources/list-orders.ts)

<details>
<summary><code>listOrders(request?: ListOrders.ListOrdersRequest, options?: RequestOptions): ApiPromise&lt;ListOrdersOutput, ListOrders.ListOrdersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Outpost orders for your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listOrders.listOrders();
  // TODO: Handle 'response' of type ListOrdersOutput
} catch (err) {
  // TODO: Handle 'err' of type ListOrders.ListOrdersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listOrders.listOrders().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrdersOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifierFilter?</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the Outpost. |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listOrders.listOrders(request)`

- **OnSuccess**: <code>[ListOrdersOutput](src/models/list-orders-output.ts)</code>
- **OnError**: throws <code>[ListOrders.ListOrdersError](src/resources/list-orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listOrders.listOrders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrdersOutput, ListOrders.ListOrdersError&gt;</code>, with `result.value` of type <code>[ListOrdersOutput](src/models/list-orders-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createPrivateConnectivityConfig(request: Operations.CreatePrivateConnectivityConfigRequest, options?: RequestOptions): ApiPromise&lt;CreatePrivateConnectivityConfigOutput, Operations.CreatePrivateConnectivityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the private connectivity configuration for the specified Outpost. Private connectivity establishes a service link VPN connection between the Outpost and its home Amazon Web Services Region using a VPC and subnet that you specify, which allows the service link traffic to flow through your VPC and minimizes public internet exposure.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createPrivateConnectivityConfig({
    outpostId: "some example string",
  });
  // TODO: Handle 'response' of type CreatePrivateConnectivityConfigOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreatePrivateConnectivityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createPrivateConnectivityConfig({ outpostId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePrivateConnectivityConfigOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |
| <code>body?</code> | <code>[OutpostsPrivateConnectivityRequest](src/models/outposts-private-connectivity-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createPrivateConnectivityConfig(request)`

- **OnSuccess**: <code>[CreatePrivateConnectivityConfigOutput](src/models/create-private-connectivity-config-output.ts)</code>
- **OnError**: throws <code>[Operations.CreatePrivateConnectivityConfigError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createPrivateConnectivityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePrivateConnectivityConfigOutput, Operations.CreatePrivateConnectivityConfigError&gt;</code>, with `result.value` of type <code>[CreatePrivateConnectivityConfigOutput](src/models/create-private-connectivity-config-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createRenewal(request?: Operations.CreateRenewalRequest, options?: RequestOptions): ApiPromise&lt;CreateRenewalOutput, Operations.CreateRenewalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a renewal contract for the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.createRenewal();
  // TODO: Handle 'response' of type CreateRenewalOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateRenewalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.createRenewal().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateRenewalOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[RenewalsRequest](src/models/renewals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createRenewal(request)`

- **OnSuccess**: <code>[CreateRenewalOutput](src/models/create-renewal-output.ts)</code>
- **OnError**: throws <code>[Operations.CreateRenewalError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createRenewal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateRenewalOutput, Operations.CreateRenewalError&gt;</code>, with `result.value` of type <code>[CreateRenewalOutput](src/models/create-renewal-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutpostBillingInformation(request: Operations.GetOutpostBillingInformationRequest, options?: RequestOptions): ApiPromise&lt;GetOutpostBillingInformationOutput, Operations.GetOutpostBillingInformationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets current and historical billing information about the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getOutpostBillingInformation({
    outpostIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetOutpostBillingInformationOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOutpostBillingInformationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOutpostBillingInformation({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOutpostBillingInformationOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outpost. |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOutpostBillingInformation(request)`

- **OnSuccess**: <code>[GetOutpostBillingInformationOutput](src/models/get-outpost-billing-information-output.ts)</code>
- **OnError**: throws <code>[Operations.GetOutpostBillingInformationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOutpostBillingInformation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOutpostBillingInformationOutput, Operations.GetOutpostBillingInformationError&gt;</code>, with `result.value` of type <code>[GetOutpostBillingInformationOutput](src/models/get-outpost-billing-information-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutpostSupportedInstanceTypes(request: Operations.GetOutpostSupportedInstanceTypesRequest, options?: RequestOptions): ApiPromise&lt;GetOutpostSupportedInstanceTypesOutput, Operations.GetOutpostSupportedInstanceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the instance types that an Outpost can support in InstanceTypeCapacity. This will generally include instance types that are not currently configured and therefore cannot be launched with the current Outpost capacity configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getOutpostSupportedInstanceTypes({
    outpostIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type GetOutpostSupportedInstanceTypesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetOutpostSupportedInstanceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getOutpostSupportedInstanceTypes({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOutpostSupportedInstanceTypesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outpost. |
| <code>orderId?</code> | <code>string</code> | The ID for the Amazon Web Services Outposts order. |
| <code>assetId?</code> | <code>string</code> | The ID of the Outpost asset. An Outpost asset can be a single server within an Outposts rack or an Outposts server configuration. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getOutpostSupportedInstanceTypes(request)`

- **OnSuccess**: <code>[GetOutpostSupportedInstanceTypesOutput](src/models/get-outpost-supported-instance-types-output.ts)</code>
- **OnError**: throws <code>[Operations.GetOutpostSupportedInstanceTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getOutpostSupportedInstanceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOutpostSupportedInstanceTypesOutput, Operations.GetOutpostSupportedInstanceTypesError&gt;</code>, with `result.value` of type <code>[GetOutpostSupportedInstanceTypesOutput](src/models/get-outpost-supported-instance-types-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getPrivateConnectivityConfig(request: Operations.GetPrivateConnectivityConfigRequest, options?: RequestOptions): ApiPromise&lt;GetPrivateConnectivityConfigOutput, Operations.GetPrivateConnectivityConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the private connectivity configuration for the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getPrivateConnectivityConfig({ outpostId: "some example string" });
  // TODO: Handle 'response' of type GetPrivateConnectivityConfigOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetPrivateConnectivityConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getPrivateConnectivityConfig({ outpostId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetPrivateConnectivityConfigOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getPrivateConnectivityConfig(request)`

- **OnSuccess**: <code>[GetPrivateConnectivityConfigOutput](src/models/get-private-connectivity-config-output.ts)</code>
- **OnError**: throws <code>[Operations.GetPrivateConnectivityConfigError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getPrivateConnectivityConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetPrivateConnectivityConfigOutput, Operations.GetPrivateConnectivityConfigError&gt;</code>, with `result.value` of type <code>[GetPrivateConnectivityConfigOutput](src/models/get-private-connectivity-config-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRenewalPricing(request: Operations.GetRenewalPricingRequest, options?: RequestOptions): ApiPromise&lt;GetRenewalPricingOutput, Operations.GetRenewalPricingError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets all available renewal pricing options for the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getRenewalPricing({ outpostIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetRenewalPricingOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetRenewalPricingError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getRenewalPricing({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetRenewalPricingOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outpost. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getRenewalPricing(request)`

- **OnSuccess**: <code>[GetRenewalPricingOutput](src/models/get-renewal-pricing-output.ts)</code>
- **OnError**: throws <code>[Operations.GetRenewalPricingError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getRenewalPricing(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetRenewalPricingOutput, Operations.GetRenewalPricingError&gt;</code>, with `result.value` of type <code>[GetRenewalPricingOutput](src/models/get-renewal-pricing-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSiteAddress(request: Operations.GetSiteAddressRequest, options?: RequestOptions): ApiPromise&lt;GetSiteAddressOutput, Operations.GetSiteAddressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the site address of the specified site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSiteAddress({
    siteId: "some example string",
    addressType: AddressTypeGetSiteAddress.ShippingAddress,
  });
  // TODO: Handle 'response' of type GetSiteAddressOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSiteAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSiteAddress({ siteId: "some example string", addressType: AddressTypeGetSiteAddress.ShippingAddress })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSiteAddressOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |
| <code>addressType</code> | <code>[AddressTypeGetSiteAddress](src/models/address-type-get-site-address.ts)</code> | The type of the address you request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSiteAddress(request)`

- **OnSuccess**: <code>[GetSiteAddressOutput](src/models/get-site-address-output.ts)</code>
- **OnError**: throws <code>[Operations.GetSiteAddressError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSiteAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSiteAddressOutput, Operations.GetSiteAddressError&gt;</code>, with `result.value` of type <code>[GetSiteAddressOutput](src/models/get-site-address-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetInstances(request: Operations.ListAssetInstancesRequest, options?: RequestOptions): ApiPromise&lt;ListAssetInstancesOutput, Operations.ListAssetInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of Amazon EC2 instances, belonging to all accounts, running on the specified Outpost. Does not include Amazon EBS or Amazon S3 instances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAssetInstances({ outpostIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListAssetInstancesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssetInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssetInstances({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetInstancesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID of the Outpost. |
| <code>assetIdFilter?</code> | <code>string[]</code> | Filters the results by asset ID. |
| <code>instanceTypeFilter?</code> | <code>string[]</code> | Filters the results by instance ID. |
| <code>accountIdFilter?</code> | <code>string[]</code> | Filters the results by account ID. |
| <code>awsServiceFilter?</code> | <code>[AwsServiceFilter](src/models/aws-service-filter.ts)[]</code> | Filters the results by Amazon Web Services service. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssetInstances(request)`

- **OnSuccess**: <code>[ListAssetInstancesOutput](src/models/list-asset-instances-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAssetInstancesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssetInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetInstancesOutput, Operations.ListAssetInstancesError&gt;</code>, with `result.value` of type <code>[ListAssetInstancesOutput](src/models/list-asset-instances-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssets(request: Operations.ListAssetsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetsOutput, Operations.ListAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the hardware assets for the specified Outpost. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAssets({ outpostIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListAssetsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listAssets({ outpostIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the Outpost. |
| <code>hostIdFilter?</code> | <code>string[]</code> | Filters the results by the host ID of a Dedicated Host. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>statusFilter?</code> | <code>[StatusFilter](src/models/status-filter.ts)[]</code> | Filters the results by state. |
| <code>assetTypeFilter?</code> | <code>[AssetTypeFilter](src/models/asset-type-filter.ts)[]</code> | Filters the results by asset type. COMPUTE - Server asset used for customer compute STORAGE - Server asset used by storage services POWERSHELF - Powershelf assets SWITCH - Switch assets NETWORKING - Asset managed by Amazon Web Services for networking purposes |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssets(request)`

- **OnSuccess**: <code>[ListAssetsOutput](src/models/list-assets-output.ts)</code>
- **OnError**: throws <code>[Operations.ListAssetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetsOutput, Operations.ListAssetsError&gt;</code>, with `result.value` of type <code>[ListAssetsOutput](src/models/list-assets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBlockingInstancesForCapacityTask(request: Operations.ListBlockingInstancesForCapacityTaskRequest, options?: RequestOptions): ApiPromise&lt;ListBlockingInstancesForCapacityTaskOutput, Operations.ListBlockingInstancesForCapacityTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A list of Amazon EC2 instances running on the Outpost and belonging to the account that initiated the capacity task. Use this list to specify the instances you cannot stop to free up capacity to run the capacity task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listBlockingInstancesForCapacityTask({
    outpostIdentifier: "some example string",
    capacityTaskId: "some example string",
  });
  // TODO: Handle 'response' of type ListBlockingInstancesForCapacityTaskOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListBlockingInstancesForCapacityTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listBlockingInstancesForCapacityTask({
    outpostIdentifier: "some example string",
    capacityTaskId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBlockingInstancesForCapacityTaskOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outpost associated with the specified capacity task. |
| <code>capacityTaskId</code> | <code>string</code> | The ID of the capacity task. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listBlockingInstancesForCapacityTask(request)`

- **OnSuccess**: <code>[ListBlockingInstancesForCapacityTaskOutput](src/models/list-blocking-instances-for-capacity-task-output.ts)</code>
- **OnError**: throws <code>[Operations.ListBlockingInstancesForCapacityTaskError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listBlockingInstancesForCapacityTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBlockingInstancesForCapacityTaskOutput, Operations.ListBlockingInstancesForCapacityTaskError&gt;</code>, with `result.value` of type <code>[ListBlockingInstancesForCapacityTaskOutput](src/models/list-blocking-instances-for-capacity-task-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOrderableInstanceTypes(request?: Operations.ListOrderableInstanceTypesRequest, options?: RequestOptions): ApiPromise&lt;ListOrderableInstanceTypesOutput, Operations.ListOrderableInstanceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the instance types that can be ordered for an Outpost. You can filter the results by Outpost generation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listOrderableInstanceTypes();
  // TODO: Handle 'response' of type ListOrderableInstanceTypesOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListOrderableInstanceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listOrderableInstanceTypes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOrderableInstanceTypesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostGenerationFilter?</code> | <code>[OutpostGenerationFilter](src/models/outpost-generation-filter.ts)</code> | Filters the results by Outpost generation. Specify GENERATION_1 for first-generation rack deployments or GENERATION_2 for second-generation rack deployments. |
| <code>maxResults?</code> | <code>number</code> | The maximum page size. |
| <code>nextToken?</code> | <code>string</code> | The pagination token. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listOrderableInstanceTypes(request)`

- **OnSuccess**: <code>[ListOrderableInstanceTypesOutput](src/models/list-orderable-instance-types-output.ts)</code>
- **OnError**: throws <code>[Operations.ListOrderableInstanceTypesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listOrderableInstanceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOrderableInstanceTypesOutput, Operations.ListOrderableInstanceTypesError&gt;</code>, with `result.value` of type <code>[ListOrderableInstanceTypesOutput](src/models/list-orderable-instance-types-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startOutpostDecommission(request: Operations.StartOutpostDecommissionRequest, options?: RequestOptions): ApiPromise&lt;StartOutpostDecommissionOutput, Operations.StartOutpostDecommissionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the decommission process to return the Outposts racks or servers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.startOutpostDecommission({
    outpostIdentifier: "some example string",
  });
  // TODO: Handle 'response' of type StartOutpostDecommissionOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartOutpostDecommissionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startOutpostDecommission({ outpostIdentifier: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartOutpostDecommissionOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or ARN of the Outpost that you want to decommission. |
| <code>body?</code> | <code>[OutpostsDecommissionRequest](src/models/outposts-decommission-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startOutpostDecommission(request)`

- **OnSuccess**: <code>[StartOutpostDecommissionOutput](src/models/start-outpost-decommission-output.ts)</code>
- **OnError**: throws <code>[Operations.StartOutpostDecommissionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startOutpostDecommission(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartOutpostDecommissionOutput, Operations.StartOutpostDecommissionError&gt;</code>, with `result.value` of type <code>[StartOutpostDecommissionOutput](src/models/start-outpost-decommission-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Orders

> Source: [Orders](src/resources/orders.ts)

<details>
<summary><code>cancelOrder(request: Orders.CancelOrderRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Orders.CancelOrderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the specified order for an Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.cancelOrder({ orderId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Orders.CancelOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.cancelOrder({ orderId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>orderId</code> | <code>string</code> | The ID of the order. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.cancelOrder(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Orders.CancelOrderError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.cancelOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Orders.CancelOrderError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createOrder(request?: Orders.CreateOrderRequest, options?: RequestOptions): ApiPromise&lt;CreateOrderOutput, Orders.CreateOrderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an order for an Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.createOrder();
  // TODO: Handle 'response' of type CreateOrderOutput
} catch (err) {
  // TODO: Handle 'err' of type Orders.CreateOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.createOrder().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateOrderOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OrdersRequest](src/models/orders-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.createOrder(request)`

- **OnSuccess**: <code>[CreateOrderOutput](src/models/create-order-output.ts)</code>
- **OnError**: throws <code>[Orders.CreateOrderError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.createOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateOrderOutput, Orders.CreateOrderError&gt;</code>, with `result.value` of type <code>[CreateOrderOutput](src/models/create-order-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOrder(request: Orders.GetOrderRequest, options?: RequestOptions): ApiPromise&lt;GetOrderOutput, Orders.GetOrderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.orders.getOrder({ orderId: "some example string" });
  // TODO: Handle 'response' of type GetOrderOutput
} catch (err) {
  // TODO: Handle 'err' of type Orders.GetOrderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.orders.getOrder({ orderId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOrderOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>orderId</code> | <code>string</code> | The ID of the order. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.orders.getOrder(request)`

- **OnSuccess**: <code>[GetOrderOutput](src/models/get-order-output.ts)</code>
- **OnError**: throws <code>[Orders.GetOrderError](src/resources/orders.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.orders.getOrder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOrderOutput, Orders.GetOrderError&gt;</code>, with `result.value` of type <code>[GetOrderOutput](src/models/get-order-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Outposts

> Source: [Outposts](src/resources/outposts.ts)

<details>
<summary><code>createOutpost(request?: Outposts.CreateOutpostRequest, options?: RequestOptions): ApiPromise&lt;CreateOutpostOutput, Outposts.CreateOutpostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Outpost. You can specify either an Availability one or an AZ ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.createOutpost();
  // TODO: Handle 'response' of type CreateOutpostOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.CreateOutpostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.createOutpost().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateOutpostOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OutpostsRequest](src/models/outposts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.createOutpost(request)`

- **OnSuccess**: <code>[CreateOutpostOutput](src/models/create-outpost-output.ts)</code>
- **OnError**: throws <code>[Outposts.CreateOutpostError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.createOutpost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateOutpostOutput, Outposts.CreateOutpostError&gt;</code>, with `result.value` of type <code>[CreateOutpostOutput](src/models/create-outpost-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteOutpost(request: Outposts.DeleteOutpostRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Outposts.DeleteOutpostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.deleteOutpost({ outpostId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Outposts.DeleteOutpostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.deleteOutpost({ outpostId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.deleteOutpost(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Outposts.DeleteOutpostError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.deleteOutpost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Outposts.DeleteOutpostError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutpost(request: Outposts.GetOutpostRequest, options?: RequestOptions): ApiPromise&lt;GetOutpostOutput, Outposts.GetOutpostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.getOutpost({ outpostId: "some example string" });
  // TODO: Handle 'response' of type GetOutpostOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.GetOutpostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.getOutpost({ outpostId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOutpostOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.getOutpost(request)`

- **OnSuccess**: <code>[GetOutpostOutput](src/models/get-outpost-output.ts)</code>
- **OnError**: throws <code>[Outposts.GetOutpostError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.getOutpost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOutpostOutput, Outposts.GetOutpostError&gt;</code>, with `result.value` of type <code>[GetOutpostOutput](src/models/get-outpost-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getOutpostInstanceTypes(request: Outposts.GetOutpostInstanceTypesRequest, options?: RequestOptions): ApiPromise&lt;GetOutpostInstanceTypesOutput, Outposts.GetOutpostInstanceTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the instance types for the specified Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.getOutpostInstanceTypes({ outpostId: "some example string" });
  // TODO: Handle 'response' of type GetOutpostInstanceTypesOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.GetOutpostInstanceTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts
  .getOutpostInstanceTypes({ outpostId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOutpostInstanceTypesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.getOutpostInstanceTypes(request)`

- **OnSuccess**: <code>[GetOutpostInstanceTypesOutput](src/models/get-outpost-instance-types-output.ts)</code>
- **OnError**: throws <code>[Outposts.GetOutpostInstanceTypesError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.getOutpostInstanceTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOutpostInstanceTypesOutput, Outposts.GetOutpostInstanceTypesError&gt;</code>, with `result.value` of type <code>[GetOutpostInstanceTypesOutput](src/models/get-outpost-instance-types-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssets2(request: Outposts.ListAssets2Request, options?: RequestOptions): ApiPromise&lt;ListAssetsOutput, Outposts.ListAssets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the hardware assets for the specified Outpost. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.listAssets2({ outpostIdentifier: "some example string" });
  // TODO: Handle 'response' of type ListAssetsOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.ListAssets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.listAssets2({ outpostIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostIdentifier</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the Outpost. |
| <code>hostIdFilter?</code> | <code>string[]</code> | Filters the results by the host ID of a Dedicated Host. |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>statusFilter?</code> | <code>[StatusFilter](src/models/status-filter.ts)[]</code> | Filters the results by state. |
| <code>assetTypeFilter?</code> | <code>[AssetTypeFilter](src/models/asset-type-filter.ts)[]</code> | Filters the results by asset type. COMPUTE - Server asset used for customer compute STORAGE - Server asset used by storage services POWERSHELF - Powershelf assets SWITCH - Switch assets NETWORKING - Asset managed by Amazon Web Services for networking purposes |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.listAssets2(request)`

- **OnSuccess**: <code>[ListAssetsOutput](src/models/list-assets-output.ts)</code>
- **OnError**: throws <code>[Outposts.ListAssets2Error](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.listAssets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetsOutput, Outposts.ListAssets2Error&gt;</code>, with `result.value` of type <code>[ListAssetsOutput](src/models/list-assets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOutposts(request?: Outposts.ListOutpostsRequest, options?: RequestOptions): ApiPromise&lt;ListOutpostsOutput, Outposts.ListOutpostsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Outposts for your Amazon Web Services account. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.listOutposts();
  // TODO: Handle 'response' of type ListOutpostsOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.ListOutpostsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.listOutposts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOutpostsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>lifeCycleStatusFilter?</code> | <code>string[]</code> | Filters the results by the lifecycle status. |
| <code>availabilityZoneFilter?</code> | <code>string[]</code> | Filters the results by Availability Zone (for example, us-east-1a). |
| <code>availabilityZoneIdFilter?</code> | <code>string[]</code> | Filters the results by AZ ID (for example, use1-az1). |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.listOutposts(request)`

- **OnSuccess**: <code>[ListOutpostsOutput](src/models/list-outposts-output.ts)</code>
- **OnError**: throws <code>[Outposts.ListOutpostsError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.listOutposts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOutpostsOutput, Outposts.ListOutpostsError&gt;</code>, with `result.value` of type <code>[ListOutpostsOutput](src/models/list-outposts-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOutpost(request: Outposts.UpdateOutpostRequest, options?: RequestOptions): ApiPromise&lt;UpdateOutpostOutput, Outposts.UpdateOutpostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.outposts.updateOutpost({ outpostId: "some example string" });
  // TODO: Handle 'response' of type UpdateOutpostOutput
} catch (err) {
  // TODO: Handle 'err' of type Outposts.UpdateOutpostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.outposts.updateOutpost({ outpostId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateOutpostOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID or ARN of the Outpost. |
| <code>body?</code> | <code>[OutpostsRequestUpdateOutpost](src/models/outposts-request-update-outpost.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.outposts.updateOutpost(request)`

- **OnSuccess**: <code>[UpdateOutpostOutput](src/models/update-outpost-output.ts)</code>
- **OnError**: throws <code>[Outposts.UpdateOutpostError](src/resources/outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.outposts.updateOutpost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateOutpostOutput, Outposts.UpdateOutpostError&gt;</code>, with `result.value` of type <code>[UpdateOutpostOutput](src/models/update-outpost-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Quotes

> Source: [Quotes](src/resources/quotes.ts)

<details>
<summary><code>createQuote(request?: Quotes.CreateQuoteRequest, options?: RequestOptions): ApiPromise&lt;CreateQuoteOutput, Quotes.CreateQuoteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a quote for an Outpost. A quote provides pricing and configuration options based on the requested capacity. You can optionally associate the quote with an existing Outpost or create a standalone quote by specifying only the country code and requested capacities.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.quotes.createQuote();
  // TODO: Handle 'response' of type CreateQuoteOutput
} catch (err) {
  // TODO: Handle 'err' of type Quotes.CreateQuoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.quotes.createQuote().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateQuoteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[QuotesRequest](src/models/quotes-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.quotes.createQuote(request)`

- **OnSuccess**: <code>[CreateQuoteOutput](src/models/create-quote-output.ts)</code>
- **OnError**: throws <code>[Quotes.CreateQuoteError](src/resources/quotes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.quotes.createQuote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateQuoteOutput, Quotes.CreateQuoteError&gt;</code>, with `result.value` of type <code>[CreateQuoteOutput](src/models/create-quote-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteQuote(request: Quotes.DeleteQuoteRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Quotes.DeleteQuoteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified quote.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.quotes.deleteQuote({ quoteIdentifier: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Quotes.DeleteQuoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.quotes.deleteQuote({ quoteIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>quoteIdentifier</code> | <code>string</code> | The ID of the quote. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.quotes.deleteQuote(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Quotes.DeleteQuoteError](src/resources/quotes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.quotes.deleteQuote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Quotes.DeleteQuoteError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQuote(request: Quotes.GetQuoteRequest, options?: RequestOptions): ApiPromise&lt;GetQuoteOutput, Quotes.GetQuoteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified quote.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.quotes.getQuote({ quoteIdentifier: "some example string" });
  // TODO: Handle 'response' of type GetQuoteOutput
} catch (err) {
  // TODO: Handle 'err' of type Quotes.GetQuoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.quotes.getQuote({ quoteIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQuoteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>quoteIdentifier</code> | <code>string</code> | The ID of the quote. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.quotes.getQuote(request)`

- **OnSuccess**: <code>[GetQuoteOutput](src/models/get-quote-output.ts)</code>
- **OnError**: throws <code>[Quotes.GetQuoteError](src/resources/quotes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.quotes.getQuote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQuoteOutput, Quotes.GetQuoteError&gt;</code>, with `result.value` of type <code>[GetQuoteOutput](src/models/get-quote-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQuotes(request?: Quotes.ListQuotesRequest, options?: RequestOptions): ApiPromise&lt;ListQuotesOutput, Quotes.ListQuotesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the quotes for your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.quotes.listQuotes();
  // TODO: Handle 'response' of type ListQuotesOutput
} catch (err) {
  // TODO: Handle 'err' of type Quotes.ListQuotesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.quotes.listQuotes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQuotesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The pagination token. |
| <code>maxResults?</code> | <code>number</code> | The maximum page size. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.quotes.listQuotes(request)`

- **OnSuccess**: <code>[ListQuotesOutput](src/models/list-quotes-output.ts)</code>
- **OnError**: throws <code>[Quotes.ListQuotesError](src/resources/quotes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.quotes.listQuotes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQuotesOutput, Quotes.ListQuotesError&gt;</code>, with `result.value` of type <code>[ListQuotesOutput](src/models/list-quotes-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateQuote(request: Quotes.UpdateQuoteRequest, options?: RequestOptions): ApiPromise&lt;UpdateQuoteOutput, Quotes.UpdateQuoteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified quote. You can modify the requested capacities, constraints, payment options, payment terms, or Outpost association.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.quotes.updateQuote({ quoteIdentifier: "some example string" });
  // TODO: Handle 'response' of type UpdateQuoteOutput
} catch (err) {
  // TODO: Handle 'err' of type Quotes.UpdateQuoteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.quotes.updateQuote({ quoteIdentifier: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateQuoteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>quoteIdentifier</code> | <code>string</code> | The ID of the quote. |
| <code>body?</code> | <code>[QuotesRequestUpdateQuote](src/models/quotes-request-update-quote.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.quotes.updateQuote(request)`

- **OnSuccess**: <code>[UpdateQuoteOutput](src/models/update-quote-output.ts)</code>
- **OnError**: throws <code>[Quotes.UpdateQuoteError](src/resources/quotes.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.quotes.updateQuote(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateQuoteOutput, Quotes.UpdateQuoteError&gt;</code>, with `result.value` of type <code>[UpdateQuoteOutput](src/models/update-quote-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## S3Outposts

> Source: [S3Outposts](src/resources/s3-outposts.ts)

<details>
<summary><code>createEndpoint(request?: S3Outposts.CreateEndpointRequest, options?: RequestOptions): ApiPromise&lt;CreateEndpointResult, S3Outposts.CreateEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an endpoint and associates it with the specified Outpost. It can take up to 5 minutes for this action to finish. Related actions include: DeleteEndpoint ListEndpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Outposts.createEndpoint();
  // TODO: Handle 'response' of type CreateEndpointResult
} catch (err) {
  // TODO: Handle 'err' of type S3Outposts.CreateEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Outposts.createEndpoint().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEndpointResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[S3OutpostsCreateEndpointRequest](src/models/s3-outposts-create-endpoint-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Outposts.createEndpoint(request)`

- **OnSuccess**: <code>[CreateEndpointResult](src/models/create-endpoint-result.ts)</code>
- **OnError**: throws <code>[S3Outposts.CreateEndpointError](src/resources/s3-outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Outposts.createEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEndpointResult, S3Outposts.CreateEndpointError&gt;</code>, with `result.value` of type <code>[CreateEndpointResult](src/models/create-endpoint-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEndpoint(request: S3Outposts.DeleteEndpointRequest, options?: RequestOptions): ApiPromise&lt;string, S3Outposts.DeleteEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an endpoint. It can take up to 5 minutes for this action to finish. Related actions include: CreateEndpoint ListEndpoints

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Outposts.deleteEndpoint({
    endpointId: "some example string",
    outpostId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type S3Outposts.DeleteEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Outposts
  .deleteEndpoint({ endpointId: "some example string", outpostId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>endpointId</code> | <code>string</code> | The ID of the endpoint. |
| <code>outpostId</code> | <code>string</code> | The ID of the Outposts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Outposts.deleteEndpoint(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[S3Outposts.DeleteEndpointError](src/resources/s3-outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Outposts.deleteEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, S3Outposts.DeleteEndpointError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEndpoints(request?: S3Outposts.ListEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListEndpointsResult, S3Outposts.ListEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists endpoints associated with the specified Outpost. Related actions include: CreateEndpoint DeleteEndpoint

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Outposts.listEndpoints();
  // TODO: Handle 'response' of type ListEndpointsResult
} catch (err) {
  // TODO: Handle 'err' of type S3Outposts.ListEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Outposts.listEndpoints().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEndpointsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | If a previous response from this operation included a NextToken value, provide that value here to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of endpoints that will be returned in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Outposts.listEndpoints(request)`

- **OnSuccess**: <code>[ListEndpointsResult](src/models/list-endpoints-result.ts)</code>
- **OnError**: throws <code>[S3Outposts.ListEndpointsError](src/resources/s3-outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Outposts.listEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEndpointsResult, S3Outposts.ListEndpointsError&gt;</code>, with `result.value` of type <code>[ListEndpointsResult](src/models/list-endpoints-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOutpostsWithS3(request?: S3Outposts.ListOutpostsWithS3Request, options?: RequestOptions): ApiPromise&lt;ListOutpostsWithS3Result, S3Outposts.ListOutpostsWithS3Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Outposts with S3 on Outposts capacity for your Amazon Web Services account. Includes S3 on Outposts that you have access to as the Outposts owner, or as a shared user from Resource Access Manager (RAM).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Outposts.listOutpostsWithS3();
  // TODO: Handle 'response' of type ListOutpostsWithS3Result
} catch (err) {
  // TODO: Handle 'err' of type S3Outposts.ListOutpostsWithS3Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Outposts.listOutpostsWithS3().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOutpostsWithS3Result
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | When you can get additional results from the ListOutpostsWithS3 call, a NextToken parameter is returned in the output. You can then pass in a subsequent command to the NextToken parameter to continue listing additional Outposts. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of Outposts to return. The limit is 100. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Outposts.listOutpostsWithS3(request)`

- **OnSuccess**: <code>[ListOutpostsWithS3Result](src/models/list-outposts-with-s3-result.ts)</code>
- **OnError**: throws <code>[S3Outposts.ListOutpostsWithS3Error](src/resources/s3-outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Outposts.listOutpostsWithS3(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOutpostsWithS3Result, S3Outposts.ListOutpostsWithS3Error&gt;</code>, with `result.value` of type <code>[ListOutpostsWithS3Result](src/models/list-outposts-with-s3-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSharedEndpoints(request: S3Outposts.ListSharedEndpointsRequest, options?: RequestOptions): ApiPromise&lt;ListSharedEndpointsResult, S3Outposts.ListSharedEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all endpoints associated with an Outpost that has been shared by Amazon Web Services Resource Access Manager (RAM). Related actions include: CreateEndpoint DeleteEndpoint

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.s3Outposts.listSharedEndpoints({ outpostId: "some example string" });
  // TODO: Handle 'response' of type ListSharedEndpointsResult
} catch (err) {
  // TODO: Handle 'err' of type S3Outposts.ListSharedEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.s3Outposts
  .listSharedEndpoints({ outpostId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSharedEndpointsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>outpostId</code> | <code>string</code> | The ID of the Amazon Web Services Outpost. |
| <code>nextToken?</code> | <code>string</code> | If a previous response from this operation included a NextToken value, you can provide that value here to retrieve the next page of results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of endpoints that will be returned in the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.s3Outposts.listSharedEndpoints(request)`

- **OnSuccess**: <code>[ListSharedEndpointsResult](src/models/list-shared-endpoints-result.ts)</code>
- **OnError**: throws <code>[S3Outposts.ListSharedEndpointsError](src/resources/s3-outposts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.s3Outposts.listSharedEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSharedEndpointsResult, S3Outposts.ListSharedEndpointsError&gt;</code>, with `result.value` of type <code>[ListSharedEndpointsResult](src/models/list-shared-endpoints-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sites

> Source: [Sites](src/resources/sites.ts)

<details>
<summary><code>createSite(request?: Sites.CreateSiteRequest, options?: RequestOptions): ApiPromise&lt;CreateSiteOutput, Sites.CreateSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a site for an Outpost.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.createSite();
  // TODO: Handle 'response' of type CreateSiteOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.CreateSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.createSite().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSiteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SitesRequest](src/models/sites-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.createSite(request)`

- **OnSuccess**: <code>[CreateSiteOutput](src/models/create-site-output.ts)</code>
- **OnError**: throws <code>[Sites.CreateSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.createSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSiteOutput, Sites.CreateSiteError&gt;</code>, with `result.value` of type <code>[CreateSiteOutput](src/models/create-site-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSite(request: Sites.DeleteSiteRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Sites.DeleteSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.deleteSite({ siteId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Sites.DeleteSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.deleteSite({ siteId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.deleteSite(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Sites.DeleteSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.deleteSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Sites.DeleteSiteError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSite(request: Sites.GetSiteRequest, options?: RequestOptions): ApiPromise&lt;GetSiteOutput, Sites.GetSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets information about the specified Outpost site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.getSite({ siteId: "some example string" });
  // TODO: Handle 'response' of type GetSiteOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.GetSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.getSite({ siteId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSiteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.getSite(request)`

- **OnSuccess**: <code>[GetSiteOutput](src/models/get-site-output.ts)</code>
- **OnError**: throws <code>[Sites.GetSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.getSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSiteOutput, Sites.GetSiteError&gt;</code>, with `result.value` of type <code>[GetSiteOutput](src/models/get-site-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSiteAddress2(request: Sites.GetSiteAddress2Request, options?: RequestOptions): ApiPromise&lt;GetSiteAddressOutput, Sites.GetSiteAddress2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the site address of the specified site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.getSiteAddress2({
    siteId: "some example string",
    addressType: AddressTypeGetSiteAddress.ShippingAddress,
  });
  // TODO: Handle 'response' of type GetSiteAddressOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.GetSiteAddress2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites
  .getSiteAddress2({ siteId: "some example string", addressType: AddressTypeGetSiteAddress.ShippingAddress })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSiteAddressOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |
| <code>addressType</code> | <code>[AddressTypeGetSiteAddress](src/models/address-type-get-site-address.ts)</code> | The type of the address you request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.getSiteAddress2(request)`

- **OnSuccess**: <code>[GetSiteAddressOutput](src/models/get-site-address-output.ts)</code>
- **OnError**: throws <code>[Sites.GetSiteAddress2Error](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.getSiteAddress2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSiteAddressOutput, Sites.GetSiteAddress2Error&gt;</code>, with `result.value` of type <code>[GetSiteAddressOutput](src/models/get-site-address-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSites(request?: Sites.ListSitesRequest, options?: RequestOptions): ApiPromise&lt;ListSitesOutput, Sites.ListSitesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Outpost sites for your Amazon Web Services account. Use filters to return specific results. Use filters to return specific results. If you specify multiple filters, the results include only the resources that match all of the specified filters. For a filter where you can specify multiple values, the results include items that match any of the values that you specify for the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.listSites();
  // TODO: Handle 'response' of type ListSitesOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.ListSitesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.listSites().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSitesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | - |
| <code>maxResults?</code> | <code>number</code> | - |
| <code>operatingAddressCountryCodeFilter?</code> | <code>string[]</code> | Filters the results by country code. |
| <code>operatingAddressStateOrRegionFilter?</code> | <code>string[]</code> | Filters the results by state or region. |
| <code>operatingAddressCityFilter?</code> | <code>string[]</code> | Filters the results by city. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.listSites(request)`

- **OnSuccess**: <code>[ListSitesOutput](src/models/list-sites-output.ts)</code>
- **OnError**: throws <code>[Sites.ListSitesError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.listSites(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSitesOutput, Sites.ListSitesError&gt;</code>, with `result.value` of type <code>[ListSitesOutput](src/models/list-sites-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSite(request: Sites.UpdateSiteRequest, options?: RequestOptions): ApiPromise&lt;UpdateSiteOutput, Sites.UpdateSiteError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified site.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.updateSite({ siteId: "some example string" });
  // TODO: Handle 'response' of type UpdateSiteOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.UpdateSiteError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.updateSite({ siteId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSiteOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |
| <code>body?</code> | <code>[SitesRequestUpdateSite](src/models/sites-request-update-site.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.updateSite(request)`

- **OnSuccess**: <code>[UpdateSiteOutput](src/models/update-site-output.ts)</code>
- **OnError**: throws <code>[Sites.UpdateSiteError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.updateSite(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSiteOutput, Sites.UpdateSiteError&gt;</code>, with `result.value` of type <code>[UpdateSiteOutput](src/models/update-site-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSiteAddress(request: Sites.UpdateSiteAddressRequest, options?: RequestOptions): ApiPromise&lt;UpdateSiteAddressOutput, Sites.UpdateSiteAddressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the address of the specified site. You can't update a site address if there is an order in progress. You must wait for the order to complete or cancel the order. You can update the operating address before you place an order at the site, or after all Outposts that belong to the site have been deactivated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.updateSiteAddress({ siteId: "some example string" });
  // TODO: Handle 'response' of type UpdateSiteAddressOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.UpdateSiteAddressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites.updateSiteAddress({ siteId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSiteAddressOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |
| <code>body?</code> | <code>[SitesAddressRequest](src/models/sites-address-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.updateSiteAddress(request)`

- **OnSuccess**: <code>[UpdateSiteAddressOutput](src/models/update-site-address-output.ts)</code>
- **OnError**: throws <code>[Sites.UpdateSiteAddressError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.updateSiteAddress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSiteAddressOutput, Sites.UpdateSiteAddressError&gt;</code>, with `result.value` of type <code>[UpdateSiteAddressOutput](src/models/update-site-address-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSiteRackPhysicalProperties(request: Sites.UpdateSiteRackPhysicalPropertiesRequest, options?: RequestOptions): ApiPromise&lt;UpdateSiteRackPhysicalPropertiesOutput, Sites.UpdateSiteRackPhysicalPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the physical and logistical details for a rack at a site. For more information about hardware requirements for racks, see Network readiness checklist in the Amazon Web Services Outposts User Guide. To update a rack at a site with an order of IN_PROGRESS, you must wait for the order to complete or cancel the order.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sites.updateSiteRackPhysicalProperties({ siteId: "some example string" });
  // TODO: Handle 'response' of type UpdateSiteRackPhysicalPropertiesOutput
} catch (err) {
  // TODO: Handle 'err' of type Sites.UpdateSiteRackPhysicalPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sites
  .updateSiteRackPhysicalProperties({ siteId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateSiteRackPhysicalPropertiesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>siteId</code> | <code>string</code> | The ID or the Amazon Resource Name (ARN) of the site. |
| <code>body?</code> | <code>[SitesRackPhysicalPropertiesRequest](src/models/sites-rack-physical-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sites.updateSiteRackPhysicalProperties(request)`

- **OnSuccess**: <code>[UpdateSiteRackPhysicalPropertiesOutput](src/models/update-site-rack-physical-properties-output.ts)</code>
- **OnError**: throws <code>[Sites.UpdateSiteRackPhysicalPropertiesError](src/resources/sites.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sites.updateSiteRackPhysicalProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateSiteRackPhysicalPropertiesOutput, Sites.UpdateSiteRackPhysicalPropertiesError&gt;</code>, with `result.value` of type <code>[UpdateSiteRackPhysicalPropertiesOutput](src/models/update-site-rack-physical-properties-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from the specified resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonOutpostsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

