<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetadataModelConversion — operations

Accessor: `client.metadataModelConversion` · Source: `src/resources/metadata-model-conversion.ts` · 3 operations · Request and error types: namespace `MetadataModelConversion`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelMetadataModelConversion

- **Signature**: `cancelMetadataModelConversion(request: MetadataModelConversion.CancelMetadataModelConversionRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelConversion.CancelMetadataModelConversionError>`
- **Wire**: `POST /#CancelMetadataModelConversion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelConversion.CancelMetadataModelConversionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelConversion.CancelMetadataModelConversionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi` | `xAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApiSchema` | `src/models/xamz-target-aws-database-migration-service-metadata-model-conversion-api.ts` |

### describeMetadataModelConversions

- **Signature**: `describeMetadataModelConversions(request: MetadataModelConversion.DescribeMetadataModelConversionsRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelConversion.DescribeMetadataModelConversionsError>`
- **Wire**: `POST /#DescribeMetadataModelConversions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelConversion.DescribeMetadataModelConversionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelConversion.DescribeMetadataModelConversionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelConversions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelConversions` | `xAmzTargetDescribeMetadataModelConversionsSchema` | `src/models/xamz-target-describe-metadata-model-conversions.ts` |

### startMetadataModelConversion

- **Signature**: `startMetadataModelConversion(request: MetadataModelConversion.StartMetadataModelConversionRequest, options?: RequestOptions): ApiPromise<undefined, MetadataModelConversion.StartMetadataModelConversionError>`
- **Wire**: `POST /#StartMetadataModelConversion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MetadataModelConversion.StartMetadataModelConversionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataModelConversion.StartMetadataModelConversionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelConversion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelConversion` | `xAmzTargetStartMetadataModelConversionSchema` | `src/models/xamz-target-start-metadata-model-conversion.ts` |

