<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetadataModelCreation — operations

Accessor: `client.metadataModelCreation` · Source: `src/resources/metadata-model-creation.ts` · 3 operations · Request and error types: namespace `MetadataModelCreation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelMetadataModelCreation

- **Signature**: `cancelMetadataModelCreation(request: MetadataModelCreation.CancelMetadataModelCreationRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelCreation.CancelMetadataModelCreationError>`
- **Wire**: `POST /#CancelMetadataModelCreation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelCreation.CancelMetadataModelCreationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelCreation.CancelMetadataModelCreationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi` | `xAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApiSchema` | `src/models/xamz-target-aws-database-migration-service-metadata-model-creation-api.ts` |

### describeMetadataModelCreations

- **Signature**: `describeMetadataModelCreations(request: MetadataModelCreation.DescribeMetadataModelCreationsRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelCreation.DescribeMetadataModelCreationsError>`
- **Wire**: `POST /#DescribeMetadataModelCreations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelCreation.DescribeMetadataModelCreationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelCreation.DescribeMetadataModelCreationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelCreations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelCreations` | `xAmzTargetDescribeMetadataModelCreationsSchema` | `src/models/xamz-target-describe-metadata-model-creations.ts` |

### startMetadataModelCreation

- **Signature**: `startMetadataModelCreation(request: MetadataModelCreation.StartMetadataModelCreationRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelCreation.StartMetadataModelCreationError>`
- **Wire**: `POST /#StartMetadataModelCreation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelCreation.StartMetadataModelCreationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelCreation.StartMetadataModelCreationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelCreation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelCreation` | `xAmzTargetStartMetadataModelCreationSchema` | `src/models/xamz-target-start-metadata-model-creation.ts` |

