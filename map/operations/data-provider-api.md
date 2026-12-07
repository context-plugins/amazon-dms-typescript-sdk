<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataProviderApi — operations

Accessor: `client.dataProviderApi` · Source: `src/resources/data-provider-api.ts` · 4 operations · Request and error types: namespace `DataProviderApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataProvider

- **Signature**: `createDataProvider(request: DataProviderApi.CreateDataProviderRequest, options?: RequestOptions): ApiPromise<undefined, DataProviderApi.CreateDataProviderError>`
- **Wire**: `POST /#CreateDataProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataProviderApi.CreateDataProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProviderApi.CreateDataProviderRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceDataProviderApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceDataProviderApi` | `xAmzTargetAwsDatabaseMigrationServiceDataProviderApiSchema` | `src/models/xamz-target-aws-database-migration-service-data-provider-api.ts` |

### deleteDataProvider

- **Signature**: `deleteDataProvider(request: DataProviderApi.DeleteDataProviderRequest, options?: RequestOptions): ApiPromise<undefined, DataProviderApi.DeleteDataProviderError>`
- **Wire**: `POST /#DeleteDataProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataProviderApi.DeleteDataProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProviderApi.DeleteDataProviderRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDataProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDataProvider` | `xAmzTargetDeleteDataProviderSchema` | `src/models/xamz-target-delete-data-provider.ts` |

### describeDataProviders

- **Signature**: `describeDataProviders(request: DataProviderApi.DescribeDataProvidersRequest, options?: RequestOptions): ApiPromise<undefined, DataProviderApi.DescribeDataProvidersError>`
- **Wire**: `POST /#DescribeDataProviders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataProviderApi.DescribeDataProvidersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProviderApi.DescribeDataProvidersRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDataProviders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDataProviders` | `xAmzTargetDescribeDataProvidersSchema` | `src/models/xamz-target-describe-data-providers.ts` |

### modifyDataProvider

- **Signature**: `modifyDataProvider(request: DataProviderApi.ModifyDataProviderRequest, options?: RequestOptions): ApiPromise<undefined, DataProviderApi.ModifyDataProviderError>`
- **Wire**: `POST /#ModifyDataProvider`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataProviderApi.ModifyDataProviderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataProviderApi.ModifyDataProviderRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyDataProvider` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyDataProvider` | `xAmzTargetModifyDataProviderSchema` | `src/models/xamz-target-modify-data-provider.ts` |

