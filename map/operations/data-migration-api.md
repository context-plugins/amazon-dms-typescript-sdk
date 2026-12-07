<!-- Generated file — do not edit; regenerated with the SDK. -->

# DataMigrationApi — operations

Accessor: `client.dataMigrationApi` · Source: `src/resources/data-migration-api.ts` · 6 operations · Request and error types: namespace `DataMigrationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDataMigration

- **Signature**: `createDataMigration(request: DataMigrationApi.CreateDataMigrationRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.CreateDataMigrationError>`
- **Wire**: `POST /#CreateDataMigration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.CreateDataMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.CreateDataMigrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi` | `xAmzTargetAwsDatabaseMigrationServiceDataMigrationApiSchema` | `src/models/xamz-target-aws-database-migration-service-data-migration-api.ts` |

### deleteDataMigration

- **Signature**: `deleteDataMigration(request: DataMigrationApi.DeleteDataMigrationRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.DeleteDataMigrationError>`
- **Wire**: `POST /#DeleteDataMigration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.DeleteDataMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.DeleteDataMigrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDataMigration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDataMigration` | `xAmzTargetDeleteDataMigrationSchema` | `src/models/xamz-target-delete-data-migration.ts` |

### describeDataMigrations

- **Signature**: `describeDataMigrations(request: DataMigrationApi.DescribeDataMigrationsRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.DescribeDataMigrationsError>`
- **Wire**: `POST /#DescribeDataMigrations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.DescribeDataMigrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.DescribeDataMigrationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDataMigrations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDataMigrations` | `xAmzTargetDescribeDataMigrationsSchema` | `src/models/xamz-target-describe-data-migrations.ts` |

### modifyDataMigration

- **Signature**: `modifyDataMigration(request: DataMigrationApi.ModifyDataMigrationRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.ModifyDataMigrationError>`
- **Wire**: `POST /#ModifyDataMigration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.ModifyDataMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.ModifyDataMigrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyDataMigration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyDataMigration` | `xAmzTargetModifyDataMigrationSchema` | `src/models/xamz-target-modify-data-migration.ts` |

### startDataMigration

- **Signature**: `startDataMigration(request: DataMigrationApi.StartDataMigrationRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.StartDataMigrationError>`
- **Wire**: `POST /#StartDataMigration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.StartDataMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.StartDataMigrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDataMigration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDataMigration` | `xAmzTargetStartDataMigrationSchema` | `src/models/xamz-target-start-data-migration.ts` |

### stopDataMigration

- **Signature**: `stopDataMigration(request: DataMigrationApi.StopDataMigrationRequest, options?: RequestOptions): ApiPromise<undefined, DataMigrationApi.StopDataMigrationError>`
- **Wire**: `POST /#StopDataMigration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `DataMigrationApi.StopDataMigrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DataMigrationApi.StopDataMigrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopDataMigration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopDataMigration` | `xAmzTargetStopDataMigrationSchema` | `src/models/xamz-target-stop-data-migration.ts` |

