<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplicationConfigApi — operations

Accessor: `client.replicationConfigApi` · Source: `src/resources/replication-config-api.ts` · 4 operations · Request and error types: namespace `ReplicationConfigApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationConfig

- **Signature**: `createReplicationConfig(request: ReplicationConfigApi.CreateReplicationConfigRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationConfigApi.CreateReplicationConfigError>`
- **Wire**: `POST /#CreateReplicationConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationConfigApi.CreateReplicationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationConfigApi.CreateReplicationConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi` | `xAmzTargetAwsDatabaseMigrationServiceReplicationConfigApiSchema` | `src/models/xamz-target-aws-database-migration-service-replication-config-api.ts` |

### deleteReplicationConfig

- **Signature**: `deleteReplicationConfig(request: ReplicationConfigApi.DeleteReplicationConfigRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationConfigApi.DeleteReplicationConfigError>`
- **Wire**: `POST /#DeleteReplicationConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationConfigApi.DeleteReplicationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationConfigApi.DeleteReplicationConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationConfig` | `xAmzTargetDeleteReplicationConfigSchema` | `src/models/xamz-target-delete-replication-config.ts` |

### describeReplicationConfigs

- **Signature**: `describeReplicationConfigs(request: ReplicationConfigApi.DescribeReplicationConfigsRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationConfigApi.DescribeReplicationConfigsError>`
- **Wire**: `POST /#DescribeReplicationConfigs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationConfigApi.DescribeReplicationConfigsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationConfigApi.DescribeReplicationConfigsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationConfigs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationConfigs` | `xAmzTargetDescribeReplicationConfigsSchema` | `src/models/xamz-target-describe-replication-configs.ts` |

### modifyReplicationConfig

- **Signature**: `modifyReplicationConfig(request: ReplicationConfigApi.ModifyReplicationConfigRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationConfigApi.ModifyReplicationConfigError>`
- **Wire**: `POST /#ModifyReplicationConfig`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationConfigApi.ModifyReplicationConfigError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationConfigApi.ModifyReplicationConfigRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationConfig` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationConfig` | `xAmzTargetModifyReplicationConfigSchema` | `src/models/xamz-target-modify-replication-config.ts` |

