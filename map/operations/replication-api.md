<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplicationApi — operations

Accessor: `client.replicationApi` · Source: `src/resources/replication-api.ts` · 3 operations · Request and error types: namespace `ReplicationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeReplications

- **Signature**: `describeReplications(request: ReplicationApi.DescribeReplicationsRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationApi.DescribeReplicationsError>`
- **Wire**: `POST /#DescribeReplications`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationApi.DescribeReplicationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationApi.DescribeReplicationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceReplicationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceReplicationApi` | `xAmzTargetAwsDatabaseMigrationServiceReplicationApiSchema` | `src/models/xamz-target-aws-database-migration-service-replication-api.ts` |

### startReplication

- **Signature**: `startReplication(request: ReplicationApi.StartReplicationRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationApi.StartReplicationError>`
- **Wire**: `POST /#StartReplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationApi.StartReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationApi.StartReplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplication` | `xAmzTargetStartReplicationSchema` | `src/models/xamz-target-start-replication.ts` |

### stopReplication

- **Signature**: `stopReplication(request: ReplicationApi.StopReplicationRequest, options?: RequestOptions): ApiPromise<undefined, ReplicationApi.StopReplicationError>`
- **Wire**: `POST /#StopReplication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationApi.StopReplicationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationApi.StopReplicationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopReplication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopReplication` | `xAmzTargetStopReplicationSchema` | `src/models/xamz-target-stop-replication.ts` |

