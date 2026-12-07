<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 20 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeConversionConfiguration

- **Signature**: `describeConversionConfiguration(request: Operations.DescribeConversionConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeConversionConfigurationError>`
- **Wire**: `POST /#DescribeConversionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeConversionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeConversionConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConversionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConversionConfiguration` | `xAmzTargetDescribeConversionConfigurationSchema` | `src/models/xamz-target-describe-conversion-configuration.ts` |

### describeEngineVersions

- **Signature**: `describeEngineVersions(request: Operations.DescribeEngineVersionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeEngineVersions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEngineVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEngineVersions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEngineVersions` | `xAmzTargetDescribeEngineVersionsSchema` | `src/models/xamz-target-describe-engine-versions.ts` |

### describeExtensionPackAssociations

- **Signature**: `describeExtensionPackAssociations(request: Operations.DescribeExtensionPackAssociationsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#DescribeExtensionPackAssociations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeExtensionPackAssociationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExtensionPackAssociations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExtensionPackAssociations` | `xAmzTargetDescribeExtensionPackAssociationsSchema` | `src/models/xamz-target-describe-extension-pack-associations.ts` |

### describeMetadataModel

- **Signature**: `describeMetadataModel(request: Operations.DescribeMetadataModelRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetadataModelError>`
- **Wire**: `POST /#DescribeMetadataModel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeMetadataModelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetadataModelRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModel` | `xAmzTargetDescribeMetadataModelSchema` | `src/models/xamz-target-describe-metadata-model.ts` |

### describeMetadataModelChildren

- **Signature**: `describeMetadataModelChildren(request: Operations.DescribeMetadataModelChildrenRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetadataModelChildrenError>`
- **Wire**: `POST /#DescribeMetadataModelChildren`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeMetadataModelChildrenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetadataModelChildrenRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelChildren` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelChildren` | `xAmzTargetDescribeMetadataModelChildrenSchema` | `src/models/xamz-target-describe-metadata-model-children.ts` |

### describeMetadataModelExportsAsScript

- **Signature**: `describeMetadataModelExportsAsScript(request: Operations.DescribeMetadataModelExportsAsScriptRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetadataModelExportsAsScriptError>`
- **Wire**: `POST /#DescribeMetadataModelExportsAsScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeMetadataModelExportsAsScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetadataModelExportsAsScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelExportsAsScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelExportsAsScript` | `xAmzTargetDescribeMetadataModelExportsAsScriptSchema` | `src/models/xamz-target-describe-metadata-model-exports-as-script.ts` |

### describeMetadataModelExportsToTarget

- **Signature**: `describeMetadataModelExportsToTarget(request: Operations.DescribeMetadataModelExportsToTargetRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetadataModelExportsToTargetError>`
- **Wire**: `POST /#DescribeMetadataModelExportsToTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeMetadataModelExportsToTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetadataModelExportsToTargetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelExportsToTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelExportsToTarget` | `xAmzTargetDescribeMetadataModelExportsToTargetSchema` | `src/models/xamz-target-describe-metadata-model-exports-to-target.ts` |

### describeMetadataModelImports

- **Signature**: `describeMetadataModelImports(request: Operations.DescribeMetadataModelImportsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeMetadataModelImportsError>`
- **Wire**: `POST /#DescribeMetadataModelImports`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeMetadataModelImportsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeMetadataModelImportsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMetadataModelImports` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMetadataModelImports` | `xAmzTargetDescribeMetadataModelImportsSchema` | `src/models/xamz-target-describe-metadata-model-imports.ts` |

### describeReplicationTableStatistics

- **Signature**: `describeReplicationTableStatistics(request: Operations.DescribeReplicationTableStatisticsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeReplicationTableStatisticsError>`
- **Wire**: `POST /#DescribeReplicationTableStatistics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.DescribeReplicationTableStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeReplicationTableStatisticsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeReplicationTableStatistics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeReplicationTableStatistics` | `xAmzTargetDescribeReplicationTableStatisticsSchema` | `src/models/xamz-target-describe-replication-table-statistics.ts` |

### getTargetSelectionRules

- **Signature**: `getTargetSelectionRules(request: Operations.GetTargetSelectionRulesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetTargetSelectionRulesError>`
- **Wire**: `POST /#GetTargetSelectionRules`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.GetTargetSelectionRulesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTargetSelectionRulesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTargetSelectionRules` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTargetSelectionRules` | `xAmzTargetGetTargetSelectionRulesSchema` | `src/models/xamz-target-get-target-selection-rules.ts` |

### modifyConversionConfiguration

- **Signature**: `modifyConversionConfiguration(request: Operations.ModifyConversionConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ModifyConversionConfigurationError>`
- **Wire**: `POST /#ModifyConversionConfiguration`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.ModifyConversionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ModifyConversionConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyConversionConfiguration` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyConversionConfiguration` | `xAmzTargetModifyConversionConfigurationSchema` | `src/models/xamz-target-modify-conversion-configuration.ts` |

### moveReplicationTask2

- **Signature**: `moveReplicationTask2(request: Operations.MoveReplicationTask2Request, options?: RequestOptions): ApiPromise<undefined, Operations.MoveReplicationTask2Error>`
- **Wire**: `POST /#MoveReplicationTask`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.MoveReplicationTask2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.MoveReplicationTask2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetMoveReplicationTask` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetMoveReplicationTask` | `xAmzTargetMoveReplicationTaskSchema` | `src/models/xamz-target-move-replication-task.ts` |

### rebootReplicationInstance2

- **Signature**: `rebootReplicationInstance2(request: Operations.RebootReplicationInstance2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RebootReplicationInstance2Error>`
- **Wire**: `POST /#RebootReplicationInstance`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.RebootReplicationInstance2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RebootReplicationInstance2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRebootReplicationInstance` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRebootReplicationInstance` | `xAmzTargetRebootReplicationInstanceSchema` | `src/models/xamz-target-reboot-replication-instance.ts` |

### refreshSchemas2

- **Signature**: `refreshSchemas2(request: Operations.RefreshSchemas2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RefreshSchemas2Error>`
- **Wire**: `POST /#RefreshSchemas`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.RefreshSchemas2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RefreshSchemas2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRefreshSchemas` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRefreshSchemas` | `xAmzTargetRefreshSchemasSchema` | `src/models/xamz-target-refresh-schemas.ts` |

### reloadReplicationTables

- **Signature**: `reloadReplicationTables(request: Operations.ReloadReplicationTablesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ReloadReplicationTablesError>`
- **Wire**: `POST /#ReloadReplicationTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.ReloadReplicationTablesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReloadReplicationTablesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReloadReplicationTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReloadReplicationTables` | `xAmzTargetReloadReplicationTablesSchema` | `src/models/xamz-target-reload-replication-tables.ts` |

### reloadTables2

- **Signature**: `reloadTables2(request: Operations.ReloadTables2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ReloadTables2Error>`
- **Wire**: `POST /#ReloadTables`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.ReloadTables2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ReloadTables2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetReloadTables` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetReloadTables` | `xAmzTargetReloadTablesSchema` | `src/models/xamz-target-reload-tables.ts` |

### startExtensionPackAssociation

- **Signature**: `startExtensionPackAssociation(request: Operations.StartExtensionPackAssociationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartExtensionPackAssociationError>`
- **Wire**: `POST /#StartExtensionPackAssociation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.StartExtensionPackAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartExtensionPackAssociationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartExtensionPackAssociation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartExtensionPackAssociation` | `xAmzTargetStartExtensionPackAssociationSchema` | `src/models/xamz-target-start-extension-pack-association.ts` |

### startMetadataModelExportAsScript

- **Signature**: `startMetadataModelExportAsScript(request: Operations.StartMetadataModelExportAsScriptRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartMetadataModelExportAsScriptError>`
- **Wire**: `POST /#StartMetadataModelExportAsScript`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.StartMetadataModelExportAsScriptError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartMetadataModelExportAsScriptRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelExportAsScript` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelExportAsScript` | `xAmzTargetStartMetadataModelExportAsScriptSchema` | `src/models/xamz-target-start-metadata-model-export-as-script.ts` |

### startMetadataModelExportToTarget

- **Signature**: `startMetadataModelExportToTarget(request: Operations.StartMetadataModelExportToTargetRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartMetadataModelExportToTargetError>`
- **Wire**: `POST /#StartMetadataModelExportToTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.StartMetadataModelExportToTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartMetadataModelExportToTargetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelExportToTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelExportToTarget` | `xAmzTargetStartMetadataModelExportToTargetSchema` | `src/models/xamz-target-start-metadata-model-export-to-target.ts` |

### startMetadataModelImport

- **Signature**: `startMetadataModelImport(request: Operations.StartMetadataModelImportRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartMetadataModelImportError>`
- **Wire**: `POST /#StartMetadataModelImport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Operations.StartMetadataModelImportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartMetadataModelImportRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartMetadataModelImport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartMetadataModelImport` | `xAmzTargetStartMetadataModelImportSchema` | `src/models/xamz-target-start-metadata-model-import.ts` |

