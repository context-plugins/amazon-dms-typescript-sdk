<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplicationInstances — operations

Accessor: `client.replicationInstances` · Source: `src/resources/replication-instances.ts` · 4 operations · Request and error types: namespace `ReplicationInstances`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationInstance2

- **Signature**: `createReplicationInstance2(request: ReplicationInstances.CreateReplicationInstance2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationInstances.CreateReplicationInstance2Error>`
- **Wire**: `POST /#CreateReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationInstances.CreateReplicationInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationInstances.CreateReplicationInstance2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateReplicationInstance` | `xAmzTargetCreateReplicationInstanceSchema` | `src/models/xamz-target-create-replication-instance.ts` |

### deleteReplicationInstance2

- **Signature**: `deleteReplicationInstance2(request: ReplicationInstances.DeleteReplicationInstance2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationInstances.DeleteReplicationInstance2Error>`
- **Wire**: `POST /#DeleteReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationInstances.DeleteReplicationInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationInstances.DeleteReplicationInstance2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationInstance` | `xAmzTargetDeleteReplicationInstanceSchema` | `src/models/xamz-target-delete-replication-instance.ts` |

### describeReplicationInstances2

- **Signature**: `describeReplicationInstances2(request: ReplicationInstances.DescribeReplicationInstances2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationInstances.DescribeReplicationInstances2Error>`
- **Wire**: `POST /#DescribeReplicationInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationInstances.DescribeReplicationInstances2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationInstances.DescribeReplicationInstances2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationInstances` | `xAmzTargetDescribeReplicationInstancesSchema` | `src/models/xamz-target-describe-replication-instances.ts` |

### modifyReplicationInstance2

- **Signature**: `modifyReplicationInstance2(request: ReplicationInstances.ModifyReplicationInstance2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationInstances.ModifyReplicationInstance2Error>`
- **Wire**: `POST /#ModifyReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationInstances.ModifyReplicationInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationInstances.ModifyReplicationInstance2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationInstance` | `xAmzTargetModifyReplicationInstanceSchema` | `src/models/xamz-target-modify-replication-instance.ts` |

