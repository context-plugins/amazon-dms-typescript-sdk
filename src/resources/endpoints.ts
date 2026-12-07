import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateEndpointSchema,
  type XAmzTargetCreateEndpoint,
} from "../models/xamz-target-create-endpoint.js";
import {
  xAmzTargetDeleteEndpointSchema,
  type XAmzTargetDeleteEndpoint,
} from "../models/xamz-target-delete-endpoint.js";
import {
  xAmzTargetDescribeEndpointsSchema,
  type XAmzTargetDescribeEndpoints,
} from "../models/xamz-target-describe-endpoints.js";
import {
  xAmzTargetModifyEndpointSchema,
  type XAmzTargetModifyEndpoint,
} from "../models/xamz-target-modify-endpoint.js";
import type { Servers } from "../servers.js";

export class Endpoints {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Endpoint
   *
   * @remarks
   * Creates an endpoint using the provided settings. For a MySQL source or target endpoint, don't
   * explicitly specify the database using the DatabaseName request parameter on the CreateEndpoint
   * API call. Specifying DatabaseName when you create a MySQL endpoint replicates all the task
   * tables to this single database. For MySQL endpoints, you specify the database only when you
   * specify the schema in the table-mapping rules of the DMS task.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.CreateEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEndpoint2(
    request: Endpoints.CreateEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Endpoints.CreateEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Endpoints.CreateEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Delete Endpoint
   *
   * @remarks
   * Deletes the specified endpoint. All tasks associated with the endpoint must be deleted before
   * you can delete the endpoint.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.DeleteEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEndpoint2(
    request: Endpoints.DeleteEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Endpoints.DeleteEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Endpoints.DeleteEndpoint2Error,
      },
      options,
    );
  }

  /**
   * Describe Endpoints
   *
   * @remarks
   * Returns information about the endpoints for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.DescribeEndpoints2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpoints2(
    request: Endpoints.DescribeEndpoints2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Endpoints.DescribeEndpoints2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Endpoints.DescribeEndpoints2Error,
      },
      options,
    );
  }

  /**
   * Modify Endpoint
   *
   * @remarks
   * Modifies the specified endpoint. For a MySQL source or target endpoint, don't explicitly
   * specify the database using the DatabaseName request parameter on the ModifyEndpoint API call.
   * Specifying DatabaseName when you modify a MySQL endpoint replicates all the task tables to this
   * single database. For MySQL endpoints, you specify the database only when you specify the schema
   * in the table-mapping rules of the DMS task.
   *
   * @returns Success
   *
   * @throws {@link Endpoints.ModifyEndpoint2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyEndpoint2(
    request: Endpoints.ModifyEndpoint2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Endpoints.ModifyEndpoint2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Endpoints.ModifyEndpoint2Error,
      },
      options,
    );
  }
}

export namespace Endpoints {
  export type CreateEndpoint2Request = {
    xAmzTarget: XAmzTargetCreateEndpoint;
  };

  export class CreateEndpoint2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEndpoint2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEndpoint2Request = {
    xAmzTarget: XAmzTargetDeleteEndpoint;
  };

  export class DeleteEndpoint2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEndpoint2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEndpoints2Request = {
    xAmzTarget: XAmzTargetDescribeEndpoints;
  };

  export class DescribeEndpoints2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpoints2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyEndpoint2Request = {
    xAmzTarget: XAmzTargetModifyEndpoint;
  };

  export class ModifyEndpoint2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyEndpoint2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
