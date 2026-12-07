<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsDatabaseMigrationService — operations

Accessor: `client.awsDatabaseMigrationService` · Source: `src/resources/aws-database-migration-service.ts` · 69 operations · Request and error types: namespace `AwsDatabaseMigrationService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addTagsToResource

- **Signature**: `addTagsToResource(request: AwsDatabaseMigrationService.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.AddTagsToResourceError>`
- **Wire**: `POST /#AddTagsToResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.AddTagsToResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.AddTagsToResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### applyPendingMaintenanceAction

- **Signature**: `applyPendingMaintenanceAction(request: AwsDatabaseMigrationService.ApplyPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError>`
- **Wire**: `POST /#ApplyPendingMaintenanceAction`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ApplyPendingMaintenanceActionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetApplyPendingMaintenanceAction` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetApplyPendingMaintenanceAction` | `xAmzTargetApplyPendingMaintenanceActionSchema` | `src/models/xamz-target-apply-pending-maintenance-action.ts` |

### batchStartRecommendations

- **Signature**: `batchStartRecommendations(request: AwsDatabaseMigrationService.BatchStartRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.BatchStartRecommendationsError>`
- **Wire**: `POST /#BatchStartRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.BatchStartRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.BatchStartRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetBatchStartRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetBatchStartRecommendations` | `xAmzTargetBatchStartRecommendationsSchema` | `src/models/xamz-target-batch-start-recommendations.ts` |

### cancelReplicationTaskAssessmentRun

- **Signature**: `cancelReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError>`
- **Wire**: `POST /#CancelReplicationTaskAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCancelReplicationTaskAssessmentRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCancelReplicationTaskAssessmentRun` | `xAmzTargetCancelReplicationTaskAssessmentRunSchema` | `src/models/xamz-target-cancel-replication-task-assessment-run.ts` |

### createEndpoint

- **Signature**: `createEndpoint(request: AwsDatabaseMigrationService.CreateEndpointRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateEndpointError>`
- **Wire**: `POST /#CreateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEndpoint` | `xAmzTargetCreateEndpointSchema` | `src/models/xamz-target-create-endpoint.ts` |

### createEventSubscription

- **Signature**: `createEventSubscription(request: AwsDatabaseMigrationService.CreateEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateEventSubscriptionError>`
- **Wire**: `POST /#CreateEventSubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEventSubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEventSubscription` | `xAmzTargetCreateEventSubscriptionSchema` | `src/models/xamz-target-create-event-subscription.ts` |

### createFleetAdvisorCollector

- **Signature**: `createFleetAdvisorCollector(request: AwsDatabaseMigrationService.CreateFleetAdvisorCollectorRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError>`
- **Wire**: `POST /#CreateFleetAdvisorCollector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateFleetAdvisorCollectorRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateFleetAdvisorCollector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateFleetAdvisorCollector` | `xAmzTargetCreateFleetAdvisorCollectorSchema` | `src/models/xamz-target-create-fleet-advisor-collector.ts` |

### createReplicationInstance

- **Signature**: `createReplicationInstance(request: AwsDatabaseMigrationService.CreateReplicationInstanceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationInstanceError>`
- **Wire**: `POST /#CreateReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateReplicationInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateReplicationInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateReplicationInstance` | `xAmzTargetCreateReplicationInstanceSchema` | `src/models/xamz-target-create-replication-instance.ts` |

### createReplicationSubnetGroup

- **Signature**: `createReplicationSubnetGroup(request: AwsDatabaseMigrationService.CreateReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationSubnetGroupError>`
- **Wire**: `POST /#CreateReplicationSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateReplicationSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateReplicationSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateReplicationSubnetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateReplicationSubnetGroup` | `xAmzTargetCreateReplicationSubnetGroupSchema` | `src/models/xamz-target-create-replication-subnet-group.ts` |

### createReplicationTask

- **Signature**: `createReplicationTask(request: AwsDatabaseMigrationService.CreateReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationTaskError>`
- **Wire**: `POST /#CreateReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.CreateReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.CreateReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateReplicationTask` | `xAmzTargetCreateReplicationTaskSchema` | `src/models/xamz-target-create-replication-task.ts` |

### deleteCertificate

- **Signature**: `deleteCertificate(request: AwsDatabaseMigrationService.DeleteCertificateRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteCertificateError>`
- **Wire**: `POST /#DeleteCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteCertificateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteCertificate` | `xAmzTargetDeleteCertificateSchema` | `src/models/xamz-target-delete-certificate.ts` |

### deleteConnection

- **Signature**: `deleteConnection(request: AwsDatabaseMigrationService.DeleteConnectionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteConnectionError>`
- **Wire**: `POST /#DeleteConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConnection` | `xAmzTargetDeleteConnectionSchema` | `src/models/xamz-target-delete-connection.ts` |

### deleteEndpoint

- **Signature**: `deleteEndpoint(request: AwsDatabaseMigrationService.DeleteEndpointRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteEndpointError>`
- **Wire**: `POST /#DeleteEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEndpoint` | `xAmzTargetDeleteEndpointSchema` | `src/models/xamz-target-delete-endpoint.ts` |

### deleteEventSubscription

- **Signature**: `deleteEventSubscription(request: AwsDatabaseMigrationService.DeleteEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteEventSubscriptionError>`
- **Wire**: `POST /#DeleteEventSubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEventSubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEventSubscription` | `xAmzTargetDeleteEventSubscriptionSchema` | `src/models/xamz-target-delete-event-subscription.ts` |

### deleteFleetAdvisorCollector

- **Signature**: `deleteFleetAdvisorCollector(request: AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError>`
- **Wire**: `POST /#DeleteFleetAdvisorCollector`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFleetAdvisorCollector` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFleetAdvisorCollector` | `xAmzTargetDeleteFleetAdvisorCollectorSchema` | `src/models/xamz-target-delete-fleet-advisor-collector.ts` |

### deleteFleetAdvisorDatabases

- **Signature**: `deleteFleetAdvisorDatabases(request: AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError>`
- **Wire**: `POST /#DeleteFleetAdvisorDatabases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteFleetAdvisorDatabases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteFleetAdvisorDatabases` | `xAmzTargetDeleteFleetAdvisorDatabasesSchema` | `src/models/xamz-target-delete-fleet-advisor-databases.ts` |

### deleteReplicationInstance

- **Signature**: `deleteReplicationInstance(request: AwsDatabaseMigrationService.DeleteReplicationInstanceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationInstanceError>`
- **Wire**: `POST /#DeleteReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteReplicationInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteReplicationInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationInstance` | `xAmzTargetDeleteReplicationInstanceSchema` | `src/models/xamz-target-delete-replication-instance.ts` |

### deleteReplicationSubnetGroup

- **Signature**: `deleteReplicationSubnetGroup(request: AwsDatabaseMigrationService.DeleteReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError>`
- **Wire**: `POST /#DeleteReplicationSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteReplicationSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationSubnetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationSubnetGroup` | `xAmzTargetDeleteReplicationSubnetGroupSchema` | `src/models/xamz-target-delete-replication-subnet-group.ts` |

### deleteReplicationTask

- **Signature**: `deleteReplicationTask(request: AwsDatabaseMigrationService.DeleteReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationTaskError>`
- **Wire**: `POST /#DeleteReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationTask` | `xAmzTargetDeleteReplicationTaskSchema` | `src/models/xamz-target-delete-replication-task.ts` |

### deleteReplicationTaskAssessmentRun

- **Signature**: `deleteReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError>`
- **Wire**: `POST /#DeleteReplicationTaskAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteReplicationTaskAssessmentRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteReplicationTaskAssessmentRun` | `xAmzTargetDeleteReplicationTaskAssessmentRunSchema` | `src/models/xamz-target-delete-replication-task-assessment-run.ts` |

### describeAccountAttributes

- **Signature**: `describeAccountAttributes(request: AwsDatabaseMigrationService.DescribeAccountAttributesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeAccountAttributes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeAccountAttributesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAccountAttributes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAccountAttributes` | `xAmzTargetDescribeAccountAttributesSchema` | `src/models/xamz-target-describe-account-attributes.ts` |

### describeApplicableIndividualAssessments

- **Signature**: `describeApplicableIndividualAssessments(request: AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError>`
- **Wire**: `POST /#DescribeApplicableIndividualAssessments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeApplicableIndividualAssessments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeApplicableIndividualAssessments` | `xAmzTargetDescribeApplicableIndividualAssessmentsSchema` | `src/models/xamz-target-describe-applicable-individual-assessments.ts` |

### describeCertificates

- **Signature**: `describeCertificates(request: AwsDatabaseMigrationService.DescribeCertificatesRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeCertificatesError>`
- **Wire**: `POST /#DescribeCertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeCertificatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCertificates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCertificates` | `xAmzTargetDescribeCertificatesSchema` | `src/models/xamz-target-describe-certificates.ts` |

### describeConnections

- **Signature**: `describeConnections(request: AwsDatabaseMigrationService.DescribeConnectionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeConnectionsError>`
- **Wire**: `POST /#DescribeConnections`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeConnectionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeConnectionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConnections` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConnections` | `xAmzTargetDescribeConnectionsSchema` | `src/models/xamz-target-describe-connections.ts` |

### describeEndpointSettings

- **Signature**: `describeEndpointSettings(request: AwsDatabaseMigrationService.DescribeEndpointSettingsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEndpointSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeEndpointSettingsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpointSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpointSettings` | `xAmzTargetDescribeEndpointSettingsSchema` | `src/models/xamz-target-describe-endpoint-settings.ts` |

### describeEndpointTypes

- **Signature**: `describeEndpointTypes(request: AwsDatabaseMigrationService.DescribeEndpointTypesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEndpointTypes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeEndpointTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpointTypes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpointTypes` | `xAmzTargetDescribeEndpointTypesSchema` | `src/models/xamz-target-describe-endpoint-types.ts` |

### describeEndpoints

- **Signature**: `describeEndpoints(request: AwsDatabaseMigrationService.DescribeEndpointsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeEndpointsError>`
- **Wire**: `POST /#DescribeEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeEndpointsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeEndpointsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpoints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpoints` | `xAmzTargetDescribeEndpointsSchema` | `src/models/xamz-target-describe-endpoints.ts` |

### describeEventCategories

- **Signature**: `describeEventCategories(request: AwsDatabaseMigrationService.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEventCategories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeEventCategoriesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventCategories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventCategories` | `xAmzTargetDescribeEventCategoriesSchema` | `src/models/xamz-target-describe-event-categories.ts` |

### describeEventSubscriptions

- **Signature**: `describeEventSubscriptions(request: AwsDatabaseMigrationService.DescribeEventSubscriptionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeEventSubscriptionsError>`
- **Wire**: `POST /#DescribeEventSubscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeEventSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeEventSubscriptionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventSubscriptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventSubscriptions` | `xAmzTargetDescribeEventSubscriptionsSchema` | `src/models/xamz-target-describe-event-subscriptions.ts` |

### describeEvents

- **Signature**: `describeEvents(request: AwsDatabaseMigrationService.DescribeEventsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEvents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEvents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEvents` | `xAmzTargetDescribeEventsSchema` | `src/models/xamz-target-describe-events.ts` |

### describeFleetAdvisorCollectors

- **Signature**: `describeFleetAdvisorCollectors(request: AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError>`
- **Wire**: `POST /#DescribeFleetAdvisorCollectors`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAdvisorCollectors` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAdvisorCollectors` | `xAmzTargetDescribeFleetAdvisorCollectorsSchema` | `src/models/xamz-target-describe-fleet-advisor-collectors.ts` |

### describeFleetAdvisorDatabases

- **Signature**: `describeFleetAdvisorDatabases(request: AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError>`
- **Wire**: `POST /#DescribeFleetAdvisorDatabases`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAdvisorDatabases` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAdvisorDatabases` | `xAmzTargetDescribeFleetAdvisorDatabasesSchema` | `src/models/xamz-target-describe-fleet-advisor-databases.ts` |

### describeFleetAdvisorLsaAnalysis

- **Signature**: `describeFleetAdvisorLsaAnalysis(request: AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError>`
- **Wire**: `POST /#DescribeFleetAdvisorLsaAnalysis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAdvisorLsaAnalysis` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAdvisorLsaAnalysis` | `xAmzTargetDescribeFleetAdvisorLsaAnalysisSchema` | `src/models/xamz-target-describe-fleet-advisor-lsa-analysis.ts` |

### describeFleetAdvisorSchemaObjectSummary

- **Signature**: `describeFleetAdvisorSchemaObjectSummary(request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError>`
- **Wire**: `POST /#DescribeFleetAdvisorSchemaObjectSummary`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAdvisorSchemaObjectSummary` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAdvisorSchemaObjectSummary` | `xAmzTargetDescribeFleetAdvisorSchemaObjectSummarySchema` | `src/models/xamz-target-describe-fleet-advisor-schema-object-summary.ts` |

### describeFleetAdvisorSchemas

- **Signature**: `describeFleetAdvisorSchemas(request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError>`
- **Wire**: `POST /#DescribeFleetAdvisorSchemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeFleetAdvisorSchemas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeFleetAdvisorSchemas` | `xAmzTargetDescribeFleetAdvisorSchemasSchema` | `src/models/xamz-target-describe-fleet-advisor-schemas.ts` |

### describeOrderableReplicationInstances

- **Signature**: `describeOrderableReplicationInstances(request: AwsDatabaseMigrationService.DescribeOrderableReplicationInstancesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeOrderableReplicationInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `AwsDatabaseMigrationService.DescribeOrderableReplicationInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeOrderableReplicationInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeOrderableReplicationInstances` | `xAmzTargetDescribeOrderableReplicationInstancesSchema` | `src/models/xamz-target-describe-orderable-replication-instances.ts` |

### describePendingMaintenanceActions

- **Signature**: `describePendingMaintenanceActions(request: AwsDatabaseMigrationService.DescribePendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError>`
- **Wire**: `POST /#DescribePendingMaintenanceActions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribePendingMaintenanceActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePendingMaintenanceActions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePendingMaintenanceActions` | `xAmzTargetDescribePendingMaintenanceActionsSchema` | `src/models/xamz-target-describe-pending-maintenance-actions.ts` |

### describeRecommendationLimitations

- **Signature**: `describeRecommendationLimitations(request: AwsDatabaseMigrationService.DescribeRecommendationLimitationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRecommendationLimitationsError>`
- **Wire**: `POST /#DescribeRecommendationLimitations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeRecommendationLimitationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeRecommendationLimitationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRecommendationLimitations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRecommendationLimitations` | `xAmzTargetDescribeRecommendationLimitationsSchema` | `src/models/xamz-target-describe-recommendation-limitations.ts` |

### describeRecommendations

- **Signature**: `describeRecommendations(request: AwsDatabaseMigrationService.DescribeRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRecommendationsError>`
- **Wire**: `POST /#DescribeRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRecommendations` | `xAmzTargetDescribeRecommendationsSchema` | `src/models/xamz-target-describe-recommendations.ts` |

### describeRefreshSchemasStatus

- **Signature**: `describeRefreshSchemasStatus(request: AwsDatabaseMigrationService.DescribeRefreshSchemasStatusRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError>`
- **Wire**: `POST /#DescribeRefreshSchemasStatus`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeRefreshSchemasStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRefreshSchemasStatus` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRefreshSchemasStatus` | `xAmzTargetDescribeRefreshSchemasStatusSchema` | `src/models/xamz-target-describe-refresh-schemas-status.ts` |

### describeReplicationInstanceTaskLogs

- **Signature**: `describeReplicationInstanceTaskLogs(request: AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError>`
- **Wire**: `POST /#DescribeReplicationInstanceTaskLogs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationInstanceTaskLogs` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationInstanceTaskLogs` | `xAmzTargetDescribeReplicationInstanceTaskLogsSchema` | `src/models/xamz-target-describe-replication-instance-task-logs.ts` |

### describeReplicationInstances

- **Signature**: `describeReplicationInstances(request: AwsDatabaseMigrationService.DescribeReplicationInstancesRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationInstancesError>`
- **Wire**: `POST /#DescribeReplicationInstances`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationInstances` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationInstances` | `xAmzTargetDescribeReplicationInstancesSchema` | `src/models/xamz-target-describe-replication-instances.ts` |

### describeReplicationSubnetGroups

- **Signature**: `describeReplicationSubnetGroups(request: AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError>`
- **Wire**: `POST /#DescribeReplicationSubnetGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationSubnetGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationSubnetGroups` | `xAmzTargetDescribeReplicationSubnetGroupsSchema` | `src/models/xamz-target-describe-replication-subnet-groups.ts` |

### describeReplicationTaskAssessmentResults

- **Signature**: `describeReplicationTaskAssessmentResults(request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError>`
- **Wire**: `POST /#DescribeReplicationTaskAssessmentResults`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTaskAssessmentResults` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTaskAssessmentResults` | `xAmzTargetDescribeReplicationTaskAssessmentResultsSchema` | `src/models/xamz-target-describe-replication-task-assessment-results.ts` |

### describeReplicationTaskAssessmentRuns

- **Signature**: `describeReplicationTaskAssessmentRuns(request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError>`
- **Wire**: `POST /#DescribeReplicationTaskAssessmentRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTaskAssessmentRuns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTaskAssessmentRuns` | `xAmzTargetDescribeReplicationTaskAssessmentRunsSchema` | `src/models/xamz-target-describe-replication-task-assessment-runs.ts` |

### describeReplicationTaskIndividualAssessments

- **Signature**: `describeReplicationTaskIndividualAssessments(request: AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError>`
- **Wire**: `POST /#DescribeReplicationTaskIndividualAssessments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTaskIndividualAssessments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTaskIndividualAssessments` | `xAmzTargetDescribeReplicationTaskIndividualAssessmentsSchema` | `src/models/xamz-target-describe-replication-task-individual-assessments.ts` |

### describeReplicationTasks

- **Signature**: `describeReplicationTasks(request: AwsDatabaseMigrationService.DescribeReplicationTasksRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTasksError>`
- **Wire**: `POST /#DescribeReplicationTasks`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeReplicationTasksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeReplicationTasksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTasks` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTasks` | `xAmzTargetDescribeReplicationTasksSchema` | `src/models/xamz-target-describe-replication-tasks.ts` |

### describeSchemas

- **Signature**: `describeSchemas(request: AwsDatabaseMigrationService.DescribeSchemasRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeSchemasError>`
- **Wire**: `POST /#DescribeSchemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeSchemasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSchemas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSchemas` | `xAmzTargetDescribeSchemasSchema` | `src/models/xamz-target-describe-schemas.ts` |

### describeTableStatistics

- **Signature**: `describeTableStatistics(request: AwsDatabaseMigrationService.DescribeTableStatisticsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeTableStatisticsError>`
- **Wire**: `POST /#DescribeTableStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.DescribeTableStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.DescribeTableStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTableStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTableStatistics` | `xAmzTargetDescribeTableStatisticsSchema` | `src/models/xamz-target-describe-table-statistics.ts` |

### importCertificate

- **Signature**: `importCertificate(request: AwsDatabaseMigrationService.ImportCertificateRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ImportCertificateError>`
- **Wire**: `POST /#ImportCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ImportCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ImportCertificateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetImportCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetImportCertificate` | `xAmzTargetImportCertificateSchema` | `src/models/xamz-target-import-certificate.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsDatabaseMigrationService.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ListTagsForResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### modifyEndpoint

- **Signature**: `modifyEndpoint(request: AwsDatabaseMigrationService.ModifyEndpointRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyEndpointError>`
- **Wire**: `POST /#ModifyEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ModifyEndpointError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ModifyEndpointRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyEndpoint` | `xAmzTargetModifyEndpointSchema` | `src/models/xamz-target-modify-endpoint.ts` |

### modifyEventSubscription

- **Signature**: `modifyEventSubscription(request: AwsDatabaseMigrationService.ModifyEventSubscriptionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyEventSubscriptionError>`
- **Wire**: `POST /#ModifyEventSubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ModifyEventSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ModifyEventSubscriptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyEventSubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyEventSubscription` | `xAmzTargetModifyEventSubscriptionSchema` | `src/models/xamz-target-modify-event-subscription.ts` |

### modifyReplicationInstance

- **Signature**: `modifyReplicationInstance(request: AwsDatabaseMigrationService.ModifyReplicationInstanceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationInstanceError>`
- **Wire**: `POST /#ModifyReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ModifyReplicationInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ModifyReplicationInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationInstance` | `xAmzTargetModifyReplicationInstanceSchema` | `src/models/xamz-target-modify-replication-instance.ts` |

### modifyReplicationSubnetGroup

- **Signature**: `modifyReplicationSubnetGroup(request: AwsDatabaseMigrationService.ModifyReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError>`
- **Wire**: `POST /#ModifyReplicationSubnetGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ModifyReplicationSubnetGroupRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationSubnetGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationSubnetGroup` | `xAmzTargetModifyReplicationSubnetGroupSchema` | `src/models/xamz-target-modify-replication-subnet-group.ts` |

### modifyReplicationTask

- **Signature**: `modifyReplicationTask(request: AwsDatabaseMigrationService.ModifyReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationTaskError>`
- **Wire**: `POST /#ModifyReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ModifyReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ModifyReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyReplicationTask` | `xAmzTargetModifyReplicationTaskSchema` | `src/models/xamz-target-modify-replication-task.ts` |

### moveReplicationTask

- **Signature**: `moveReplicationTask(request: AwsDatabaseMigrationService.MoveReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.MoveReplicationTaskError>`
- **Wire**: `POST /#MoveReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.MoveReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.MoveReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMoveReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMoveReplicationTask` | `xAmzTargetMoveReplicationTaskSchema` | `src/models/xamz-target-move-replication-task.ts` |

### rebootReplicationInstance

- **Signature**: `rebootReplicationInstance(request: AwsDatabaseMigrationService.RebootReplicationInstanceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.RebootReplicationInstanceError>`
- **Wire**: `POST /#RebootReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.RebootReplicationInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.RebootReplicationInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootReplicationInstance` | `xAmzTargetRebootReplicationInstanceSchema` | `src/models/xamz-target-reboot-replication-instance.ts` |

### refreshSchemas

- **Signature**: `refreshSchemas(request: AwsDatabaseMigrationService.RefreshSchemasRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.RefreshSchemasError>`
- **Wire**: `POST /#RefreshSchemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.RefreshSchemasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.RefreshSchemasRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRefreshSchemas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRefreshSchemas` | `xAmzTargetRefreshSchemasSchema` | `src/models/xamz-target-refresh-schemas.ts` |

### reloadTables

- **Signature**: `reloadTables(request: AwsDatabaseMigrationService.ReloadTablesRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.ReloadTablesError>`
- **Wire**: `POST /#ReloadTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.ReloadTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.ReloadTablesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReloadTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReloadTables` | `xAmzTargetReloadTablesSchema` | `src/models/xamz-target-reload-tables.ts` |

### removeTagsFromResource

- **Signature**: `removeTagsFromResource(request: AwsDatabaseMigrationService.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.RemoveTagsFromResourceError>`
- **Wire**: `POST /#RemoveTagsFromResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.RemoveTagsFromResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.RemoveTagsFromResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTagsFromResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTagsFromResource` | `xAmzTargetRemoveTagsFromResourceSchema` | `src/models/xamz-target-remove-tags-from-resource.ts` |

### runFleetAdvisorLsaAnalysis

- **Signature**: `runFleetAdvisorLsaAnalysis(request: AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError>`
- **Wire**: `POST /#RunFleetAdvisorLsaAnalysis`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRunFleetAdvisorLsaAnalysis` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRunFleetAdvisorLsaAnalysis` | `xAmzTargetRunFleetAdvisorLsaAnalysisSchema` | `src/models/xamz-target-run-fleet-advisor-lsa-analysis.ts` |

### startRecommendations

- **Signature**: `startRecommendations(request: AwsDatabaseMigrationService.StartRecommendationsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.StartRecommendationsError>`
- **Wire**: `POST /#StartRecommendations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.StartRecommendationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.StartRecommendationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartRecommendations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartRecommendations` | `xAmzTargetStartRecommendationsSchema` | `src/models/xamz-target-start-recommendations.ts` |

### startReplicationTask

- **Signature**: `startReplicationTask(request: AwsDatabaseMigrationService.StartReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskError>`
- **Wire**: `POST /#StartReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.StartReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.StartReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplicationTask` | `xAmzTargetStartReplicationTaskSchema` | `src/models/xamz-target-start-replication-task.ts` |

### startReplicationTaskAssessment

- **Signature**: `startReplicationTaskAssessment(request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentError>`
- **Wire**: `POST /#StartReplicationTaskAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.StartReplicationTaskAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.StartReplicationTaskAssessmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplicationTaskAssessment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplicationTaskAssessment` | `xAmzTargetStartReplicationTaskAssessmentSchema` | `src/models/xamz-target-start-replication-task-assessment.ts` |

### startReplicationTaskAssessmentRun

- **Signature**: `startReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError>`
- **Wire**: `POST /#StartReplicationTaskAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartReplicationTaskAssessmentRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartReplicationTaskAssessmentRun` | `xAmzTargetStartReplicationTaskAssessmentRunSchema` | `src/models/xamz-target-start-replication-task-assessment-run.ts` |

### stopReplicationTask

- **Signature**: `stopReplicationTask(request: AwsDatabaseMigrationService.StopReplicationTaskRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.StopReplicationTaskError>`
- **Wire**: `POST /#StopReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.StopReplicationTaskError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.StopReplicationTaskRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopReplicationTask` | `xAmzTargetStopReplicationTaskSchema` | `src/models/xamz-target-stop-replication-task.ts` |

### testConnection

- **Signature**: `testConnection(request: AwsDatabaseMigrationService.TestConnectionRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.TestConnectionError>`
- **Wire**: `POST /#TestConnection`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.TestConnectionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.TestConnectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTestConnection` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTestConnection` | `xAmzTargetTestConnectionSchema` | `src/models/xamz-target-test-connection.ts` |

### updateSubscriptionsToEventBridge

- **Signature**: `updateSubscriptionsToEventBridge(request: AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeRequest, options?: RequestOptions): ApiPromise<undefined, AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError>`
- **Wire**: `POST /#UpdateSubscriptionsToEventBridge`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSubscriptionsToEventBridge` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSubscriptionsToEventBridge` | `xAmzTargetUpdateSubscriptionsToEventBridgeSchema` | `src/models/xamz-target-update-subscriptions-to-event-bridge.ts` |

