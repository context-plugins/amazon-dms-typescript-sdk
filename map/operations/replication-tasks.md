<!-- Generated file — do not edit; regenerated with the SDK. -->

# ReplicationTasks — operations

Accessor: `client.replicationTasks` · Source: `src/resources/replication-tasks.ts` · 6 operations · Request and error types: namespace `ReplicationTasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createReplicationTask2

- **Signature**: `createReplicationTask2(request: ReplicationTasks.CreateReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.CreateReplicationTask2Error>`
- **Wire**: `POST /#CreateReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.CreateReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.CreateReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateReplicationTask` | `xAmzTargetCreateReplicationTaskSchema` | `src/models/xamz-target-create-replication-task.ts` |

### deleteReplicationTask2

- **Signature**: `deleteReplicationTask2(request: ReplicationTasks.DeleteReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.DeleteReplicationTask2Error>`
- **Wire**: `POST /#DeleteReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.DeleteReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.DeleteReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationTask` | `xAmzTargetDeleteReplicationTaskSchema` | `src/models/xamz-target-delete-replication-task.ts` |

### describeReplicationTasks2

- **Signature**: `describeReplicationTasks2(request: ReplicationTasks.DescribeReplicationTasks2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.DescribeReplicationTasks2Error>`
- **Wire**: `POST /#DescribeReplicationTasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.DescribeReplicationTasks2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.DescribeReplicationTasks2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTasks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTasks` | `xAmzTargetDescribeReplicationTasksSchema` | `src/models/xamz-target-describe-replication-tasks.ts` |

### modifyReplicationTask2

- **Signature**: `modifyReplicationTask2(request: ReplicationTasks.ModifyReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.ModifyReplicationTask2Error>`
- **Wire**: `POST /#ModifyReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.ModifyReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.ModifyReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationTask` | `xAmzTargetModifyReplicationTaskSchema` | `src/models/xamz-target-modify-replication-task.ts` |

### startReplicationTask2

- **Signature**: `startReplicationTask2(request: ReplicationTasks.StartReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.StartReplicationTask2Error>`
- **Wire**: `POST /#StartReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.StartReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.StartReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplicationTask` | `xAmzTargetStartReplicationTaskSchema` | `src/models/xamz-target-start-replication-task.ts` |

### stopReplicationTask2

- **Signature**: `stopReplicationTask2(request: ReplicationTasks.StopReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, ReplicationTasks.StopReplicationTask2Error>`
- **Wire**: `POST /#StopReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `ReplicationTasks.StopReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ReplicationTasks.StopReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopReplicationTask` | `xAmzTargetStopReplicationTaskSchema` | `src/models/xamz-target-stop-replication-task.ts` |

