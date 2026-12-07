<!-- Generated file — do not edit; regenerated with the SDK. -->

# Endpoints — operations

Accessor: `client.endpoints` · Source: `src/resources/endpoints.ts` · 4 operations · Request and error types: namespace `Endpoints`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-dms`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createEndpoint2

- **Signature**: `createEndpoint2(request: Endpoints.CreateEndpoint2Request, options?: RequestOptions): ApiPromise<undefined, Endpoints.CreateEndpoint2Error>`
- **Wire**: `POST /#CreateEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Endpoints.CreateEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.CreateEndpoint2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateEndpoint` | `xAmzTargetCreateEndpointSchema` | `src/models/xamz-target-create-endpoint.ts` |

### deleteEndpoint2

- **Signature**: `deleteEndpoint2(request: Endpoints.DeleteEndpoint2Request, options?: RequestOptions): ApiPromise<undefined, Endpoints.DeleteEndpoint2Error>`
- **Wire**: `POST /#DeleteEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Endpoints.DeleteEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.DeleteEndpoint2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteEndpoint` | `xAmzTargetDeleteEndpointSchema` | `src/models/xamz-target-delete-endpoint.ts` |

### describeEndpoints2

- **Signature**: `describeEndpoints2(request: Endpoints.DescribeEndpoints2Request, options?: RequestOptions): ApiPromise<undefined, Endpoints.DescribeEndpoints2Error>`
- **Wire**: `POST /#DescribeEndpoints`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Endpoints.DescribeEndpoints2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.DescribeEndpoints2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEndpoints` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEndpoints` | `xAmzTargetDescribeEndpointsSchema` | `src/models/xamz-target-describe-endpoints.ts` |

### modifyEndpoint2

- **Signature**: `modifyEndpoint2(request: Endpoints.ModifyEndpoint2Request, options?: RequestOptions): ApiPromise<undefined, Endpoints.ModifyEndpoint2Error>`
- **Wire**: `POST /#ModifyEndpoint`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDmsError` with `kind: "api"`, an instance of `Endpoints.ModifyEndpoint2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Endpoints.ModifyEndpoint2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetModifyEndpoint` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetModifyEndpoint` | `xAmzTargetModifyEndpointSchema` | `src/models/xamz-target-modify-endpoint.ts` |

