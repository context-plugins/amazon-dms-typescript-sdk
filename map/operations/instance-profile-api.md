<!-- Generated file — do not edit; regenerated with the SDK. -->

# InstanceProfileApi — operations

Accessor: `client.instanceProfileApi` · Source: `src/resources/instance-profile-api.ts` · 4 operations · Request and error types: namespace `InstanceProfileApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createInstanceProfile

- **Signature**: `createInstanceProfile(request: InstanceProfileApi.CreateInstanceProfileRequest, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.CreateInstanceProfileError>`
- **Wire**: `POST /#CreateInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `InstanceProfileApi.CreateInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.CreateInstanceProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi` | `xAmzTargetAwsDatabaseMigrationServiceInstanceProfileApiSchema` | `src/models/xamz-target-aws-database-migration-service-instance-profile-api.ts` |

### deleteInstanceProfile

- **Signature**: `deleteInstanceProfile(request: InstanceProfileApi.DeleteInstanceProfileRequest, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.DeleteInstanceProfileError>`
- **Wire**: `POST /#DeleteInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `InstanceProfileApi.DeleteInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.DeleteInstanceProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteInstanceProfile` | `xAmzTargetDeleteInstanceProfileSchema` | `src/models/xamz-target-delete-instance-profile.ts` |

### describeInstanceProfiles

- **Signature**: `describeInstanceProfiles(request: InstanceProfileApi.DescribeInstanceProfilesRequest, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.DescribeInstanceProfilesError>`
- **Wire**: `POST /#DescribeInstanceProfiles`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `InstanceProfileApi.DescribeInstanceProfilesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.DescribeInstanceProfilesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeInstanceProfiles` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeInstanceProfiles` | `xAmzTargetDescribeInstanceProfilesSchema` | `src/models/xamz-target-describe-instance-profiles.ts` |

### modifyInstanceProfile

- **Signature**: `modifyInstanceProfile(request: InstanceProfileApi.ModifyInstanceProfileRequest, options?: RequestOptions): ApiPromise<undefined, InstanceProfileApi.ModifyInstanceProfileError>`
- **Wire**: `POST /#ModifyInstanceProfile`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `InstanceProfileApi.ModifyInstanceProfileError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `InstanceProfileApi.ModifyInstanceProfileRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyInstanceProfile` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyInstanceProfile` | `xAmzTargetModifyInstanceProfileSchema` | `src/models/xamz-target-modify-instance-profile.ts` |

