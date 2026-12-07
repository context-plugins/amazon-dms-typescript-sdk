<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetadataModelAssessment — operations

Accessor: `client.metadataModelAssessment` · Source: `src/resources/metadata-model-assessment.ts` · 3 operations · Request and error types: namespace `MetadataModelAssessment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeMetadataModelAssessments

- **Signature**: `describeMetadataModelAssessments(request: MetadataModelAssessment.DescribeMetadataModelAssessmentsRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelAssessment.DescribeMetadataModelAssessmentsError>`
- **Wire**: `POST /#DescribeMetadataModelAssessments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelAssessment.DescribeMetadataModelAssessmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelAssessment.DescribeMetadataModelAssessmentsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi` | `xAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApiSchema` | `src/models/xamz-target-aws-database-migration-service-metadata-model-assessment-api.ts` |

### exportMetadataModelAssessment

- **Signature**: `exportMetadataModelAssessment(request: MetadataModelAssessment.ExportMetadataModelAssessmentRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelAssessment.ExportMetadataModelAssessmentError>`
- **Wire**: `POST /#ExportMetadataModelAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelAssessment.ExportMetadataModelAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelAssessment.ExportMetadataModelAssessmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetExportMetadataModelAssessment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetExportMetadataModelAssessment` | `xAmzTargetExportMetadataModelAssessmentSchema` | `src/models/xamz-target-export-metadata-model-assessment.ts` |

### startMetadataModelAssessment

- **Signature**: `startMetadataModelAssessment(request: MetadataModelAssessment.StartMetadataModelAssessmentRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelAssessment.StartMetadataModelAssessmentError>`
- **Wire**: `POST /#StartMetadataModelAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelAssessment.StartMetadataModelAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelAssessment.StartMetadataModelAssessmentRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelAssessment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelAssessment` | `xAmzTargetStartMetadataModelAssessmentSchema` | `src/models/xamz-target-start-metadata-model-assessment.ts` |

