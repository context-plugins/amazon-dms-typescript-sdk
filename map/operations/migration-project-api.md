<!-- Generated file — do not edit; regenerated with the SDK. -->

# MigrationProjectApi — operations

Accessor: `client.migrationProjectApi` · Source: `src/resources/migration-project-api.ts` · 4 operations · Request and error types: namespace `MigrationProjectApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createMigrationProject

- **Signature**: `createMigrationProject(request: MigrationProjectApi.CreateMigrationProjectRequest, options?: RequestOptions): ApiPromise<undefined, MigrationProjectApi.CreateMigrationProjectError>`
- **Wire**: `POST /#CreateMigrationProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MigrationProjectApi.CreateMigrationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MigrationProjectApi.CreateMigrationProjectRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi` | `xAmzTargetAwsDatabaseMigrationServiceMigrationProjectApiSchema` | `src/models/xamz-target-aws-database-migration-service-migration-project-api.ts` |

### deleteMigrationProject

- **Signature**: `deleteMigrationProject(request: MigrationProjectApi.DeleteMigrationProjectRequest, options?: RequestOptions): ApiPromise<undefined, MigrationProjectApi.DeleteMigrationProjectError>`
- **Wire**: `POST /#DeleteMigrationProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MigrationProjectApi.DeleteMigrationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MigrationProjectApi.DeleteMigrationProjectRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteMigrationProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteMigrationProject` | `xAmzTargetDeleteMigrationProjectSchema` | `src/models/xamz-target-delete-migration-project.ts` |

### describeMigrationProjects

- **Signature**: `describeMigrationProjects(request: MigrationProjectApi.DescribeMigrationProjectsRequest, options?: RequestOptions): ApiPromise<undefined, MigrationProjectApi.DescribeMigrationProjectsError>`
- **Wire**: `POST /#DescribeMigrationProjects`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MigrationProjectApi.DescribeMigrationProjectsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MigrationProjectApi.DescribeMigrationProjectsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeMigrationProjects` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeMigrationProjects` | `xAmzTargetDescribeMigrationProjectsSchema` | `src/models/xamz-target-describe-migration-projects.ts` |

### modifyMigrationProject

- **Signature**: `modifyMigrationProject(request: MigrationProjectApi.ModifyMigrationProjectRequest, options?: RequestOptions): ApiPromise<undefined, MigrationProjectApi.ModifyMigrationProjectError>`
- **Wire**: `POST /#ModifyMigrationProject`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `MigrationProjectApi.ModifyMigrationProjectError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MigrationProjectApi.ModifyMigrationProjectRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyMigrationProject` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyMigrationProject` | `xAmzTargetModifyMigrationProjectSchema` | `src/models/xamz-target-modify-migration-project.ts` |

